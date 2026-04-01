namespace TaskOne.Core.Requests;

public sealed class CreateStateRequest(int? Id, string Name, string Code,bool IsDeleted)
{
    public int? Id { get; } = Id;
    public string Name { get; } = Name;
    public string Code { get; } = Code;
    public bool IsDeleted { get; } = IsDeleted;
}
