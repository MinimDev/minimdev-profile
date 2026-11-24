---
title: Source-Generated Mediator
description: Dispatch CQRS commands, queries, and domain notifications at compile time with zero runtime reflection and a free MIT license.
section: Architecture
order: 3
updatedAt: "2026-03-14"
---

## Why Compile-Time Source Generation

Traditional .NET mediator implementations rely on runtime assembly scanning and reflection to discover handlers and build delegate pipelines during application startup. `Minimdev.CleanArchitecture.Template` replaces reflection scanning with a **MIT-licensed compile-time source-generated mediator**.

### Key Engineering Advantages

- **Zero Startup Scanning Overhead**: Handler registration and dispatch routing are emitted as static C# during compilation.
- **Compile-Time Diagnostics**: Missing handlers or mismatched generic signatures fail during `dotnet build` instead of crashing at runtime.
- **Native AOT & Trimming Friendly**: No dynamic reflection invokes that break ahead-of-time compilation.
- **Permissive MIT License**: Safe for commercial and enterprise products with zero runtime licensing friction.

## Defining a Command and Handler

Commands model write operations that mutate system state:

```csharp
public sealed record CreateCustomerCommand(
    string FullName,
    string Email
) : IRequest<Result<Guid>>;

public sealed class CreateCustomerCommandHandler(
    IApplicationDbContext context
) : IRequestHandler<CreateCustomerCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(
        CreateCustomerCommand request,
        CancellationToken cancellationToken)
    {
        var customer = Customer.Register(request.FullName, request.Email);
        context.Customers.Add(customer);
        await context.SaveChangesAsync(cancellationToken);

        return Result.Success(customer.Id);
    }
}
```

## Pipeline Behaviors

Cross-cutting concerns such as **FluentValidation**, structured request logging, and performance timing run as ordered pipeline behaviors around every command or query.

```csharp
public sealed class ValidationBehavior<TRequest, TResponse>(
    IEnumerable<IValidator<TRequest>> validators
) : IPipelineBehavior<TRequest, TResponse>
    where TRequest : IRequest<TResponse>
{
    public async Task<TResponse> Handle(
        TRequest request,
        RequestHandlerDelegate<TResponse> next,
        CancellationToken cancellationToken)
    {
        if (!validators.Any())
            return await next();

        var context = new ValidationContext<TRequest>(request);
        var failures = (await Task.WhenAll(
            validators.Select(v => v.ValidateAsync(context, cancellationToken))))
            .SelectMany(r => r.Errors)
            .Where(f => f is not null)
            .ToList();

        if (failures.Count != 0)
            throw new ValidationException(failures);

        return await next();
    }
}
```
