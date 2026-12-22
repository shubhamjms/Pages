using Azure.Messaging;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace CrmCapstone.Patterns;

public static class PatternChecks
{
    public static async Task RunAsync()
    {
        var directory = Path.Combine(Path.GetTempPath(), $"crm-pattern-checks-{Guid.NewGuid():N}");
        Directory.CreateDirectory(directory);
        var checks = 0;
        void Check(bool condition, string name)
        {
            if (!condition) throw new InvalidOperationException($"Pattern check failed: {name}");
            checks++;
        }
        try
        {
            var store = new SqliteRecordStore(Path.Combine(directory, "checks.db"));
            await store.InitializeAsync(CancellationToken.None);
            var service = new TrainingPatternService(store, NullLogger<TrainingPatternService>.Instance);
            var input = new ReservationInput(Guid.NewGuid(), "TRAINING-pattern-order", false);
            var reserved = await service.ReserveAsync(input, CancellationToken.None);
            Check(reserved.State == "Reserved", "synthetic reservation persisted");
            Check(await service.ReserveAsync(input, CancellationToken.None) == reserved, "activity repetition reuses reservation");
            Check(await FailsAsync(() => service.ReserveAsync(input with { OrderName = "TRAINING-other" }, CancellationToken.None)),
                "conflicting reservation identity rejected");
            var released = await service.ReleaseAsync(input, CancellationToken.None);
            Check(released.State == "Released", "explicit compensation recorded");
            Check(await service.ReleaseAsync(input, CancellationToken.None) == released, "compensation repeat is safe");
            Check((await service.ReserveAsync(input, CancellationToken.None)).State == "Released", "released intent is not silently re-reserved");

            var fixture = await File.ReadAllTextAsync(Path.Combine(AppContext.BaseDirectory, "Fixtures", "training-cloudevent.json"));
            var envelope = CloudEvent.Parse(BinaryData.FromString(fixture))
                ?? throw new InvalidDataException("The training CloudEvent fixture is null.");
            var data = GridReceiptFunction.Decode(envelope);
            Check(await service.RecordEventAsync(data.Id, envelope.Source, data.Data, CancellationToken.None), "new event receipt persisted");
            Check(!await service.RecordEventAsync(data.Id, envelope.Source, data.Data, CancellationToken.None), "duplicate event is explicit no-new-receipt");
            Check(await FailsAsync(() => service.RecordEventAsync(data.Id, envelope.Source,
                data.Data with { OrderName = "TRAINING-conflict" }, CancellationToken.None)), "conflicting duplicate event rejected");
            envelope.Type = "Northstar.Unapproved.Type";
            Check(Fails(() => GridReceiptFunction.Decode(envelope)), "wrong event type rejected");

            var observation = new ScannerObservation(Guid.NewGuid(), "TRAINING-SCANNER-1", 42,
                new DateTimeOffset(2026, 12, 22, 12, 0, 0, TimeSpan.Zero));
            await service.RecordObservationAsync("training-analysis", "0", observation, CancellationToken.None);
            await service.RecordObservationAsync("training-analysis", "0", observation, CancellationToken.None);
            Check((await store.ListAsync<ScannerObservation>("pattern-stream-training-analysis-0", CancellationToken.None)).Count == 1,
                "observation replay does not duplicate its persisted receipt");
            Check(await FailsAsync(() => service.RecordObservationAsync("training-analysis", "0",
                observation with { Reading = 100 }, CancellationToken.None)), "conflicting observation ID rejected");

            var gate = new StreamCheckpointGate();
            List<string> sequence = [];
            await gate.HandleAsync("0", () => { sequence.Add("persist"); return Task.CompletedTask; },
                () => { sequence.Add("checkpoint"); return Task.CompletedTask; });
            Check(sequence.SequenceEqual(["persist", "checkpoint"]), "checkpoint follows persistence");
            var checkpoints = 0;
            try
            {
                await gate.HandleAsync("1", () => throw new IOException("Synthetic store outage."),
                    () => { checkpoints++; return Task.CompletedTask; });
                throw new InvalidOperationException("Expected the persistence failure to propagate.");
            }
            catch (IOException) { Check(checkpoints == 0, "failed persistence does not checkpoint"); }
            try
            {
                await gate.HandleAsync("1", () => Task.CompletedTask,
                    () => { checkpoints++; return Task.CompletedTask; });
                throw new InvalidOperationException("Expected the partition to remain blocked.");
            }
            catch (InvalidOperationException error) when (error.Message.StartsWith("This partition is blocked", StringComparison.Ordinal))
            { Check(checkpoints == 0, "later event cannot checkpoint across an unresolved failure"); }
            await gate.HandleAsync("2", () => Task.CompletedTask, () => { checkpoints++; return Task.CompletedTask; });
            Check(checkpoints == 1, "an independent partition has separate progress");
            Console.WriteLine($"{checks} event-pattern checks passed. No Functions host, Durable replay, broker, Azure resource or Dataverse was contacted.");
        }
        finally
        {
            SqliteConnection.ClearAllPools();
            Directory.Delete(directory, recursive: true);
        }
    }

    private static bool Fails(Action action)
    {
        try { action(); }
        catch (LabException) { return true; }
        return false;
    }

    private static async Task<bool> FailsAsync(Func<Task> action)
    {
        try { await action(); }
        catch (LabException) { return true; }
        return false;
    }
}
