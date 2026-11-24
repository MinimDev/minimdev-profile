---
title: Architecture Overview
description: Understand how Minimdev.CleanArchitecture.Template enforces inward-only Clean Architecture across Core, four modular Infrastructure projects, and dual WebAPI + MudBlazor WebUI hosts.
section: Architecture
order: 2
updatedAt: "2026-10-30"
---

## The Dependency Rule

Every architectural boundary in `Minimdev.CleanArchitecture.Template` obeys one strict rule: **source code dependencies must always point inward**. Outer infrastructure concerns (EF Core 10, ASP.NET Identity, MassTransit, Hangfire, HTTP) implement interfaces defined in Core.

| Layer | Projects | Allowed Project References |
| --- | --- | --- |
| **Domain** | `src/Core/{Name}.Domain` | None (**0 project references & 0 external NuGet packages**) |
| **Application** | `src/Core/{Name}.Application` | `Domain` |
| **Infrastructure** | `Persistence`, `Identity`, `Shared`, `Messaging` | `Application`, `Domain` |
| **Presentation** | `WebAPI` and `WebUI` (Blazor Server + MudBlazor) | `WebAPI` wires `Application` + `Infrastructure`; `WebUI` calls `WebAPI` via HTTP REST Client |

## Pure Domain Layer (Zero Packages)

Unlike templates that leak third-party mediator interfaces (`INotification`) into domain entities, `src/Core/{Name}.Domain` has **zero external NuGet package references**. Entities raise framework-agnostic `IDomainEvent` contracts and protect their invariants with private setters and explicit factory methods.

```csharp
public sealed class Product : BaseAuditableEntity
{
    public string Name { get; private set; } = string.Empty;
    public decimal Price { get; private set; }

    public static Product Create(string name, decimal price)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new DomainException("Product name is required.");

        var product = new Product { Name = name.Trim(), Price = price };
        product.AddDomainEvent(new ProductCreatedEvent(product.Id, product.Name));
        return product;
    }
}
```

## Modular Infrastructure Split

Instead of packing every integration into one monolithic project, Infrastructure is split into four focused assemblies:

1. **`Infrastructure.Persistence`**: EF Core 10, Multi-DbContext, `AuditableEntityInterceptor` with automated JSON property diffing (`OldValues` vs `NewValues`), Unit of Work, and repositories.
2. **`Infrastructure.Identity`**: ASP.NET Core Identity, Enterprise PBAC (`PermissionPolicyProvider`, `PermissionAuthorizationHandler`, `IPermissionService`), JWT `TokenService`, and Refresh Token rotation.
3. **`Infrastructure.Shared`**: Dynamic `AppSettings`, reactive In-App Notifications, and Hangfire background jobs.
4. **`Infrastructure.Messaging`**: Switchable MassTransit Event Bus supporting InMemory, RabbitMQ, or ActiveMQ transports.

## 3-Tier Automated Testing Pyramid

The solution includes **39 automated tests** across three dedicated test projects:

- **`Domain.UnitTests`**: Fast domain invariant and business rule tests with zero I/O.
- **`Application.UnitTests`**: CQRS handler, validation, and PBAC permission unit tests (`PermissionsTests`).
- **`Application.IntegrationTests`**: End-to-end API tests powered by `CustomWebApplicationFactory` and **SQLite In-Memory**—requiring zero SQL Server setup locally or in CI pipelines.
