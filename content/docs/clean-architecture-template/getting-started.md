---
title: Getting Started
description: Install Minimdev.CleanArchitecture.Template from NuGet, scaffold a .NET 10 solution, run 39 automated tests, and launch WebAPI + MudBlazor WebUI.
section: Getting Started
order: 1
updatedAt: "2026-10-30"
---

## Prerequisites

Before creating your first solution with `Minimdev.CleanArchitecture.Template`, verify that your development environment includes:

- **.NET 10 SDK** (or newer)
- **Visual Studio 2022 / 2026**, **JetBrains Rider**, or **VS Code** with C# Dev Kit
- **SQL Server** (LocalDB, Docker via the included `docker-compose.yml`, or a remote instance)

## Install the Template Package

Install the official template directly from NuGet using the .NET CLI:

```bash
dotnet new install Minimdev.CleanArchitecture.Template
```

To verify that the template is registered locally:

```bash
dotnet new list cleanarch
```

> **Prefer Visual Studio?** Open Visual Studio 2022 or 2026, choose **Create a new project**, search for **"Clean Architecture Solution"**, and click **Create**. All namespaces and project references are renamed automatically.

## Scaffold a New Solution

Generate a new Clean Architecture solution using the `cleanarch` short name:

```bash
dotnet new cleanarch -n MyCompany.OrderService -o MyCompany.OrderService
cd MyCompany.OrderService
dotnet build
```

### Generated Solution Structure

| Project Path | Layer | Primary Responsibility |
| --- | --- | --- |
| `src/Core/{Name}.Domain` | Core | Pure entities, value objects, domain events (**0 external NuGet packages**) |
| `src/Core/{Name}.Application` | Core | CQRS handlers (`ValueTask`), Mediator pipelines, FluentValidation, PBAC contracts, DTOs |
| `src/Infrastructure/{Name}.Infrastructure.Persistence` | Infrastructure | EF Core 10, Multi-DbContext, `AuditableEntityInterceptor`, JSON audit diffing, Repositories |
| `src/Infrastructure/{Name}.Infrastructure.Identity` | Infrastructure | ASP.NET Identity, PBAC Engine, JWT `TokenService`, Refresh Token rotation |
| `src/Infrastructure/{Name}.Infrastructure.Shared` | Infrastructure | Dynamic AppSettings, In-App Notifications, Hangfire background jobs |
| `src/Infrastructure/{Name}.Infrastructure.Messaging` | Infrastructure | MassTransit Event Bus (switchable InMemory, RabbitMQ, or ActiveMQ) |
| `src/Presentation/{Name}.WebAPI` | Presentation | Versioned REST API, **100% Offline Scalar UI**, Rate Limiting, OpenTelemetry |
| `src/Presentation/{Name}.WebUI` | Presentation | Blazor Server + MudBlazor UI, Command Palette (`Ctrl+K`), PBAC Matrix, 6 Themes |
| `tests/` | Testing | `Domain.UnitTests`, `Application.UnitTests`, and `Application.IntegrationTests` (39 tests) |

## Run Automated Tests (Zero SQL Server Setup)

The template ships with **39 automated tests** across Domain, Application, and end-to-end Integration suites. Integration tests use `CustomWebApplicationFactory` with **SQLite In-Memory**, so you can verify the entire HTTP pipeline locally or in CI/CD without provisioning a database server:

```bash
dotnet test
```

## Launch with Docker Compose or Local CLI

Start SQL Server, RabbitMQ, and the WebAPI container together using the included `docker-compose.yml`:

```bash
docker-compose up -d
```

Or run the `WebAPI` project directly via the .NET CLI:

```bash
dotnet run --project src/Presentation/MyCompany.OrderService.WebAPI
```

Open the bundled **100% offline Scalar OpenAPI UI** (no CDN assets required) to inspect endpoints, authenticate with JWT bearer tokens, and test live requests.

## Next Step: Visual Entity & CQRS Scaffolding

Once your solution is created, use our companion desktop tool **[MinimDev Clean Architecture Scaffolder (ArchStudio)](/products/clean-architecture-scaffolder)** to visually define Domain entities and generate full CQRS commands, queries, FluentValidation rules, EF Core configurations, Roslyn-injected `DbSet` properties, and REST controllers in seconds. Read the [ArchStudio Getting Started Guide](/docs/clean-architecture-scaffolder/getting-started).
