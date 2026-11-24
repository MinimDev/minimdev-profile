export type ProductCategory = 'Templates' | 'Libraries' | 'Tooling';
export type ProductStatus = 'Stable' | 'In Progress' | 'Planned';

export interface ProductCapability {
  index: string;
  title: string;
  summary: string;
  details: string;
  featured?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  ecosystem: string;
  status: ProductStatus;
  version: string;
  license: string;
  githubRepo?: string;
  githubUrl?: string;
  nugetPackageId?: string;
  nugetUrl?: string;
  installCommand?: string;
  createCommand?: string;
  defaultDocSlug?: string;
  hasDocs: boolean;
  isFlagship?: boolean;
  highlights: string[];
  capabilities: ProductCapability[];
}

export interface ArchitectureCodeSample {
  id: string;
  label: string;
  fileName: string;
  language: string;
  code: string;
}

export interface ArchitectureLayer {
  id: 'domain' | 'application' | 'infrastructure' | 'presentation';
  ringOrder: number;
  name: string;
  projectPattern: string;
  summary: string;
  dependencyRule: string;
  allowedDependencies: string[];
  responsibilities: string[];
  technologies: string[];
  codeSamples: ArchitectureCodeSample[];
}

export type ChangeType = 'Added' | 'Improved' | 'Fixed';

export interface ChangelogItem {
  type: ChangeType;
  text: string;
}

export interface ChangelogRelease {
  id: string;
  productSlug: string;
  productName: string;
  version: string;
  date: string;
  title: string;
  summary: string;
  changes: ChangelogItem[];
}

