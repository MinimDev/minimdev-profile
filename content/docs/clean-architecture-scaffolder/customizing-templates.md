---
title: Customizing Scriban Templates
description: Tailor generated C# files, namespaces, CQRS conventions, and controller shapes by editing ArchStudio's Scriban (.sbn) templates.
section: Customization
order: 3
updatedAt: "2026-10-27"
---

## How Template Rendering Works

ArchStudio uses the **Scriban** templating engine to separate entity metadata from C# code output. Every generated artifact—entities, CQRS commands and queries, FluentValidation validators, EF Core configurations, repositories, and REST controllers—corresponds to a plain-text `.sbn` template file.

This gives engineering teams complete control over coding conventions, base classes, result wrappers, and API attributes without modifying the core scaffolder logic.

## Editing `.sbn` Templates

1. Open your local clone of `minimdev-clean-architecture-scaffolder`.
2. Navigate to the `Templates/` directory in the source tree.
3. Open any `.sbn` file you want to adapt—for example:
   - `Templates/Application/CreateCommandHandler.sbn`
   - `Templates/Domain/` entity and error templates
   - `Templates/Infrastructure/` EF Core configuration and repository templates
   - `Templates/Presentation/` REST controller templates
4. Save your changes. ArchStudio picks up your modified templates on the very next **Run Scaffold** execution.

## Example Customization Ideas

- **Custom Result Wrappers**: Adjust command and query handler templates to return your organization's response envelope or RFC 9457 `ProblemDetails` conventions.
- **Authorization Policies**: Add default `[Authorize(Policy = "...")]` attributes to generated REST controllers.
- **Validation Rules**: Extend FluentValidation templates with stricter string length limits or domain-specific validation helpers.
- **Persistence Defaults**: Customize `IEntityTypeConfiguration` templates to enforce table naming conventions, column types, or default query filters.

## Pair with the Clean Architecture Template

Using **ArchStudio** alongside [Minimdev.CleanArchitecture.Template](/products/clean-architecture-template) gives your team a repeatable workflow from day one:

1. Bootstrap a fresh `.NET 10` solution using `dotnet new cleanarch -n MyProject -o MyProject`.
2. Open **ArchStudio** and point it at your newly created solution directory.
3. Scaffold new domain aggregates and vertical CQRS slices as requirements grow.
