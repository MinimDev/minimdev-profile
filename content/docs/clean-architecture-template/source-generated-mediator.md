---
title: Source-Generated Mediator
description: How Minimdev.CleanArchitecture.Template v1.9.0 integrates third-party MIT-licensed martinothamar/Mediator with ValueTask<TResult> handlers and ordered CQRS pipelines.
section: Architecture
order: 3
updatedAt: "2026-10-30"
---

## Why Compile-Time Source Generation

Traditional .NET mediator implementations rely on runtime assembly scanning and reflection to discover handlers, and some have shifted to dual/commercial licensing. Starting in **v1.9.0**, `Minimdev.CleanArchitecture.Template` integrates the **third-party, 100% free MIT-licensed [`martinothamar/Mediator`](https://github.com/martinothamar/Mediator)** (`Mediator.Abstractions` and `Mediator.SourceGenerator`) library.

### Key Engineering Advantages

- **Zero Runtime Reflection**: Handler registration and strongly-typed in-process dispatchers are emitted at build time by Roslyn Source Generators.
- **Low-Allocation `ValueTask<TResult>`**: CQRS handlers and pipeline behaviors return `ValueTask<TResult>`, eliminating unnecessary heap allocations on hot paths.
- **.NET 10 Native AOT Ready**: Static dispatch wiring stays compatible with Native AOT compilation and trimming.
- **EF Core Scoped Lifetime Safety**: Configured with `[assembly: MediatorOptions(ServiceLifetime = ServiceLifetime.Scoped)]` to integrate safely with scoped EF Core `DbContext` instances without captive dependencies.
- **Permissive MIT License**: Safe for commercial and enterprise products with zero licensing keys or royalties.

## Defining a `ValueTask` Command and Handler

Commands model write operations that mutate domain state:

```csharp
using Mediator;

public sealed record CreateCustomerCommand(
    string FullName,
    string Email
) : IRequest<Result<Guid>>;

public sealed class CreateCustomerCommandHandler(
    ICustomerRepository repository,
    IUnitOfWork unitOfWork
) : IRequestHandler<CreateCustomerCommand, Result<Guid>>
{
    public async ValueTask<Result<Guid>> Handle(
        CreateCustomerCommand request,
        CancellationToken cancellationToken)
    {
        var customer = Customer.Register(request.FullName, request.Email);
        await repository.AddAsync(customer, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<Guid>.Success(customer.Id);
    }
}
```

## Built-In CQRS Pipeline Behaviors

Every request flows through four ordered pipeline behaviors registered in `Application`:

1. **`IdempotencyBehaviour`** — Short-circuits duplicate write requests using the `Idempotency-Key` HTTP header.
2. **`LoggingBehaviour`** — Records structured request logs and execution timing.
3. **`ValidationBehaviour`** — Runs FluentValidation validators automatically before handlers execute.
4. **`DomainEventPublishingBehaviour`** — Dispatches domain events collected from entities to the **MassTransit** event bus after database commits succeed.
