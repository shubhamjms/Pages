using System;
using System.Linq;
using System.ServiceModel;
using Learning.Plugins;
using Microsoft.Crm.Sdk.Messages;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Messages;
using Microsoft.Xrm.Sdk.Query;

internal static class Program
{
    private static void Main()
    {
        var fixture = new Fixture();
        fixture.Call("  Replaced the charger.  ", "101");
        Check(fixture.Context.OutputParameters.Count == 2 &&
              (Guid)fixture.Context.OutputParameters["RequestId"] == fixture.Context.PrimaryEntityId &&
              (string)fixture.Context.OutputParameters["Outcome"] == "Resolved" &&
              fixture.Stage == 30 && fixture.Summary == "Replaced the charger." &&
              fixture.Writes == 1 && fixture.UpdateAttempts == 1 && fixture.Reads == 2,
            "The valid call must return the exact result and verify one saved change.");
        Console.WriteLine("PASS: resolve and verify the saved result");

        fixture.Call("Replaced the charger.", "101");
        Check((string)fixture.Context.OutputParameters["Outcome"] == "AlreadyResolved" &&
              fixture.UpdateAttempts == 1 && fixture.AccessChecks == 2,
            "A repeat must recheck access and must not try a second update.");
        Console.WriteLine("PASS: repeat without a second write");

        Reject(() => fixture.Call("Different summary.", "102"), "different summary");
        CheckRejected(fixture, "Replaced the charger.", 1, 1);
        Console.WriteLine("PASS: reject a different summary on a resolved request");

        fixture.CanWrite = false;
        Reject(() => fixture.Call("Replaced the charger.", "101"), "Read and Write access");
        CheckRejected(fixture, "Replaced the charger.", 1, 1);
        Check(fixture.AccessChecks == 4, "Even a no-write result must check access first.");
        Console.WriteLine("PASS: deny a matching repeat without write access");

        fixture = new Fixture();
        Reject(() => fixture.Call("Replaced the charger.", "100"), "The request changed");
        CheckRejected(fixture, null, 0, 1);
        Check(fixture.Stage == 20, "A stale write must not move the request to Resolved.");
        Console.WriteLine("PASS: reject a stale version without retrying");

        fixture = new Fixture();
        Reject(() => fixture.Call(" \t ", "101"), "must contain text");
        CheckRejected(fixture, null, 0, 0);
        Check(fixture.AccessChecks == 0, "Invalid input must fail before reading the row.");
        Console.WriteLine("PASS: reject a whitespace-only summary");

        fixture = new Fixture();
        fixture.Context.IsInTransaction = false;
        Reject(() => fixture.Call("Replaced the charger.", "101"), "synchronous transactional");
        CheckRejected(fixture, null, 0, 0);
        Check(fixture.AccessChecks == 0, "An invalid context must fail before checking access.");
        Console.WriteLine("PASS: reject a nontransactional context");

        fixture = new Fixture { FailVerificationRead = true };
        Reject(() => fixture.Call("Replaced the charger.", "101"), "The operation failed");
        CheckRejected(fixture, "Replaced the charger.", 1, 1);
        Console.WriteLine("PASS: verification failure returns no success outputs (the fake does not model rollback)");
    }

    internal static void Check(bool success, string message)
    {
        if (!success) throw new InvalidOperationException(message);
    }

    private static void Reject(Action action, string messageFragment)
    {
        try { action(); }
        catch (InvalidPluginExecutionException error) when (error.Message.Contains(messageFragment)) { return; }
        throw new InvalidOperationException("Expected rejection: " + messageFragment);
    }

    private static void CheckRejected(Fixture fixture, string summary, int writes, int attempts)
    {
        Check(fixture.Context.OutputParameters.Count == 0 && fixture.Summary == summary &&
              fixture.Writes == writes && fixture.UpdateAttempts == attempts,
            "Unexpected output, saved value, or update count after rejection.");
    }
}

internal sealed class Fixture : IServiceProvider, IOrganizationServiceFactory, IOrganizationService, ITracingService
{
    private const string Api = "lab_ResolveRequest";
    private const string Table = "lab_servicerequest";
    private const string StageColumn = "lab_requeststage";
    private const string SummaryColumn = "lab_resolutionsummary";
    private readonly ResolveRequest handler = new ResolveRequest();
    private int version = 101;
    internal readonly LocalContext Context = new LocalContext();
    internal int Stage { get; private set; } = 20;
    internal string Summary { get; private set; }
    internal int Reads { get; private set; }
    internal int Writes { get; private set; }
    internal int UpdateAttempts { get; private set; }
    internal int AccessChecks { get; private set; }
    internal bool CanWrite { get; set; } = true;
    internal bool FailVerificationRead { get; set; }

    internal void Call(string summary, string expectedVersion)
    {
        var request = ResolveRequestCall.Build(Api, Table, Context.PrimaryEntityId, summary, expectedVersion);
        Program.Check(request.Parameters.Count == 3 && request.RequestName == Api &&
            request.Parameters["Target"] is EntityReference target && target.Id == Context.PrimaryEntityId &&
            target.LogicalName == Table && (string)request.Parameters["ResolutionSummary"] == summary &&
            (string)request.Parameters["ExpectedRowVersion"] == expectedVersion, "Incorrect SDK request contract.");
        Context.MessageName = request.RequestName;
        Context.InputParameters = request.Parameters;
        Context.OutputParameters.Clear();
        handler.Execute(this);
    }

