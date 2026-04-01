using System;
using System.Collections.Generic;
using System.Text;

namespace TaskOne.Persistence;

public sealed class State
{
    public int Id {  get; set; }
    public required string Name { get; set; }
    public required string Code { get; set; }
}
