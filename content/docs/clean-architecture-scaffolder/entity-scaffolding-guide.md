---
title: Entity Scaffolding Guide
description: Use the Visual Entity Builder, configure CQRS and auditing options, and auto-inject DbSet properties into ApplicationDbContext via Roslyn.
section: User Guide
order: 2
updatedAt: "2026-10-27"
---

## 1. Visual Entity Builder

Open the **ArchStudio** desktop application and select **Entity Builder** in the sidebar to define your resource:

1. **Entity Name**: Enter the singular name of your entity (for example, `Supplier`, `Product`, or `Customer`). The scaffolding engine automatically resolves the plural form for collections, routes, and `DbSet` names.
2. **Properties**: Add the properties and CLR types that belong to your domain model.

### Automatic Auditing & Soft-Delete Filtering

You **do not** need to manually declare auditing fields such as `IsDeleted` or `CreatedAt` when your entity inherits from `BaseAuditableEntity` or implements `ISoftDeletable`.

- If you include auditable properties in the builder, ArchStudio automatically filters them out of generated API Data Transfer Objects (DTOs) and CQRS `UpdateCommand` payloads.
- This keeps your OpenAPI / Swagger schemas clean and prevents internal audit metadata from leaking into public write contracts.

## 2. Scaffolding Options

Before clicking **Run Scaffold**, toggle exactly which artifacts the engine should generate for your entity:

| Option | Generated Output |
| --- | --- |
| **Entity class** | Domain entity file under `Domain/Entities/{Entity}.cs` |
| **Domain errors** | Standardized domain error / exception definitions |
| **Repository interface** | `I{Entity}Repository.cs` contract inside the Application layer |
| **CQRS - Create command** | `CreateCommand`, `CreateCommandHandler`, and FluentValidation validator |
| **CQRS - Update command** | `UpdateCommand`, `UpdateCommandHandler`, and FluentValidation validator with clean DTO binding that avoids leaking `Id` into the JSON body |
| **CQRS - Delete command** | `DeleteCommand` and `DeleteCommandHandler` with automatic Soft Delete support for `ISoftDeletable` entities |
| **CQRS - Get by id query** | Query and handler for retrieving a single record |
| **CQRS - Get all query** | Paginated query and handler for listing records |
| **EF Core config** | `IEntityTypeConfiguration<T>` mapping in the Persistence layer |
| **Repository class** | Concrete repository implementation backed by EF Core |
| **REST controller** | `[ApiController]` class exposing endpoints wired directly to mediator commands and queries |

### Overwriting Existing Files

Enable **Overwrite existing files** when regenerating an entity after schema edits (for example, adding a new property to `Supplier`). When unchecked, ArchStudio safely skips files that already exist on disk.

## 3. Running the Scaffolder & Roslyn DbContext Injection

Click **Run Scaffold** to execute the generation pipeline:

1. ArchStudio renders every selected artifact using its Scriban templates and writes the files into their corresponding Clean Architecture layers.
2. When **Auto-inject DbSet in DbContext** is enabled, ArchStudio parses your existing `ApplicationDbContext.cs` using **Roslyn Syntax Trees** (`Microsoft.CodeAnalysis.CSharp`) and safely inserts the new `DbSet` property without disturbing surrounding code:

```csharp
public DbSet<Supplier> Suppliers => Set<Supplier>();
```

Because modifications are performed via Roslyn AST rewriting rather than fragile string replacement, your existing `ApplicationDbContext` formatting and custom configurations stay intact.
