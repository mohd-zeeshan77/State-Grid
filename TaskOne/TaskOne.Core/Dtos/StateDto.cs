using System;
using System.Collections.Generic;
using System.Text;

namespace TaskOne.Core.Dtos;

public sealed class StateDto(int Id,string Name,string Code)
{
    public int Id { get; } = Id;
    public string Name { get; } = Name;
    public string Code { get; } = Code;
}