export interface RoadmapMilestone {
  id: string;
  quarter: string;
  productName: string;
  productSlug?: string;
  status: 'Active' | 'In Progress' | 'Planned';
  title: string;
  description: string;
  deliverables: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'clean-architecture-template',
    name: 'Minimdev.CleanArchitecture.Template',
    shortName: 'Clean Architecture Template',
    tagline: 'Production-ready .NET 10 Clean Architecture & DDD solution template with a compile-time source-generated mediator.',
    description:
      'Bootstrap maintainable enterprise .NET 10 solutions in seconds. Enforces strict inward-only dependencies across Core, Infrastructure, and Presentation layers with zero-reflection CQRS dispatching, dual EF Core contexts, JWT Refresh Token auth, Scalar OpenAPI, Hangfire jobs, Polly resilience, and OpenTelemetry.',
    category: 'Templates',
    ecosystem: '.NET 10 / C#',
    status: 'Stable',
    version: '1.0.0',
    license: 'MIT',
    githubRepo: 'MinimDev/dotnet-clean-architecture-template',
    githubUrl: 'https://github.com/MinimDev/dotnet-clean-architecture-template',
    nugetPackageId: 'Minimdev.CleanArchitecture.Template',
    nugetUrl: 'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template',
    installCommand: 'dotnet new install Minimdev.CleanArchitecture.Template',
    createCommand: 'dotnet new cleanarch -n MyProject -o MyProject',
    defaultDocSlug: 'getting-started',
    hasDocs: true,
    isFlagship: true,
    highlights: [
      '.NET 10 Ready',
      'Source-Generated Mediator (MIT)',
      'CQRS & Domain-Driven Design',
      'Dual EF Core Contexts',
      'JWT & Refresh Token Flows',
      'Scalar UI & OpenTelemetry',
    ],
    capabilities: [
      {
        index: '01',
        title: 'Compile-Time Source-Generated Mediator',
        summary: 'Zero-reflection CQRS dispatching generated at build time under a permissive MIT license.',
        details:
          'Eliminates runtime assembly scanning and reflection overhead during startup and request dispatching. Handlers, pipeline behaviors, and notifications are wired statically by Roslyn source generators for predictable latency and Native AOT readiness.',
        featured: true,
      },
      {
        index: '02',
        title: 'Strict Layered Clean Architecture & DDD',
        summary: 'Clear boundaries between Domain, Application, Infrastructure, and Presentation projects.',
        details:
          'Domain entities, value objects, and domain events stay completely decoupled from ORM, HTTP, or external SDK packages. Dependency inversion keeps business logic portable and fast to unit test.',
      },
      {
        index: '03',
        title: 'Dual EF Core Contexts & Identity Auth',
        summary: 'Isolated Application and ASP.NET Core Identity DbContexts with JWT + Refresh Token rotation.',
        details:
          'Separates security tables from core domain schemas so migrations remain focused and independent. Ships with token revocation, refresh token rotation, and role/policy hooks configured out of the box.',
      },
      {
        index: '04',
        title: 'Production Resilience, Jobs & Observability',
        summary: 'Pre-wired OpenTelemetry, Serilog, Polly HTTP resilience, Rate Limiting, Scalar UI, and Hangfire.',
        details:
          'Move directly to domain features instead of plumbing cross-cutting concerns. Includes structured Console + File Serilog sinks, health check endpoints, response caching, Scalar interactive API explorer, and SQL-backed Hangfire background workers.',
        featured: true,
      },
    ],
  },
  {
    slug: 'minimdev-mediator',
    name: 'MinimDev.Mediator',
    shortName: 'MinimDev Mediator',
    tagline: 'Standalone MIT-licensed Roslyn source-generated mediator package extracted for any .NET 10 solution.',
    description:
      'A standalone, dependency-free CQRS and notification dispatcher powered by C# source generators. Built to give teams compile-time safety, pipeline behaviors, and zero-allocation request dispatch without commercial licensing constraints.',
    category: 'Libraries',
    ecosystem: '.NET 10 / Roslyn',
    status: 'In Progress',
    version: '0.4.0-preview',
    license: 'MIT',
    githubUrl: 'https://github.com/MinimDev',
    defaultDocSlug: 'overview',
    hasDocs: true,
    highlights: [
      'Roslyn Source Generator',
      'Zero Runtime Reflection',
      'Pipeline Behaviors',
      'Native AOT Friendly',
    ],
    capabilities: [
      {
        index: '01',
        title: 'Compile-Time Handler Wiring',
        summary: 'Missing or duplicate handlers surface as compiler diagnostics before code ever ships.',
        details:
          'Replaces runtime DI container scanning with generated static dispatch tables and extension methods.',
        featured: true,
      },
      {
        index: '02',
        title: 'Composable Pipeline Behaviors',
        summary: 'Chain validation, logging, transaction scopes, and caching with strongly typed middleware.',
        details:
          'Keeps cross-cutting application concerns concise without sacrificing stack trace clarity.',
      },
    ],
  },
  {
    slug: 'minimdev-result',
    name: 'MinimDev.Result',
    shortName: 'MinimDev Result',
    tagline: 'Lightweight Railway-Oriented Result and typed Error primitives for expressive .NET domain workflows.',
    description:
      'Replace exception-driven control flow with explicit, zero-overhead Result<T> types, typed domain error catalogs, and automatic RFC 9457 ProblemDetails mapping for Minimal APIs and controllers.',
    category: 'Libraries',
    ecosystem: '.NET 10 / C#',
    status: 'Planned',
    version: 'Roadmap',
    license: 'MIT',
    githubUrl: 'https://github.com/MinimDev',
    hasDocs: false,
    highlights: [
      'Typed Domain Errors',
      'RFC 9457 ProblemDetails',
      'Zero Exception Overhead',
    ],
    capabilities: [
      {
        index: '01',
        title: 'Explicit Error Contracts',
        summary: 'Model Validation, NotFound, Conflict, and Unauthorized outcomes directly in method signatures.',
        details:
          'Pairs naturally with CQRS command handlers and HTTP endpoint mappers.',
      },
    ],
  },
  {
    slug: 'minimdev-dokploy-kit',
    name: 'MinimDev.Dokploy.Kit',
    shortName: 'Dokploy Blueprints',
    tagline: 'Hardened multi-stage Dockerfiles, Traefik healthchecks, and Compose blueprints for self-hosted .NET & Next.js apps.',
    description:
      'Battle-tested container templates tailored for Dokploy servers. Includes chiseled .NET 10 runtime images, Next.js standalone runners, OpenTelemetry collector presets, and zero-downtime healthcheck patterns.',
    category: 'Tooling',
    ecosystem: 'Docker / Dokploy',
    status: 'Planned',
    version: 'Roadmap',
    license: 'MIT',
    githubUrl: 'https://github.com/MinimDev',
    hasDocs: false,
    highlights: [
      'Dokploy Ready',
      'Chiseled .NET 10 Images',
      'Zero-Downtime Healthchecks',
    ],
    capabilities: [
      {
        index: '01',
        title: 'Production Container Defaults',
        summary: 'Non-root users, deterministic layer caching, and small Alpine/Chiseled footprints.',
        details:
          'Engineered to keep self-hosted VPS memory usage predictable under traffic spikes.',
      },
    ],
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'domain',
    ringOrder: 1,
    name: 'Domain Layer',
    projectPattern: 'src/{ProjectName}.Domain',
    summary:
      'The inner core containing enterprise business rules, aggregate roots, entities, value objects, domain events, and repository contracts. Depends on zero external frameworks.',
    dependencyRule: 'No inward or outward project dependencies. Pure C# and BCL primitives only.',
    allowedDependencies: ['None (zero project references)'],
    responsibilities: [
      'Aggregate roots, entities, and invariant enforcement',
      'Immutable value objects and strongly typed identifiers',
      'Domain events raised when meaningful business state transitions occur',
      'Domain exceptions and shared specification contracts',
    ],
    technologies: ['C# 14 / .NET 10', 'Zero NuGet framework lock-in', 'Domain Events'],
    codeSamples: [
      {
        id: 'entity',
        label: 'Aggregate Entity',
        fileName: 'src/MyProject.Domain/Entities/Order.cs',
        language: 'csharp',
        code: `namespace MyProject.Domain.Entities;

public sealed class Order : BaseAuditableEntity
{
    private readonly List<OrderItem> _items = [];

    public Guid CustomerId { get; private set; }
    public OrderStatus Status { get; private set; } = OrderStatus.Draft;
    public IReadOnlyCollection<OrderItem> Items => _items.AsReadOnly();

    private Order() { } // EF Core constructor

    public static Order Create(Guid customerId)
    {
        if (customerId == Guid.Empty)
            throw new DomainException("Customer identifier is required.");

        var order = new Order { CustomerId = customerId };
        order.AddDomainEvent(new OrderCreatedEvent(order.Id, customerId));
        return order;
    }

    public void AddItem(string sku, int quantity, decimal unitPrice)
    {
        if (quantity <= 0)
            throw new DomainException("Order quantity must be positive.");

        _items.Add(new OrderItem(sku, quantity, unitPrice));
    }
}`,
      },
      {
        id: 'event',
        label: 'Domain Event',
        fileName: 'src/MyProject.Domain/Events/OrderCreatedEvent.cs',
        language: 'csharp',
        code: `namespace MyProject.Domain.Events;

public sealed record OrderCreatedEvent(
    Guid OrderId,
    Guid CustomerId
) : IDomainEvent
{
    public DateTimeOffset OccurredOnUtc { get; } = DateTimeOffset.UtcNow;
}`,
      },
    ],
  },
  {
    id: 'application',
    ringOrder: 2,
    name: 'Application Layer',
    projectPattern: 'src/{ProjectName}.Application',
    summary:
      'Orchestrates application use cases through CQRS commands and queries dispatched via the compile-time source-generated mediator. Defines interfaces implemented by Infrastructure.',
    dependencyRule: 'References Domain only. Never references Entity Framework, SQL, or HTTP packages.',
    allowedDependencies: ['{ProjectName}.Domain'],
    responsibilities: [
      'CQRS Command and Query handlers organized by vertical feature slice',
      'Request validation via FluentValidation pipeline behaviors',
      'DTO projections and mapping boundaries',
      'Abstraction interfaces (IApplicationDbContext, IIdentityService, IClock)',
    ],
    technologies: ['Source-Generated Mediator', 'CQRS', 'FluentValidation', 'AutoMapper'],
    codeSamples: [
      {
        id: 'command',
        label: 'CQRS Command & Handler',
        fileName: 'src/MyProject.Application/Orders/Commands/CreateOrderCommand.cs',
        language: 'csharp',
        code: `namespace MyProject.Application.Orders.Commands;

public sealed record CreateOrderCommand(
    Guid CustomerId,
    IReadOnlyList<OrderItemDto> Items
) : IRequest<Result<Guid>>;

public sealed class CreateOrderCommandHandler(
    IApplicationDbContext dbContext
) : IRequestHandler<CreateOrderCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(
        CreateOrderCommand request,
        CancellationToken cancellationToken)
    {
        var order = Order.Create(request.CustomerId);

        foreach (var item in request.Items)
        {
            order.AddItem(item.Sku, item.Quantity, item.UnitPrice);
        }

        dbContext.Orders.Add(order);
        await dbContext.SaveChangesAsync(cancellationToken);

        return Result.Success(order.Id);
    }
}`,
      },
      {
        id: 'validator',
        label: 'FluentValidation Rule',
        fileName: 'src/MyProject.Application/Orders/Commands/CreateOrderCommandValidator.cs',
        language: 'csharp',
        code: `namespace MyProject.Application.Orders.Commands;

public sealed class CreateOrderCommandValidator
    : AbstractValidator<CreateOrderCommand>
{
    public CreateOrderCommandValidator()
    {
        RuleFor(x => x.CustomerId)
            .NotEmpty()
            .WithMessage("A valid customer ID is required.");

        RuleFor(x => x.Items)
            .NotEmpty()
            .WithMessage("An order must contain at least one item.");
    }
}`,
      },
    ],
  },
  {
    id: 'infrastructure',
    ringOrder: 3,
    name: 'Infrastructure Layer',
    projectPattern: 'src/{ProjectName}.Infrastructure',
    summary:
      'Implements external I/O and technical integrations: dual Entity Framework Core DbContexts (Application + Identity), JWT Refresh Token auth, Hangfire jobs, Polly HTTP resilience, and Serilog.',
    dependencyRule: 'References Application (and transitively Domain). Keeps database and external SDK details isolated.',
    allowedDependencies: ['{ProjectName}.Application', '{ProjectName}.Domain'],
    responsibilities: [
      'Dual EF Core DbContexts separating Application schemas from ASP.NET Core Identity',
      'JWT access token issuance and rotating Refresh Token persistence',
      'Polly HTTP resilience policies (retries, circuit breakers, timeouts)',
      'Hangfire background job scheduling and Serilog structured logging',
    ],
    technologies: [
      'Entity Framework Core',
      'ASP.NET Core Identity + JWT',
      'Hangfire',
      'Polly Http.Resilience',
      'Serilog & OpenTelemetry',
    ],
    codeSamples: [
      {
        id: 'di',
        label: 'Infrastructure DI Setup',
        fileName: 'src/MyProject.Infrastructure/DependencyInjection.cs',
        language: 'csharp',
        code: `namespace MyProject.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructureServices(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseSqlServer(
                configuration.GetConnectionString("DefaultConnection")));

        services.AddDbContext<IdentityDbContext>(options =>
            options.UseSqlServer(
                configuration.GetConnectionString("IdentityConnection")));

        services.AddScoped<IApplicationDbContext>(sp =>
            sp.GetRequiredService<ApplicationDbContext>());

        services.AddHttpClient("ExternalGateway")
            .AddStandardResilienceHandler();

        services.AddHangfire(config =>
            config.UseSqlServerStorage(
                configuration.GetConnectionString("DefaultConnection")));

        return services;
    }
}`,
      },
      {
        id: 'jwt',
        label: 'Refresh Token Rotation',
        fileName: 'src/MyProject.Infrastructure/Identity/TokenService.cs',
        language: 'csharp',
        code: `public async Task<AuthTokens> RotateRefreshTokenAsync(
    string currentToken,
    CancellationToken ct)
{
    var stored = await identityContext.RefreshTokens
        .SingleOrDefaultAsync(t => t.Token == currentToken, ct);

    if (stored is null || !stored.IsActive)
        throw new UnauthorizedAccessException("Refresh token expired or revoked.");

    stored.Revoke();
    var replacement = RefreshToken.Create(stored.UserId, lifetimeDays: 14);
    identityContext.RefreshTokens.Add(replacement);
    await identityContext.SaveChangesAsync(ct);

    return new AuthTokens(
        AccessToken: GenerateJwt(stored.UserId),
        RefreshToken: replacement.Token);
}`,
      },
    ],
  },
  {
    id: 'presentation',
    ringOrder: 4,
    name: 'Presentation Layer',
    projectPattern: 'src/{ProjectName}.Api / Web',
    summary:
      'Entry point for HTTP APIs and Blazor UI. Exposes thin endpoints that dispatch straight to the source-generated mediator, serves Scalar OpenAPI docs, health checks, response caching, and rate limiting.',
    dependencyRule: 'References Application and Infrastructure (for DI composition root only). Contains zero business rules.',
    allowedDependencies: ['{ProjectName}.Application', '{ProjectName}.Infrastructure'],
    responsibilities: [
      'Thin REST / Minimal API endpoints and optional Blazor + MudBlazor UI',
      'Scalar interactive OpenAPI documentation replacing legacy Swagger UI',
      'Global exception-to-ProblemDetails middleware and rate limiting policies',
      'Health check endpoints (/health) for Docker and Dokploy orchestration',
    ],
    technologies: [
      'ASP.NET Core .NET 10',
      'Scalar OpenAPI UI',
      'Rate Limiting & Response Caching',
      'Blazor & MudBlazor',
    ],
    codeSamples: [
      {
        id: 'program',
        label: 'Program.cs Composition',
        fileName: 'src/MyProject.Api/Program.cs',
        language: 'csharp',
        code: `var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddApplicationServices()
    .AddInfrastructureServices(builder.Configuration)
    .AddOpenApi()
    .AddHealthChecks();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference(options =>
    {
        options.Title = "MyProject API Reference";
        options.Theme = ScalarTheme.Default;
    });
}

app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapHealthChecks("/health");
app.MapOrderEndpoints();

app.Run();`,
      },
      {
        id: 'endpoint',
        label: 'Thin API Endpoint',
        fileName: 'src/MyProject.Api/Endpoints/OrderEndpoints.cs',
        language: 'csharp',
        code: `public static class OrderEndpoints
{
    public static IEndpointRouteBuilder MapOrderEndpoints(
        this IEndpointRouteBuilder routes)
    {
        var group = routes.MapGroup("/api/orders")
            .RequireAuthorization();

        group.MapPost("/", async (
            CreateOrderCommand command,
            IMediator mediator,
            CancellationToken ct) =>
        {
            var result = await mediator.Send(command, ct);
            return result.IsSuccess
                ? Results.Created($"/api/orders/{result.Value}", new { id = result.Value })
                : Results.ValidationProblem(result.Errors);
        });

        return routes;
    }
}`,
      },
    ],
  },
];

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    id: 'ca-1-0-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.0.0',
    date: '2026-03-14',
    title: '.NET 10 Production Baseline & Source-Generated Mediator',
    summary:
      'First stable NuGet package release establishing the .NET 10 Clean Architecture baseline, compile-time CQRS mediator, Scalar UI, and full observability stack.',
    changes: [
      {
        type: 'Added',
        text: 'Full .NET 10 target framework support across Domain, Application, Infrastructure, and Presentation projects.',
      },
      {
        type: 'Added',
        text: 'MIT-licensed compile-time Source-Generated Mediator replacing reflection-heavy runtime handler scanning.',
      },
      {
        type: 'Added',
        text: 'Dual Entity Framework Core contexts separating core Application entities from ASP.NET Core Identity and Refresh Tokens.',
      },
      {
        type: 'Added',
        text: 'Scalar interactive OpenAPI UI, Health Checks, OpenTelemetry tracing, and Serilog Console + File sinks.',
      },
      {
        type: 'Added',
        text: 'Hangfire background job server with SQL Server storage and Polly standard HTTP resilience policies.',
      },
    ],
  },
  {
    id: 'ca-0-9-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v0.9.0',
    date: '2026-01-28',
    title: 'Visual Studio 2022 & dotnet new CLI Packaging',
    summary:
      'Structured template metadata (.template.config) for seamless namespace renaming via CLI and IDE project wizards.',
    changes: [
      {
        type: 'Added',
        text: 'Published NuGet template package metadata supporting dotnet new cleanarch -n <ProjectName>.',
      },
      {
        type: 'Improved',
        text: 'Automatic solution, csproj, and namespace token replacement without manual find-and-replace steps.',
      },
      {
        type: 'Fixed',
        text: 'Resolved EF Core design-time factory path resolution when running migrations from solution root.',
      },
    ],
  },
  {
    id: 'mediator-0-4-0',
    productSlug: 'minimdev-mediator',
    productName: 'MinimDev.Mediator',
    version: 'v0.4.0-preview',
    date: '2026-04-02',
    title: 'Standalone Roslyn Source Generator Extraction',
    summary:
      'Initial preview extracting the template mediator into an independent NuGet library with compile-time diagnostics.',
    changes: [
      {
        type: 'Added',
        text: 'Incremental Roslyn IIncrementalGenerator emitting static handler dispatchers with zero reflection.',
      },
      {
        type: 'Improved',
        text: 'Pipeline behavior ordering attributes and cancellation token propagation checks.',
      },
      {
        type: 'Fixed',
        text: 'Eliminated duplicate service registration warnings when multiple assemblies share a request contract.',
      },
    ],
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'rm-1',
    quarter: 'Q2 2026',
    productName: 'Minimdev.CleanArchitecture.Template',
    productSlug: 'clean-architecture-template',
    status: 'Active',
    title: 'Multi-Database Provider Flags & Aspire Orchestration',
    description:
      'Add first-class CLI flags to select PostgreSQL or SQL Server at scaffold time, plus optional .NET Aspire local orchestration.',
    deliverables: [
      'CLI --database postgres|sqlserver switch in template.json',
      'Optional .NET Aspire AppHost & ServiceDefaults project',
      'Containerized integration test harness using Testcontainers',
    ],
  },
  {
    id: 'rm-2',
    quarter: 'Q3 2026',
    productName: 'MinimDev.Mediator',
    productSlug: 'minimdev-mediator',
    status: 'In Progress',
    title: 'v1.0 Standalone NuGet Release & Native AOT Benchmarks',
    description:
      'Ship the source-generated mediator as a standalone MIT NuGet package with published BenchmarkDotNet comparisons and Roslyn analyzers.',
    deliverables: [
      'Compile-time analyzer warnings for unhandled IRequest<T> types',
      'Streaming IStreamRequest<T> support via IAsyncEnumerable',
      'Published BenchmarkDotNet suite vs reflection mediators',
    ],
  },
  {
    id: 'rm-3',
    quarter: 'Q4 2026',
    productName: 'MinimDev.Result & Dokploy Kit',
    status: 'Planned',
    title: 'Result Primitives & Self-Hosted Dokploy Blueprints',
    description:
      'Expand the MinimDev ecosystem with typed Result/Error libraries and turnkey Docker/Dokploy deployment recipes for .NET and web workloads.',
    deliverables: [
      'MinimDev.Result NuGet library with automatic ProblemDetails endpoint filters',
      'Dokploy templates for .NET 10 API + PostgreSQL + Redis + OpenTelemetry',
      'Unified multi-product documentation versioning across all MinimDev repos',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
