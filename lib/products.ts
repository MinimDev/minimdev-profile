export type ProductCategory = 'Templates' | 'Tooling';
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
    tagline:
      'Production-ready .NET 10 Clean Architecture solution template with Source-Generated CQRS, PBAC security, MassTransit, Offline Scalar UI, and MudBlazor Server.',
    description:
      'Enterprise ASP.NET Core .NET 10 solution template structured across Core, Infrastructure (Persistence, Identity, Shared, Messaging), and Presentation (WebAPI + MudBlazor WebUI). Integrates the third-party MIT-licensed martinothamar/Mediator source generator with ValueTask handlers, granular Permission-Based Access Control (PBAC), automated JSON audit diffing, real-time notifications, MassTransit messaging, and 39 automated unit & SQLite in-memory integration tests.',
    category: 'Templates',
    ecosystem: '.NET 10 / C#',
    status: 'Stable',
    version: '1.9.0',
    license: 'MIT',
    githubRepo: 'MinimDev/dotnet-clean-architecture-template',
    githubUrl: 'https://github.com/MinimDev/dotnet-clean-architecture-template',
    nugetPackageId: 'Minimdev.CleanArchitecture.Template',
    nugetUrl: 'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template',
    installCommand: 'dotnet new install Minimdev.CleanArchitecture.Template',
    createCommand: 'dotnet new cleanarch -n MyCompany.OrderService -o MyCompany.OrderService',
    defaultDocSlug: 'getting-started',
    hasDocs: true,
    isFlagship: true,
    highlights: [
      '.NET 10 & VS 2022/2026',
      'Source-Gen Mediator (MIT)',
      'Granular PBAC Security',
      'Automated JSON Audit Diffing',
      'MudBlazor Server + Ctrl+K Palette',
      '100% Offline Scalar UI',
      '39 Unit & Integration Tests',
    ],
    capabilities: [
      {
        index: '01',
        title: 'Compile-Time Source-Generated CQRS & Pure Domain',
        summary:
          'Integrates third-party MIT-licensed martinothamar/Mediator with ValueTask<TResult> handlers and zero packages in Domain.',
        details:
          'Handler discovery and dispatch tables are generated at compile time with zero runtime reflection and Native AOT compatibility. Ships with four ordered pipeline behaviors: IdempotencyBehaviour, LoggingBehaviour, ValidationBehaviour (FluentValidation), and DomainEventPublishingBehaviour.',
        featured: true,
      },
      {
        index: '02',
        title: 'Enterprise PBAC Security & Refresh Token Rotation',
        summary:
          'Granular [HasPermission(...)] authorization with dynamic policy synthesis, IMemoryCache, and JWT claims enrichment.',
        details:
          'Replaces static role strings with dynamic PermissionPolicyProvider and PermissionAuthorizationHandler (including Admin superadmin bypass). Permissions are cached with automatic invalidation, enriched into JWT claims, and managed visually via the WebUI Role Permissions Matrix.',
      },
      {
        index: '03',
        title: 'Modular Infrastructure: EF Core 10, MassTransit & Hangfire',
        summary:
          'Four focused Infrastructure projects separating Persistence, Identity, Shared services, and switchable Messaging.',
        details:
          'Includes multi-DbContext EF Core 10 with AuditableEntityInterceptor and automated JSON OldValues/NewValues audit diffing, switchable MassTransit Event Bus (InMemory, RabbitMQ, ActiveMQ), Dynamic AppSettings, reactive in-app notifications, and Hangfire background jobs.',
      },
      {
        index: '04',
        title: 'WebAPI, MudBlazor Server UI & 39 Automated Tests',
        summary:
          '100% offline Scalar OpenAPI UI, modern MudBlazor enterprise shell with Ctrl+K Command Palette, and zero-DB integration tests.',
        details:
          'WebAPI bundles scalar.min.js locally for air-gapped networks alongside API versioning, rate limiting, and OpenTelemetry. WebUI includes 6 theme presets, breadcrumbs, and side-by-side audit diff modals. All 39 tests run out of the box using SQLite in-memory CustomWebApplicationFactory.',
        featured: true,
      },
    ],
  },
  {
    slug: 'clean-architecture-scaffolder',
    name: 'MinimDev Clean Architecture Scaffolder',
    shortName: 'ArchStudio Scaffolder',
    tagline:
      'Desktop GUI code generator (ArchStudio) built with .NET MAUI Blazor Hybrid for Clean Architecture & CQRS scaffolding.',
    description:
      'Official companion desktop scaffolder for Minimdev.CleanArchitecture.Template. Visually define Domain entities and generate Clean Architecture & CQRS boilerplate—Commands, Queries, FluentValidation validators, Repositories, EF Core configurations, smart REST controllers, and Roslyn-injected DbSets—in seconds using customizable Scriban templates.',
    category: 'Tooling',
    ecosystem: '.NET 10 / MAUI Blazor',
    status: 'Stable',
    version: '1.0.0',
    license: 'MIT',
    githubRepo: 'MinimDev/minimdev-clean-architecture-scaffolder',
    githubUrl: 'https://github.com/MinimDev/minimdev-clean-architecture-scaffolder',
    installCommand:
      'git clone https://github.com/MinimDev/minimdev-clean-architecture-scaffolder.git',
    createCommand: 'dotnet workload install maui && dotnet run',
    defaultDocSlug: 'getting-started',
    hasDocs: true,
    highlights: [
      '.NET MAUI Blazor Hybrid',
      'Visual Entity Builder',
      'Full CQRS & FluentValidation',
      'Roslyn DbContext Injection',
      'Customizable Scriban Templates',
      'Auditing-Aware DTOs',
    ],
    capabilities: [
      {
        index: '01',
        title: 'Visual Entity Builder & Smart Auditing Filter',
        summary:
          'Define entities and properties in a desktop UI while automatically keeping audit metadata out of public DTOs.',
        details:
          'Supports BaseAuditableEntity and ISoftDeletable conventions out of the box. Auditable properties such as IsDeleted and CreatedAt are automatically filtered from generated API DTOs and Update commands to keep OpenAPI contracts clean.',
        featured: true,
      },
      {
        index: '02',
        title: 'Complete CQRS & FluentValidation Generation',
        summary:
          'Generate Create, Update, Delete commands, GetById and paginated GetAll queries, and validators in one click.',
        details:
          'Scaffolds Domain entity classes, domain errors, Application repository interfaces, CQRS command/query handlers, and FluentValidation rules tailored to each entity with optional safe file-overwrite controls.',
      },
      {
        index: '03',
        title: 'Roslyn-Powered EF Core DbContext Integration',
        summary:
          'Safely injects DbSet<T> properties into ApplicationDbContext.cs via Microsoft.CodeAnalysis.CSharp syntax trees.',
        details:
          'Also generates IEntityTypeConfiguration mappings and concrete repository classes in Infrastructure.Persistence without fragile regex replacements or breaking existing DbContext code.',
      },
      {
        index: '04',
        title: 'Smart REST Controllers & Scriban Templates',
        summary:
          'Produces thin [ApiController] endpoints backed by editable .sbn Scriban templates.',
        details:
          'Binds Update commands cleanly to DTOs without leaking route IDs into JSON bodies. Customize any file in the Templates/ directory to match your team’s exact C# coding standards.',
        featured: true,
      },
    ],
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'domain',
    ringOrder: 1,
    name: 'Domain Layer',
    projectPattern: 'src/Core/{ProjectName}.Domain',
    summary:
      'The inner core containing pure enterprise entities, value objects, domain invariants, and framework-agnostic IDomainEvent contracts with zero external NuGet package dependencies.',
    dependencyRule:
      'Zero project references and zero third-party NuGet dependencies. Pure C# and BCL primitives only.',
    allowedDependencies: ['None (0 project references, 0 NuGet packages)'],
    responsibilities: [
      'Pure domain entities, BaseAuditableEntity, and business invariants',
      'Immutable value objects and strongly typed domain exceptions',
      'Framework-agnostic IDomainEvent contracts raised on state transitions',
      'Directly unit-tested by tests/{ProjectName}.Domain.UnitTests',
    ],
    technologies: ['C# / .NET 10', '0 External Packages', 'Framework-Agnostic Domain Events'],
    codeSamples: [
      {
        id: 'entity',
        label: 'Aggregate Entity',
        fileName: 'src/Core/YourProject.Domain/Entities/Product.cs',
        language: 'csharp',
        code: `namespace YourProject.Domain.Entities;

public sealed class Product : BaseAuditableEntity
{
    public string Name { get; private set; } = string.Empty;
    public string Sku { get; private set; } = string.Empty;
    public decimal Price { get; private set; }

    private Product() { } // EF Core constructor

    public static Product Create(string name, string sku, decimal price)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new DomainException("Product name is required.");

        if (price < 0)
            throw new DomainException("Product price cannot be negative.");

        var product = new Product
        {
            Name = name.Trim(),
            Sku = sku.Trim().ToUpperInvariant(),
            Price = price
        };

        product.AddDomainEvent(new ProductCreatedEvent(product.Id, product.Name));
        return product;
    }
}`,
      },
      {
        id: 'event',
        label: 'Domain Event',
        fileName: 'src/Core/YourProject.Domain/Events/ProductCreatedEvent.cs',
        language: 'csharp',
        code: `namespace YourProject.Domain.Events;

// Pure framework-agnostic contract — zero dependency on third-party packages
public sealed record ProductCreatedEvent(
    Guid ProductId,
    string Name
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
    projectPattern: 'src/Core/{ProjectName}.Application',
    summary:
      'Orchestrates CQRS commands and queries using the third-party MIT-licensed martinothamar/Mediator source generator with ValueTask<TResult> handlers, ordered pipeline behaviors, FluentValidation, and PBAC permission contracts.',
    dependencyRule:
      'References Domain only. Never references Entity Framework Core, SQL drivers, or ASP.NET Core HTTP internals.',
    allowedDependencies: ['src/Core/{ProjectName}.Domain'],
    responsibilities: [
      'Compile-time source-generated CQRS handlers returning ValueTask<TResult>',
      'Pipeline behaviors: IdempotencyBehaviour, LoggingBehaviour, ValidationBehaviour, DomainEventPublishingBehaviour',
      'Granular PBAC permission constants (Permissions.*) and declarative [HasPermission(...)] attributes',
      'FluentValidation rules, DTOs, and repository/service abstraction contracts',
    ],
    technologies: [
      'martinothamar/Mediator (MIT)',
      'ValueTask<TResult> CQRS',
      'FluentValidation',
      'PBAC Contracts',
    ],
    codeSamples: [
      {
        id: 'command',
        label: 'ValueTask CQRS Handler',
        fileName: 'src/Core/YourProject.Application/Features/Products/Commands/CreateProductCommand.cs',
        language: 'csharp',
        code: `using Mediator;

namespace YourProject.Application.Features.Products.Commands;

public sealed record CreateProductCommand(
    string Name,
    string Sku,
    decimal Price
) : IRequest<Result<Guid>>;

public sealed class CreateProductCommandHandler(
    IProductRepository repository,
    IUnitOfWork unitOfWork
) : IRequestHandler<CreateProductCommand, Result<Guid>>
{
    public async ValueTask<Result<Guid>> Handle(
        CreateProductCommand request,
        CancellationToken cancellationToken)
    {
        var product = Product.Create(request.Name, request.Sku, request.Price);

        await repository.AddAsync(product, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<Guid>.Success(product.Id);
    }
}`,
      },
      {
        id: 'validator',
        label: 'FluentValidation Rule',
        fileName: 'src/Core/YourProject.Application/Features/Products/Commands/CreateProductCommandValidator.cs',
        language: 'csharp',
        code: `using FluentValidation;

namespace YourProject.Application.Features.Products.Commands;

public sealed class CreateProductCommandValidator
    : AbstractValidator<CreateProductCommand>
{
    public CreateProductCommandValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(200);

        RuleFor(x => x.Sku)
            .NotEmpty()
            .MaximumLength(64);

        RuleFor(x => x.Price)
            .GreaterThanOrEqualTo(0);
    }
}`,
      },
    ],
  },
  {
    id: 'infrastructure',
    ringOrder: 3,
    name: 'Infrastructure Layer',
    projectPattern: 'src/Infrastructure/{ProjectName}.Infrastructure.*',
    summary:
      'Split into four dedicated projects: Persistence (EF Core 10, Multi-DbContext, AuditableEntityInterceptor with JSON diffing), Identity (ASP.NET Identity, PBAC, JWT + Refresh Token rotation), Shared (AppSettings, Notifications, Hangfire), and Messaging (MassTransit Event Bus).',
    dependencyRule:
      'Each Infrastructure project references Application and Domain. External SDKs, databases, and message brokers stay isolated from Core.',
    allowedDependencies: [
      'src/Core/{ProjectName}.Application',
      'src/Core/{ProjectName}.Domain',
    ],
    responsibilities: [
      'Infrastructure.Persistence: EF Core 10, Multi-DbContext, AuditableEntityInterceptor (OldValues/NewValues JSON diffing), Unit of Work',
      'Infrastructure.Identity: ASP.NET Core Identity, PBAC PermissionPolicyProvider & IPermissionService (IMemoryCache 15m TTL), JWT + Refresh Token rotation',
      'Infrastructure.Shared: Dynamic AppSettings, In-App Notifications, Hangfire background jobs',
      'Infrastructure.Messaging: Switchable MassTransit Event Bus (InMemory, RabbitMQ, or ActiveMQ)',
    ],
    technologies: [
      'EF Core 10 & Multi-DbContext',
      'ASP.NET Identity + PBAC + JWT',
      'MassTransit Event Bus',
      'Hangfire & Dynamic AppSettings',
    ],
    codeSamples: [
      {
        id: 'pbac',
        label: 'PBAC Authorization Handler',
        fileName: 'src/Infrastructure/YourProject.Infrastructure.Identity/Authorization/PermissionAuthorizationHandler.cs',
        language: 'csharp',
        code: `public sealed class PermissionAuthorizationHandler(
    IPermissionService permissionService
) : AuthorizationHandler<PermissionRequirement>
{
    protected override async Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        PermissionRequirement requirement)
    {
        // Admin role acts as built-in superadmin bypass
        if (context.User.IsInRole("Admin"))
        {
            context.Succeed(requirement);
            return;
        }

        // Fast-path: check permissions already enriched into JWT claims
        if (context.User.HasClaim("permission", requirement.Permission))
        {
            context.Succeed(requirement);
            return;
        }

        var userId = context.User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId is not null &&
            await permissionService.HasPermissionAsync(userId, requirement.Permission))
        {
            context.Succeed(requirement);
        }
    }
}`,
      },
      {
        id: 'messaging',
        label: 'MassTransit Consumer',
        fileName: 'src/Infrastructure/YourProject.Infrastructure.Messaging/Consumers/ProductCreatedConsumer.cs',
        language: 'csharp',
        code: `using MassTransit;

namespace YourProject.Infrastructure.Messaging.Consumers;

// Auto-discovered by MassTransit (InMemory / RabbitMQ / ActiveMQ)
public sealed class ProductCreatedConsumer
    : IConsumer<ProductCreatedEvent>
{
    public Task Consume(ConsumeContext<ProductCreatedEvent> context)
    {
        // React asynchronously after domain event publication
        return Task.CompletedTask;
    }
}`,
      },
    ],
  },
  {
    id: 'presentation',
    ringOrder: 4,
    name: 'Presentation Layer',
    projectPattern: 'src/Presentation/{ProjectName}.WebAPI & WebUI',
    summary:
      'Dual presentation hosts: WebAPI (versioned REST controllers, [HasPermission] guards, 100% offline Scalar OpenAPI UI, Rate Limiting, OpenTelemetry) and WebUI (Blazor Server + MudBlazor with Ctrl+K Command Palette, PBAC Matrix, Audit Diff Viewer, and 6 themes).',
    dependencyRule:
      'WebAPI composes Application and Infrastructure via DI; WebUI communicates strictly with WebAPI over typed HTTP REST clients with automatic silent token refresh.',
    allowedDependencies: [
      'src/Core/{ProjectName}.Application',
      'src/Infrastructure/{ProjectName}.Infrastructure.*',
    ],
    responsibilities: [
      'WebAPI: Versioned REST controllers (/api/v1/*) guarded by declarative [HasPermission(...)] attributes',
      'WebAPI: 100% offline Scalar UI (bundled scalar.min.js), Rate Limiting, Serilog, OpenTelemetry, and health checks',
      'WebUI: Blazor Server + MudBlazor with Spotlight Command Palette (Ctrl+K), Role Permissions Matrix, and Audit Logs JSON diff modal',
      'WebUI: Centralized NotificationStateService with reactive unread badge updates and silent 401 token refresh',
    ],
    technologies: [
      'ASP.NET Core .NET 10 WebAPI',
      'Offline Scalar OpenAPI UI',
      'Blazor Server + MudBlazor',
      'OpenTelemetry & Rate Limiting',
    ],
    codeSamples: [
      {
        id: 'controller',
        label: 'PBAC-Guarded Controller',
        fileName: 'src/Presentation/YourProject.WebAPI/Controllers/v1/ProductsController.cs',
        language: 'csharp',
        code: `[ApiController]
[Route("api/v1/[controller]")]
public sealed class ProductsController(IMediator mediator) : ControllerBase
{
    [HttpPost]
    [HasPermission(Permissions.Products.Create)]
    public async Task<IActionResult> Create(
        [FromBody] CreateProductCommand command,
        CancellationToken cancellationToken)
    {
        var result = await mediator.Send(command, cancellationToken);
        return result.IsSuccess ? Ok(result) : BadRequest(result);
    }
}`,
      },
      {
        id: 'program',
        label: 'WebAPI Composition Root',
        fileName: 'src/Presentation/YourProject.WebAPI/Program.cs',
        language: 'csharp',
        code: `var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddApplicationServices()
    .AddPersistenceInfrastructure(builder.Configuration)
    .AddIdentityInfrastructure(builder.Configuration)
    .AddSharedInfrastructure(builder.Configuration)
    .AddMessagingInfrastructure(builder.Configuration)
    .AddOpenApi();

var app = builder.Build();

app.MapOpenApi();
app.MapScalarApiReference(); // Offline bundled scalar.min.js

app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.Run();`,
      },
    ],
  },
];

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    id: 'ca-1-9-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.9.0',
    date: '2026-10-30',
    title: 'Source-Generated Mediator Migration (100% Free MIT) & Native AOT Readiness',
    summary:
      'Migrated CQRS dispatching to the third-party MIT-licensed martinothamar/Mediator source generator with ValueTask<TResult> handlers and a zero-dependency Domain layer.',
    changes: [
      {
        type: 'Added',
        text: 'Integrated compile-time martinothamar/Mediator (Mediator.Abstractions & Mediator.SourceGenerator) under the MIT license, eliminating reflection scanning and commercial licensing friction.',
      },
      {
        type: 'Improved',
        text: 'Converted CQRS handlers and pipeline behaviors to ValueTask<TResult> for low-allocation synchronous paths and .NET 10 Native AOT compatibility.',
      },
      {
        type: 'Improved',
        text: 'Configured [assembly: MediatorOptions(ServiceLifetime = ServiceLifetime.Scoped)] for safe EF Core DbContext lifetime alignment.',
      },
      {
        type: 'Improved',
        text: 'Purified Domain layer to zero external NuGet dependencies with a decoupled IDomainEvent interface while preserving Idempotency, Logging, Validation, and DomainEventPublishing behaviors.',
      },
    ],
  },
  {
    id: 'scaffolder-1-0-0',
    productSlug: 'clean-architecture-scaffolder',
    productName: 'MinimDev Clean Architecture Scaffolder',
    version: 'v1.0.0',
    date: '2026-10-27',
    title: 'ArchStudio MAUI Blazor Desktop Scaffolder & Roslyn DbContext Injection',
    summary:
      'Companion desktop GUI code generator for Minimdev.CleanArchitecture.Template supporting visual entity modeling, full CQRS & FluentValidation generation, and editable Scriban templates.',
    changes: [
      {
        type: 'Added',
        text: 'Visual Entity Builder built on .NET 10 and .NET MAUI Blazor Hybrid with automatic pluralization and auditing-aware DTO filtering.',
      },
      {
        type: 'Added',
        text: 'Full CQRS code generation for Create, Update, Delete (with soft-delete support), GetById, and paginated GetAll queries plus FluentValidation rules.',
      },
      {
        type: 'Added',
        text: 'Roslyn (Microsoft.CodeAnalysis.CSharp) syntax tree rewriting to auto-inject DbSet<T> properties into ApplicationDbContext.',
      },
      {
        type: 'Added',
        text: 'Customizable Scriban (.sbn) templates under Templates/ for Domain, Application, Infrastructure.Persistence, and WebAPI REST controllers.',
      },
    ],
  },
  {
    id: 'ca-1-8-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.8.0',
    date: '2026-10-23',
    title: 'Reactive Notification State, Command Palette (Ctrl+K) & Shared MudBlazor Library',
    summary:
      'Modernized the Blazor Server WebUI shell with centralized reactive notification state, global Spotlight Command Palette, 6 enterprise themes, and reusable CRUD components.',
    changes: [
      {
        type: 'Added',
        text: 'NotificationStateService scoped state management with instant badge updates and silent 401 Unauthorized token refresh in AuthorizedHttpClient.',
      },
      {
        type: 'Added',
        text: 'Spotlight-style Command Palette (Ctrl+K / Cmd+K), dynamic AppBreadcrumbs, ThemePickerMenu (6 enterprise themes), and dedicated AuthLayout.',
      },
      {
        type: 'Added',
        text: 'Shared WebUI component library: PageHeader, EmptyState, ConfirmDeleteDialog, TableSkeleton, and StatCard.',
      },
      {
        type: 'Improved',
        text: 'Upgraded Products, Users (PBAC matrix), AuditLogs (side-by-side JSON diff viewer), and AppSettings pages with responsive mobile touch targets.',
      },
    ],
  },
  {
    id: 'ca-1-7-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.7.0',
    date: '2026-10-20',
    title: 'Enterprise Permission-Based Access Control (PBAC) & Role Matrix UI',
    summary:
      'Replaced static string roles with granular permission-based authorization, dynamic policy synthesis, JWT permission claims enrichment, and an interactive WebUI permissions matrix.',
    changes: [
      {
        type: 'Added',
        text: 'Declarative [HasPermission(...)] attribute, PermissionPolicyProvider, and PermissionAuthorizationHandler with automatic Admin superadmin bypass.',
      },
      {
        type: 'Added',
        text: 'RolePermission entity mapping, IMemoryCache-backed IPermissionService with automatic invalidation, and JWT access token permission claims enrichment.',
      },
      {
        type: 'Added',
        text: 'PBAC management endpoints in UsersController and interactive Role Permissions Matrix in Users.razor with permission-filtered sidebar navigation.',
      },
      {
        type: 'Added',
        text: 'Automated PermissionsTests unit tests and UsersControllerTests integration tests validating 403 Forbidden enforcement and dynamic updates.',
      },
    ],
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'rm-1',
    quarter: 'Next in Template',
    productName: 'Minimdev.CleanArchitecture.Template',
    productSlug: 'clean-architecture-template',
    status: 'Active',
    title: 'Multi-Database Provider Options & Expanded Test Coverage',
    description:
      'Continue strengthening the .NET 10 Clean Architecture baseline with flexible database provider choices, container polish, and updated Visual Studio 2026 & CLI experience.',
    deliverables: [
      'Streamlined database provider switching alongside EF Core 10 Multi-DbContext',
      'Expanded automated integration test scenarios across PBAC, messaging, and audit trails',
      'Ongoing .NET 10 SDK & NuGet package maintenance releases',
    ],
  },
  {
    id: 'rm-2',
    quarter: 'Next in ArchStudio',
    productName: 'MinimDev Clean Architecture Scaffolder',
    productSlug: 'clean-architecture-scaffolder',
    status: 'In Progress',
    title: 'Template v1.9+ Alignment, Relationships & Scriban Presets',
    description:
      'Keep ArchStudio tightly aligned with Minimdev.CleanArchitecture.Template v1.9+ (ValueTask source-generated mediator & PBAC attributes) while expanding entity modeling.',
    deliverables: [
      'Default Scriban templates updated for ValueTask<TResult> Mediator & [HasPermission] guards',
      'Relational property modeling & dry-run diff preview before writing files',
      'Pre-packaged desktop release builds alongside source builds',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