    public object GetService(Type type)
    {
        if (type == typeof(IPluginExecutionContext)) return Context;
        if (type == typeof(IOrganizationServiceFactory) || type == typeof(ITracingService)) return this;
        throw new NotSupportedException(type.FullName);
    }

    public IOrganizationService CreateOrganizationService(Guid? userId)
    {
        Program.Check(userId == Context.UserId, "The service must use the execution user.");
        return this;
    }

    public Entity Retrieve(string table, Guid id, ColumnSet columns)
    {
        CheckTarget(table, id);
        Program.Check(!columns.AllColumns && columns.Columns.Count == 2 &&
            columns.Columns.Contains(StageColumn) && columns.Columns.Contains(SummaryColumn), "Retrieve only the two business fields.");
        Reads++;
        if (FailVerificationRead && Writes > 0) throw Fault(-1);
        return new Entity(table, id) { RowVersion = version.ToString(), [StageColumn] = new OptionSetValue(Stage), [SummaryColumn] = Summary };
    }

    public OrganizationResponse Execute(OrganizationRequest request)
    {
        if (request is RetrievePrincipalAccessRequest access)
        {
            CheckTarget(access.Target.LogicalName, access.Target.Id);
            Program.Check(access.Principal.LogicalName == "systemuser" && access.Principal.Id == Context.UserId,
                "Check rights for the execution user.");
            AccessChecks++;
            var response = new RetrievePrincipalAccessResponse();
            response.Results["AccessRights"] = CanWrite ? AccessRights.ReadAccess | AccessRights.WriteAccess : AccessRights.ReadAccess;
            return response;
        }
        if (request is UpdateRequest update)
        {
            CheckTarget(update.Target.LogicalName, update.Target.Id);
            UpdateAttempts++;
            Program.Check(CanWrite && update.ConcurrencyBehavior == ConcurrencyBehavior.IfRowVersionMatches &&
                update.Target.Attributes.Count == 2, "Use a minimal version-checked write with explicit access.");
            if (update.Target.RowVersion != version.ToString()) throw Fault(-2147088254);
            Stage = ((OptionSetValue)update.Target[StageColumn]).Value;
            Summary = (string)update.Target[SummaryColumn];
            version++;
            Writes++;
            return new UpdateResponse();
        }
        throw new NotSupportedException(request.RequestName);
    }

    private void CheckTarget(string table, Guid id) =>
        Program.Check(table == Table && id == Context.PrimaryEntityId, "Unexpected row in the local fixture.");

    private static FaultException<OrganizationServiceFault> Fault(int code) =>
        new FaultException<OrganizationServiceFault>(new OrganizationServiceFault { ErrorCode = code }, "Synthetic SDK fault.");

    public void Trace(string format, params object[] args) { }
    public Guid Create(Entity entity) => throw new NotSupportedException();
    public void Update(Entity entity) => throw new NotSupportedException("Use UpdateRequest with the version check.");
    public void Delete(string entityName, Guid id) => throw new NotSupportedException();
    public void Associate(string entityName, Guid entityId, Relationship relationship, EntityReferenceCollection relatedEntities) => throw new NotSupportedException();
    public void Disassociate(string entityName, Guid entityId, Relationship relationship, EntityReferenceCollection relatedEntities) => throw new NotSupportedException();
    public EntityCollection RetrieveMultiple(QueryBase query) => throw new NotSupportedException();
}

internal sealed class LocalContext : IPluginExecutionContext
{
    public string MessageName { get; set; }
    public ParameterCollection InputParameters { get; set; }
    public ParameterCollection OutputParameters { get; } = new ParameterCollection();
    public Guid UserId { get; } = Guid.NewGuid();
    public Guid PrimaryEntityId { get; } = Guid.NewGuid();
    public Guid CorrelationId { get; } = Guid.NewGuid();
    public bool IsInTransaction { get; set; } = true;
    public int Stage => 30;
    public int Mode => 0;
    public int IsolationMode => throw new NotSupportedException();
    public int Depth => throw new NotSupportedException();
    public string PrimaryEntityName => throw new NotSupportedException();
    public Guid? RequestId => throw new NotSupportedException();
    public string SecondaryEntityName => throw new NotSupportedException();
    public ParameterCollection SharedVariables => throw new NotSupportedException();
    public Guid InitiatingUserId => throw new NotSupportedException();
    public Guid BusinessUnitId => throw new NotSupportedException();
    public Guid OrganizationId => throw new NotSupportedException();
    public string OrganizationName => throw new NotSupportedException();
    public EntityImageCollection PreEntityImages => throw new NotSupportedException();
    public EntityImageCollection PostEntityImages => throw new NotSupportedException();
    public EntityReference OwningExtension => throw new NotSupportedException();
    public bool IsExecutingOffline => throw new NotSupportedException();
    public bool IsOfflinePlayback => throw new NotSupportedException();
    public Guid OperationId => throw new NotSupportedException();
    public DateTime OperationCreatedOn => throw new NotSupportedException();
    public IPluginExecutionContext ParentContext => throw new NotSupportedException();
}
