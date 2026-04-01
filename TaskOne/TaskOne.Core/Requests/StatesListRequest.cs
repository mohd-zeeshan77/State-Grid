namespace TaskOne.Core.Requests;

public sealed class StatesListRequest(List<CreateStateRequest> States)
{
    public List<CreateStateRequest> States { get; } = States;
}
