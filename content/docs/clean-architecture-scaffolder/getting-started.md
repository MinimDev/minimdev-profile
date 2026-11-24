---
title: Getting Started with ArchStudio
description: Install .NET MAUI workloads, clone MinimDev Clean Architecture Scaffolder (ArchStudio), and connect it to your .NET 10 Clean Architecture solution.
section: Getting Started
order: 1
updatedAt: "2026-10-27"
---

## Overview

**MinimDev Clean Architecture Scaffolder (ArchStudio)** is an open-source desktop GUI code generator built with **.NET 10** and **.NET MAUI Blazor Hybrid**. It serves as the official companion scaffolder for [Minimdev.CleanArchitecture.Template](/products/clean-architecture-template), generating complete vertical-slice Clean Architecture and CQRS boilerplate in seconds.

Instead of manually creating repetitive entities, commands, queries, validators, EF Core configurations, repositories, and REST controllers for every resource, ArchStudio lets you define your entity visually and render production-ready C# files directly into your solution.

### Core Tech Stack

- **Desktop UI**: .NET MAUI Blazor Hybrid
- **Template Engine**: Scriban (`.sbn` templates)
- **Syntax Parsing**: Roslyn (`Microsoft.CodeAnalysis.CSharp`)
- **Target Architecture**: Clean Architecture, CQRS, Mediator pattern, FluentValidation, Entity Framework Core

## Prerequisites

Because ArchStudio runs as a native desktop application using **.NET MAUI Blazor Hybrid**, you must have the `.NET 10 SDK` and the `.NET MAUI` workload installed on your development machine:

```bash
dotnet workload install maui
```

## Clone, Build, and Run

Clone the repository from GitHub, build the project, and launch the ArchStudio desktop application:

```bash
git clone https://github.com/MinimDev/minimdev-clean-architecture-scaffolder.git
cd minimdev-clean-architecture-scaffolder
dotnet build
dotnet run
```

## Target Solution Structure

Before running a scaffold, make sure you have an accessible target `.NET` solution generated from [Minimdev.CleanArchitecture.Template](/docs/clean-architecture-template/getting-started) (or following the same Clean Architecture conventions).

By default, ArchStudio expects your solution to contain the following layers:

| Layer Directory | Role |
| --- | --- |
| `Domain` | Domain entities, base auditable classes, and domain errors |
| `Application` | Repository interfaces, CQRS commands/queries, handlers, and FluentValidation rules |
| `Infrastructure.Persistence` | EF Core `IEntityTypeConfiguration` classes, repository implementations, and `ApplicationDbContext` |
| `WebAPI` | Thin `[ApiController]` REST endpoints with DTO bindings |

Once ArchStudio is open and pointed at your solution root, continue to the [Entity Scaffolding Guide](/docs/clean-architecture-scaffolder/entity-scaffolding-guide) to generate your first CRUD feature slice.
