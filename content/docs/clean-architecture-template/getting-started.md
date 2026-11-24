---
title: Getting Started
description: Install Minimdev.CleanArchitecture.Template from NuGet, scaffold a .NET 10 solution, run migrations, and explore the Scalar API reference.
section: Getting Started
order: 1
updatedAt: "2026-03-14"
---

## Prerequisites

Before creating your first solution with `Minimdev.CleanArchitecture.Template`, verify that your local development machine has the required SDKs installed:

- **.NET 10 SDK** (or newer)
- **Visual Studio 2022**, **JetBrains Rider**, or **VS Code** with C# Dev Kit
- **SQL Server** (LocalDB, Docker container, or remote instance)

## Install the Template Package

Install the official template directly from NuGet using the .NET CLI:

```bash
dotnet new install Minimdev.CleanArchitecture.Template
```

To verify that the template is registered locally, list your installed templates:

```bash
dotnet new list cleanarch
```

## Scaffold a New Solution

Generate a new Clean Architecture solution using the `cleanarch` short name. The template automatically renames all `.csproj` files, solution entries, and C# namespaces to match your chosen project name.

```bash
dotnet new cleanarch -n Acme.Commerce -o Acme.Commerce
cd Acme.Commerce
```

### Generated Project Layout

| Project | Layer | Primary Responsibility |
| --- | --- | --- |
| `Acme.Commerce.Domain` | Core | Entities, value objects, domain events, and invariants |
| `Acme.Commerce.Application` | Core | CQRS commands/queries, validators, and abstractions |
| `Acme.Commerce.Infrastructure` | Infrastructure | Dual EF Core contexts, Identity, JWT, Hangfire, Polly |
| `Acme.Commerce.Api` | Presentation | ASP.NET Core endpoints, Scalar UI, rate limiting, health checks |

## Configure Database Connection Strings

Open `src/Acme.Commerce.Api/appsettings.Development.json` and update both the Application and Identity connection strings:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost,1433;Database=AcmeCommerceApp;User Id=sa;Password=YourStrongPassword!;TrustServerCertificate=True;",
    "IdentityConnection": "Server=localhost,1433;Database=AcmeCommerceIdentity;User Id=sa;Password=YourStrongPassword!;TrustServerCertificate=True;"
  }
}
```

## Apply Entity Framework Core Migrations

Run migrations for both DbContexts before launching the API:

```bash
dotnet ef database update --project src/Acme.Commerce.Infrastructure --startup-project src/Acme.Commerce.Api --context ApplicationDbContext
dotnet ef database update --project src/Acme.Commerce.Infrastructure --startup-project src/Acme.Commerce.Api --context IdentityDbContext
```

## Run and Explore Scalar API Docs

Start the Presentation host:

```bash
dotnet run --project src/Acme.Commerce.Api
```

Once running in `Development` mode, open the built-in **Scalar UI** at `/scalar/v1` to inspect endpoints, authenticate with a JWT bearer token, and test live requests. Verify container readiness at `/health`.
