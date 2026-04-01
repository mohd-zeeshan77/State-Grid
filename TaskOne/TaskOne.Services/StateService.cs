using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using TaskOne.Core.Dtos;
using TaskOne.Core.Requests;
using TaskOne.Persistence;

namespace TaskOne.Services;

public sealed class StateService
{
    private readonly AppDbContext _dbContext;
    private readonly ILogger<StateService> _logger;
    public StateService(AppDbContext dbContext, ILogger<StateService> logger)
    {
        _dbContext = dbContext ?? throw new ArgumentNullException(nameof(dbContext));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
    }

    public IEnumerable<StateDto> GetAllStates()
    {
        IList<StateDto> states = _dbContext.State
                                .Select(state=> new StateDto (state.Id, state.Name,state.Code))
                                .ToArray();
        return new ReadOnlyCollection<StateDto>(states);
    }
    public void SaveSates(StatesListRequest request)
    {
        if (request?.States == null || request.States.Count == 0)
        {
            _logger.LogWarning("No states to process in the request.");
            return;
        }
        foreach (CreateStateRequest item in request.States)
        {
            if (item.IsDeleted && item.Id.HasValue)
            {
                State? stateToDelete = _dbContext.State.Find(item.Id);
                if (stateToDelete != null)
                {
                    _dbContext.Remove(stateToDelete);
                }
                continue;
            }
            if (string.IsNullOrWhiteSpace(item.Name) || string.IsNullOrWhiteSpace(item.Code))
            {
                _logger.LogWarning("Invalid state data skipped: {Name}, {Code}", item.Name, item.Code);
                continue;
            }
            if (item.Id.HasValue)
            {
                State? existing = _dbContext.State.Find(item.Id);
                if (existing != null)
                {
                    existing.Name = item.Name;
                    existing.Code = item.Code;
                }
            }
            else
            {
                State? state = _dbContext.State.FirstOrDefault(s=>s.Name == item.Name && s.Code ==item.Code);
                if(state is not null)
                {
                    _logger.LogError("State already exist {item.Name} , {Item.Code}",item.Name, item.Code);
                    continue;
                }
                state = new State
                {
                    Name = item.Name,
                    Code = item.Code
                };
                _dbContext.State.Add(state);
            }
        }
        _dbContext.SaveChanges();
    }
}
