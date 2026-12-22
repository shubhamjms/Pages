using Microsoft.Data.Sqlite;

namespace CrmCapstone;

public sealed class SqliteRecordStore(string filename) : IRecordStore
{
    private string ConnectionString => new SqliteConnectionStringBuilder
    {
        DataSource = Path.GetFullPath(filename),
        DefaultTimeout = 10
    }.ToString();

    public async Task InitializeAsync(CancellationToken ct)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(Path.GetFullPath(filename))!);
        await using var connection = new SqliteConnection(ConnectionString);
        await connection.OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = """
            PRAGMA journal_mode=WAL;
            CREATE TABLE IF NOT EXISTS records (
                partition_key TEXT NOT NULL,
                row_key TEXT NOT NULL,
                document TEXT NOT NULL,
                revision INTEGER NOT NULL,
                PRIMARY KEY (partition_key, row_key)
            );
            """;
        await command.ExecuteNonQueryAsync(ct);
    }

    public async Task<Versioned<T>?> GetAsync<T>(string partition, Guid id, CancellationToken ct) where T : class
    {
        await using var connection = new SqliteConnection(ConnectionString);
        await connection.OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT document, revision FROM records WHERE partition_key=$partition AND row_key=$id";
        command.Parameters.AddWithValue("$partition", partition);
        command.Parameters.AddWithValue("$id", id.ToString("D"));
        await using var reader = await command.ExecuteReaderAsync(ct);
        if (!await reader.ReadAsync(ct)) return null;
        return new Versioned<T>(LabJson.Read<T>(reader.GetString(0)), reader.GetInt64(1).ToString(System.Globalization.CultureInfo.InvariantCulture));
    }

    public async Task<bool> TryAddAsync<T>(string partition, Guid id, T value, CancellationToken ct) where T : class
    {
        await using var connection = new SqliteConnection(ConnectionString);
        await connection.OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = """
            INSERT INTO records(partition_key,row_key,document,revision) VALUES($partition,$id,$document,1)
            ON CONFLICT(partition_key,row_key) DO NOTHING
            """;
        command.Parameters.AddWithValue("$partition", partition);
        command.Parameters.AddWithValue("$id", id.ToString("D"));
        command.Parameters.AddWithValue("$document", LabJson.Write(value));
        return await command.ExecuteNonQueryAsync(ct) == 1;
    }

    public async Task<bool> TryReplaceAsync<T>(string partition, Guid id, T value, string version, CancellationToken ct) where T : class
    {
        if (!long.TryParse(version, out var revision))
            throw new InvalidDataException("The SQLite record revision is invalid.");
        await using var connection = new SqliteConnection(ConnectionString);
        await connection.OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = """
            UPDATE records SET document=$document,revision=revision+1
            WHERE partition_key=$partition AND row_key=$id AND revision=$revision
            """;
        command.Parameters.AddWithValue("$partition", partition);
        command.Parameters.AddWithValue("$id", id.ToString("D"));
        command.Parameters.AddWithValue("$document", LabJson.Write(value));
        command.Parameters.AddWithValue("$revision", revision);
        return await command.ExecuteNonQueryAsync(ct) == 1;
    }

    public async Task<IReadOnlyList<T>> ListAsync<T>(string partition, CancellationToken ct) where T : class
    {
        await using var connection = new SqliteConnection(ConnectionString);
        await connection.OpenAsync(ct);
        await using var command = connection.CreateCommand();
        command.CommandText = "SELECT document FROM records WHERE partition_key=$partition LIMIT 101";
        command.Parameters.AddWithValue("$partition", partition);
        await using var reader = await command.ExecuteReaderAsync(ct);
        List<T> result = [];
        while (await reader.ReadAsync(ct)) result.Add(LabJson.Read<T>(reader.GetString(0)));
        if (result.Count > 100)
            throw new LabException("LabRecordLimit", 409, "This exercise is limited to 100 records; use a documented paging design for larger workloads.");
        return result;
    }
}
