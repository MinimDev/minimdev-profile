---
title: Observability, Resilience & Jobs
description: Production-ready OpenTelemetry tracing, Serilog structured logging, Polly HTTP resilience, Rate Limiting, and Hangfire background jobs.
section: Guides
order: 5
updatedAt: "2026-03-14"
---

## Structured Logging with Serilog

The template ships with **Serilog** pre-configured for both structured **Console** output (ideal for Docker & Dokploy log streams) and rolling **File** sinks for local diagnostics. Request correlation IDs are attached automatically so every SQL query and handler log can be traced back to a single HTTP request.

## OpenTelemetry Instrumentation

Distributed traces and runtime metrics are wired through `OpenTelemetry.Extensions.Hosting` covering ASP.NET Core requests, outbound `HttpClient` calls, and Entity Framework Core commands. Export telemetry over OTLP to Jaeger, Grafana Tempo, Seq, or Aspire Dashboard by setting `OTEL_EXPORTER_OTLP_ENDPOINT`.

## Polly HTTP Resilience & Rate Limiting

External HTTP clients use `Microsoft.Extensions.Http.Resilience` backed by Polly v8:

- **Exponential Backoff Retries** for transient 5xx and network faults
- **Circuit Breakers** to shed failing downstream dependencies cleanly
- **Attempt & Total Timeouts** preventing thread-pool starvation

Incoming traffic is guarded by ASP.NET Core **Rate Limiting** policies (fixed window and sliding window presets) alongside **Response Caching** for read-heavy endpoints.

## Background Jobs with Hangfire

Long-running workflows—such as transactional emails, webhook deliveries, or nightly reconciliation—are offloaded to **Hangfire** backed by SQL Server storage.

```csharp
backgroundJobClient.Enqueue<IInvoiceMailer>(
    mailer => mailer.SendReceiptAsync(invoice.Id, CancellationToken.None));
```

Always protect the `/hangfire` dashboard behind an authenticated administrator authorization filter before deploying to production.
