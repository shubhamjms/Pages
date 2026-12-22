using System.Collections.Concurrent;
using System.Text.Json;
using Azure.Core;
using Azure.Messaging.EventHubs;
using Azure.Messaging.EventHubs.Processor;
using Azure.Storage.Blobs;
using Microsoft.Extensions.Logging;

namespace CrmCapstone.Patterns;

public sealed class StreamCheckpointGate
{
    private readonly ConcurrentDictionary<string, byte> _blocked = new();

    public async Task HandleAsync(string partition, Func<Task> persist, Func<Task> checkpoint)
    {
        if (_blocked.ContainsKey(partition))
            throw new InvalidOperationException("This partition is blocked after a failed attempt. Stop and investigate; do not checkpoint past it.");
        try
        {
            await persist();
            await checkpoint();
        }
        catch
        {
            _blocked.TryAdd(partition, 0);
            throw;
        }
    }
}

public static class TrainingStreamProcessor
{
    public static async Task RunAsync(
        string namespaceHost, string eventHub, string consumerGroup, BlobContainerClient checkpoints,
        TokenCredential credential, ITrainingPatternService service, ILogger logger, CancellationToken ct)
    {
        if (!namespaceHost.EndsWith(".servicebus.windows.net", StringComparison.Ordinal)
            || namespaceHost.Contains('/') || !eventHub.StartsWith("training-", StringComparison.Ordinal)
            || !consumerGroup.StartsWith("training-", StringComparison.Ordinal))
            throw new LabException("InvalidTrainingStream", 400, "Select a public-Azure training event hub and dedicated training consumer group.");
        var failure = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        var gate = new StreamCheckpointGate();
        var processor = new EventProcessorClient(checkpoints, consumerGroup, namespaceHost, eventHub, credential);
        processor.ProcessEventAsync += async args =>
        {
            if (!args.HasEvent || failure.Task.IsCompleted) return;
            try
            {
                await gate.HandleAsync(args.Partition.PartitionId,
                    async () =>
                    {
                        var data = args.Data.EventBody.ToObjectFromJson<ScannerObservation>(LabJson.Options)
                            ?? throw new LabException("InvalidTrainingObservation", 400, "The observation body is missing.");
                        await service.RecordObservationAsync(consumerGroup, args.Partition.PartitionId, data, args.CancellationToken);
                    },
                    () => args.UpdateCheckpointAsync(args.CancellationToken));
            }
            catch (Exception error)
            {
                logger.LogError("Stream processing stopped for partition {PartitionId}; sequence {SequenceNumber}; category {Category}.",
                    args.Partition.PartitionId, args.Data.SequenceNumber, error.GetType().Name);
                failure.TrySetException(error);
            }
        };
        processor.ProcessErrorAsync += args =>
        {
            logger.LogError("Event processor dependency error for partition {PartitionId}; category {Category}.",
                args.PartitionId, args.Exception.GetType().Name);
            failure.TrySetException(args.Exception);
            return Task.CompletedTask;
        };
        await processor.StartProcessingAsync(ct);
        try
        {
            await Task.WhenAny(Task.Delay(Timeout.InfiniteTimeSpan, ct), failure.Task);
            if (failure.Task.IsCompleted) await failure.Task;
        }
        finally
        {
            using var stop = new CancellationTokenSource(TimeSpan.FromSeconds(20));
            await processor.StopProcessingAsync(stop.Token);
        }
    }
}
