using Microsoft.AspNetCore.Http.HttpResults;
using TaskOne.Core.Dtos;
using TaskOne.Core.Requests;
using TaskOne.Services;

namespace TaskOne.Web.Endpoints;

public static class StateEndpoints
{
    public static IEndpointRouteBuilder MapStateGroup(this IEndpointRouteBuilder endpoints)
    {
        return endpoints.MapGroup("state");
    }
    public static IEndpointRouteBuilder MapStateEndpoints(this IEndpointRouteBuilder endpoints)
    {
        ArgumentNullException.ThrowIfNull(endpoints);
        IEndpointRouteBuilder stateGroup = endpoints.MapStateGroup();
        stateGroup.MapGet("", GetStates);
        stateGroup.MapPost("", EditStatesList);
        return endpoints;
    }

    private static Ok<IEnumerable<StateDto>> GetStates(StateService service)
    {
        IEnumerable<StateDto> states = service.GetAllStates();
        return TypedResults.Ok(states);
    }
    private static IResult EditStatesList(StateService service, StatesListRequest request)
    {
        service.SaveSates(request);
        IEnumerable<StateDto> states = service.GetAllStates();
        return TypedResults.Ok(states); ;
    }
}
