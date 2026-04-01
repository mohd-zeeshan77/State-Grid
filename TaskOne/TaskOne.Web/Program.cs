using Microsoft.EntityFrameworkCore;
using TaskOne.Persistence;
using TaskOne.Services;
using TaskOne.Web.Endpoints;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("MyContext"));
});
builder.Services.AddScoped<StateService>();
builder.Services.AddCors();
var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

//app.UseHttpsRedirection();
app.UseCors(option =>
{
    option.AllowAnyHeader();
    option.AllowAnyMethod();
    option.AllowAnyOrigin();
});

RouteGroupBuilder apiGroup = app.MapGroup("api");

apiGroup.MapStateEndpoints();
app.Run();

