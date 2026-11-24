---
title: Architecture Overview
description: Understand how MinimDev enforces Clean Architecture, Domain-Driven Design, and strict inward-only dependency rules across layers.
section: Architecture
order: 2
updatedAt: "2026-03-14"
---

## The Dependency Rule

Every architectural boundary in `Minimdev.CleanArchitecture.Template` obeys one non-negotiable constraint: **source code dependencies must always point inward**. Outer infrastructure concerns (SQL Server, Entity Framework Core, HTTP transport, Hangfire) implement abstractions owned by the Application and Domain core.

| Layer | Allowed Project References | Forbidden Dependencies |
| --- | --- | --- |
| **Domain** | None | EF Core, ASP.NET Core, HTTP clients, serialization SDKs |
| **Application** | Domain | Database drivers, concrete email/storage SDKs, HTTP context |
| **Infrastructure** | Application, Domain | Presentation controllers, UI components |
| **Presentation** | Application, Infrastructure (DI wiring only) | Direct SQL queries or business rule duplication |

## Why Domain-Driven Design

Instead of spreading validation and state mutation across anemic service classes, entities protect their own invariants through private setters and explicit factory or domain methods.

```csharp
public sealed class Invoice : BaseAuditableEntity
{
    public InvoiceStatus Status { get; private set; } = InvoiceStatus.Draft;

    public void FinalizeInvoice()
    {
        if (Status != InvoiceStatus.Draft)
            throw new DomainException("Only draft invoices can be finalized.");

        Status = InvoiceStatus.Finalized;
        AddDomainEvent(new InvoiceFinalizedEvent(Id));
    }
}
```

## Vertical Feature Slices Inside Application

Within the `Application` project, commands, queries, validators, and DTOs are organized by business feature rather than by technical file type. When modifying an `Orders` capability, every related request, handler, and FluentValidation rule sits in the same folder.

## Testing Strategy

Because `Domain` and `Application` depend on zero external infrastructure packages:

- **Domain unit tests** run in milliseconds without mocks or test databases.
- **Application handler tests** substitute `IApplicationDbContext` or run against fast isolated containers.
- **Presentation integration tests** boot the full pipeline using `WebApplicationFactory<Program>`.
