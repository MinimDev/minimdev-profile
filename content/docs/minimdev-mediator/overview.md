---
title: Overview
description: Preview documentation for MinimDev.Mediator, the standalone MIT-licensed Roslyn source-generated mediator extracted from MinimDev Clean Architecture.
section: Getting Started
order: 1
updatedAt: "2026-04-02"
---

## Standalone Source-Generated Mediator

`MinimDev.Mediator` extracts the compile-time CQRS and notification dispatcher originally built inside `Minimdev.CleanArchitecture.Template` into an independent NuGet package suitable for any `.NET 10` project.

### Status

This package is currently in **Active Preview (`0.4.0-preview`)**. If you want the full source-generated mediator immediately in production today, install `Minimdev.CleanArchitecture.Template`.

## Design Goals

- **Zero Runtime Reflection**: Roslyn `IIncrementalGenerator` emits concrete handler wiring at compile time.
- **100% MIT Licensed**: Free for personal, open-source, and commercial enterprise workloads.
- **Minimal API Footprint**: Clean `IRequest<TResponse>`, `IRequestHandler<TRequest, TResponse>`, `INotification`, and `IPipelineBehavior<TRequest, TResponse>` abstractions.

## Planned Registration API

```csharp
builder.Services.AddMinimDevMediator(options =>
{
    options.AddBehavior(typeof(ValidationBehavior<,>));
    options.AddBehavior(typeof(LoggingBehavior<,>));
});
```

Follow releases on the [Changelog & Roadmap](/changelog) page for the upcoming `v1.0.0` NuGet publication.
