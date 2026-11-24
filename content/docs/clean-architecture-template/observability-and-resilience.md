---
title: Messaging, Audit Trail & Observability
description: Switchable MassTransit event bus, automated JSON property audit diffing, reactive in-app notifications, 100% offline Scalar UI, Hangfire jobs, and OpenTelemetry.
section: Guides
order: 5
updatedAt: "2026-10-30"
---

## Switchable Event Bus with MassTransit

`Infrastructure.Messaging` configures **MassTransit** so your solution can start with **InMemory** transport during local development and switch to **RabbitMQ** or **ActiveMQ** in production without rewriting consumers.

Domain events published by `DomainEventPublishingBehaviour` are automatically picked up by discovered consumers:

```csharp
public sealed class CustomerCreatedConsumer : IConsumer<CustomerCreatedEvent>
{
    public Task Consume(ConsumeContext<CustomerCreatedEvent> context)
    {
        // React asynchronously (e.g., enqueue email or trigger in-app notification)
        return Task.CompletedTask;
    }
}
```

## Automated JSON Audit Diffing

`AuditableEntityInterceptor` inside `Infrastructure.Persistence` records structured property-level diffs (`OldValues` vs `NewValues` in JSON) whenever tracked entities change. Administrators can inspect history in the MudBlazor **AuditLogs** page using a side-by-side JSON diff modal with action filter chips and user search.

## Reactive In-App Notifications & Hangfire

`Infrastructure.Shared` provides Dynamic `AppSettings`, **Hangfire** background job processing, and **In-App Notifications**. On the Blazor frontend, `NotificationStateService` maintains centralized unread state and pushes instant badge updates across `MainLayout.razor`.

## 100% Offline Scalar OpenAPI UI

Unlike Swagger deployments that rely on external public CDNs, `WebAPI` bundles `scalar.min.js` locally so interactive OpenAPI documentation works out of the box even in air-gapped enterprise intranets.

## Structured Logging, OpenTelemetry & Rate Limiting

- **Serilog**: Pre-configured for structured Console (ideal for Docker & Dokploy log streams) and rolling File sinks.
- **OpenTelemetry**: Captures distributed traces and metrics across ASP.NET Core requests, outbound HTTP calls, and EF Core commands; export via OTLP by setting `OTEL_EXPORTER_OTLP_ENDPOINT`.
- **Rate Limiting & API Versioning**: Built-in ASP.NET Core rate-limiting policies protect endpoints alongside `/api/v1/*` route versioning.
