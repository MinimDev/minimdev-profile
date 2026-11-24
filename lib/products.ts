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

export type ChangeType = 'Added' | 'Changed' | 'Fixed';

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
  sourceLabel?: string;
  githubUrl?: string;
  nugetUrl?: string;
  isPrerelease?: boolean;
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
      'Desktop GUI code generator (ArchStudio) built with .NET MAUI Blazor Hybrid for Clean Architecture v1.9+ CQRS, WebAPI, and MudBlazor WebUI scaffolding.',
    description:
      'Official companion desktop scaffolder for Minimdev.CleanArchitecture.Template. Visually define Domain entities and relationships to generate full-stack Clean Architecture boilerplate—ValueTask source-generated Mediator CQRS handlers, FluentValidation validators, Mapster configs, EF Core configurations, Roslyn-injected DbSets & Permissions, PBAC-guarded REST controllers, and MudBlazor WebUI pages—backed by customizable Scriban templates.',
    category: 'Tooling',
    ecosystem: '.NET 10 / MAUI Blazor',
    status: 'Stable',
    version: 'main',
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
      'Aligned with Template v1.9.0',
      'Full-Stack MudBlazor WebUI Gen',
      'ValueTask Mediator & PBAC',
      'Roslyn DbContext & Permissions Injection',
      'Customizable Scriban Templates',
    ],
    capabilities: [
      {
        index: '01',
        title: 'Visual Entity Builder, Relations & Smart Auditing Filter',
        summary:
          'Define entities, custom foreign keys, and properties in a desktop UI with dark mode, layer presets, and relation expansion drawer.',
        details:
          'Supports BaseAuditableEntity and ISoftDeletable conventions out of the box. Automatically filters auditable fields (IsDeleted, CreatedAt, ModifiedAt) from DTOs and Update commands, and prevents invalid relations on primitive types.',
        featured: true,
      },
      {
        index: '02',
        title: 'Template v1.9.0 CQRS & FluentValidation Generation',
        summary:
          'Generates compile-time Mediator ValueTask<Result<T>> handlers, validators (including DeleteCommandValidator), and SearchTerm pagination.',
        details:
          'Scaffolds Domain entities, errors, repository contracts, Create/Update/Delete commands, GetById and database-paginated GetAll queries, Mapster MappingConfig, and FluentValidation rules with safe overwrite controls.',
      },
      {
        index: '03',
        title: 'Roslyn Auto-Injection for DbContext, Permissions & WebUI',
        summary:
          'Uses Microsoft.CodeAnalysis.CSharp syntax trees to inject DbSet<T>, HasQueryFilter, Permissions.cs, Program.cs, and NavMenu.razor.',
        details:
          'Safely injects DbSet properties and soft-delete query filters into ApplicationDbContext, registers new entity permissions into Permissions.GetAll() and GetGrouped(), and wires WebUI navigation automatically.',
      },
      {
        index: '04',
        title: 'Full-Stack PBAC WebAPI & MudBlazor WebUI Scaffolding',
        summary:
          'Generates versioned, rate-limited [HasPermission] REST controllers and complete MudBlazor CRUD pages backed by Scriban (.sbn) templates.',
        details:
          'Outputs WebUI PageList, Create/Edit/Detail/ConfirmDelete dialogs, AuthorizedHttpClient services, and DTOs. Customize any .sbn template inside Templates/ to match your exact team conventions.',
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
    id: 'scaffolder-2026-11-24',
    productSlug: 'clean-architecture-scaffolder',
    productName: 'MinimDev Clean Architecture Scaffolder',
    version: 'commit faa5882',
    date: '2026-11-24',
    title: 'Align Scaffolder with CleanArchitecture Template v1.9.0 & Fix MAUI Build',
    summary:
      'Updated generated CQRS, WebAPI, and MudBlazor WebUI templates to match Minimdev.CleanArchitecture.Template v1.9.0 and resolved .NET 10 MAUI workload restore issues.',
    sourceLabel: 'GitHub Commits',
    githubUrl:
      'https://github.com/MinimDev/minimdev-clean-architecture-scaffolder/commit/faa5882',
    changes: [
      {
        type: 'Changed',
        text: 'Migrated generated CQRS handlers from MediatR to compile-time source-generated Mediator (ValueTask<Result<T>>) and updated void commands to return Result.',
      },
      {
        type: 'Added',
        text: 'Added DeleteCommandValidator template, SearchTerm + database-level pagination in GetAllQuery, and automatic Permissions.cs GetAll()/GetGrouped() injection.',
      },
      {
        type: 'Changed',
        text: 'Modernized WebAPI Controller template with IMediator, ApiVersion, RateLimiting, and polished WebUI EmptyState, ConfirmDeleteDialog, and DetailDialog templates.',
      },
      {
        type: 'Fixed',
        text: 'Fixed PropertyModel/EntityModel audit field detection (CreatedAt/ModifiedAt), added Directory.Build.targets to bypass missing maui-tizen validation, and set fallback MauiVersion to 10.0.20.',
      },
    ],
  },
  {
    id: 'ca-1-9-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.9.0',
    date: '2026-10-30',
    title: 'Source-Generated Mediator Migration (100% Free MIT) & Native AOT Readiness',
    summary:
      'Replaced commercial/dual-licensed MediatR with compile-time martinothamar/Mediator, ValueTask<TResult> handlers, and a zero-package Domain layer.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/releases/tag/v1.9.0',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.9.0',
    changes: [
      {
        type: 'Added',
        text: 'Source-Generated Mediator Migration (martinothamar/Mediator — Mediator.Abstractions & Mediator.SourceGenerator, 100% Free MIT License) eliminating runtime reflection.',
      },
      {
        type: 'Changed',
        text: 'Converted CQRS handlers and pipeline behaviors to ValueTask<TResult> with [assembly: MediatorOptions(ServiceLifetime = ServiceLifetime.Scoped)] and .NET 10 Native AOT compatibility.',
      },
      {
        type: 'Changed',
        text: 'Purified CleanArchitecture.Domain to zero external package dependencies with a decoupled IDomainEvent interface while retaining Idempotency, Logging, Validation, and DomainEventPublishing behaviors.',
      },
    ],
  },
  {
    id: 'scaffolder-2026-10-27',
    productSlug: 'clean-architecture-scaffolder',
    productName: 'MinimDev Clean Architecture Scaffolder',
    version: 'commit 17a7e77',
    date: '2026-10-27',
    title: 'Studio Layout Overhaul, Relation Drawer, Dark Mode & WebUI Template Fixes',
    summary:
      'Expanded the ArchStudio desktop interface with relation drawer, layer presets, search, and dark mode alongside WebUI client and parser fixes.',
    sourceLabel: 'GitHub Commits',
    githubUrl:
      'https://github.com/MinimDev/minimdev-clean-architecture-scaffolder/commit/17a7e77',
    changes: [
      {
        type: 'Added',
        text: 'Optimized studio layout with relation expansion drawer, layer presets, accordions, search, and dark mode.',
      },
      {
        type: 'Fixed',
        text: 'Aligned WebUI client with AuthorizedHttpClient.SendAsync and fixed Guid null-check in DetailDialog.',
      },
      {
        type: 'Fixed',
        text: 'Prevented EntityParserService from mutating SupportedTypes and ensured semicolon formatting in CreateCommandValidator.',
      },
    ],
  },
  {
    id: 'scaffolder-2026-10-26',
    productSlug: 'clean-architecture-scaffolder',
    productName: 'MinimDev Clean Architecture Scaffolder',
    version: 'commit af30afb',
    date: '2026-10-26',
    title: 'Full-Stack MudBlazor WebUI Scaffolding, PBAC & Roslyn Auto-Injections',
    summary:
      'Added full-stack MudBlazor WebUI templates, Mapster MappingConfig, PBAC controller attributes, and Roslyn auto-injection across Permissions, Program.cs, and NavMenu.',
    sourceLabel: 'GitHub Commits',
    githubUrl:
      'https://github.com/MinimDev/minimdev-clean-architecture-scaffolder/commit/af30afb',
    changes: [
      {
        type: 'Added',
        text: 'Added MudBlazor WebUI CRUD templates (PageList, Dialogs, ClientService, DTOs), Mapster MappingConfig, and PBAC HasPermission controller support.',
      },
      {
        type: 'Added',
        text: 'Implemented Roslyn auto-injections for Permissions.cs, WebUI Program.cs, and NavMenu.razor plus smart relationship guard for primitive types.',
      },
      {
        type: 'Changed',
        text: 'Updated Scriban to 7.5.3 resolving security vulnerability advisory.',
      },
    ],
  },
  {
    id: 'ca-1-8-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.8.0',
    date: '2026-10-23',
    title: 'Centralized Reactive Notifications, Command Palette (Ctrl+K) & Shared WebUI Library',
    summary:
      'Modernized the MudBlazor Server WebUI with NotificationStateService, silent 401 token refresh, Spotlight Command Palette, 6 themes, and reusable CRUD components.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/releases/tag/v1.8.0',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.8.0',
    changes: [
      {
        type: 'Added',
        text: 'NotificationStateService scoped state management with instant badge updates and silent 401 token refresh fallback in AuthorizedHttpClient.',
      },
      {
        type: 'Added',
        text: 'Spotlight Command Palette (Ctrl+K / Cmd+K), dynamic AppBreadcrumbs, ThemePickerMenu (6 enterprise themes), and dedicated AuthLayout.',
      },
      {
        type: 'Added',
        text: 'Shared reusable component library (PageHeader, EmptyState, ConfirmDeleteDialog, TableSkeleton, StatCard) and modernized Products, Users, AuditLogs, and AppSettings pages.',
      },
    ],
  },
  {
    id: 'ca-1-7-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.7.0',
    date: '2026-10-20',
    title: 'Enterprise Permission-Based Access Control (PBAC) & WebUI Overhaul',
    summary:
      'Introduced granular [HasPermission(...)] authorization with dynamic policy synthesis, JWT permission claims enrichment, Role Permissions Matrix UI, and full test coverage.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/releases/tag/v1.7.0',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.7.0',
    changes: [
      {
        type: 'Added',
        text: 'Declarative [HasPermission(...)] attribute, PermissionPolicyProvider, PermissionAuthorizationHandler with Admin superadmin bypass, and RolePermission persistence.',
      },
      {
        type: 'Added',
        text: 'IMemoryCache-backed IPermissionService with automatic cache invalidation, JWT permission claims enrichment, and PBAC endpoints in UsersController.',
      },
      {
        type: 'Added',
        text: 'Interactive Role Permissions Matrix in Users.razor, permission-filtered NavMenu.razor, plus PermissionsTests and UsersControllerTests.',
      },
    ],
  },
  {
    id: 'ca-1-6-1',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.6.1',
    date: '2026-08-28',
    title: 'Hangfire Clean Architecture Refactoring',
    summary:
      'Refactored Hangfire background job examples to separate Application contracts (IExampleJob) from Shared Infrastructure implementations (ExampleJob).',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/blob/main/CHANGELOG.md',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.6.1',
    changes: [
      {
        type: 'Changed',
        text: 'Extracted job definitions to IExampleJob in Application and placed concrete job logic inside ExampleJob in Shared Infrastructure.',
      },
    ],
  },
  {
    id: 'ca-1-6-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.6.0',
    date: '2026-08-13',
    title: 'MassTransit Message Bus Integration',
    summary:
      'Added CleanArchitecture.Infrastructure.Messaging with switchable InMemory, RabbitMQ, and ActiveMQ transports and auto-discovered consumers.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/blob/main/CHANGELOG.md',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.6.0',
    changes: [
      {
        type: 'Added',
        text: 'MassTransit v8 event bus in Infrastructure.Messaging with single-config transport switching (InMemory, RabbitMQ, ActiveMQ), enable/disable toggle, and IEventBus abstraction.',
      },
      {
        type: 'Changed',
        text: 'Updated CreateProductCommandHandler, docker-compose.yml, Dockerfile, and appsettings.json for messaging support.',
      },
    ],
  },
  {
    id: 'scaffolder-2026-06-03',
    productSlug: 'clean-architecture-scaffolder',
    productName: 'MinimDev Clean Architecture Scaffolder',
    version: 'commit e32c390',
    date: '2026-06-03',
    title: 'Custom Foreign Keys, UI Theme Refresh & File Overwrite Option',
    summary:
      'Added custom foreign/principal key EF mappings, file overwrite controls, UI theme update, and CQRS template fixes.',
    sourceLabel: 'GitHub Commits',
    githubUrl:
      'https://github.com/MinimDev/minimdev-clean-architecture-scaffolder/commit/e32c390',
    changes: [
      {
        type: 'Added',
        text: 'Added support for custom foreign keys and principal keys in EF Core mappings, updated UI theme, and added overwrite existing files option.',
      },
      {
        type: 'Fixed',
        text: 'Resolved code generation bugs in CQRS handlers and entity templates.',
      },
    ],
  },
  {
    id: 'scaffolder-2026-05-28',
    productSlug: 'clean-architecture-scaffolder',
    productName: 'MinimDev Clean Architecture Scaffolder',
    version: 'commit da8a857',
    date: '2026-05-28',
    title: 'Initial MAUI Blazor Hybrid Scaffolder, Roslyn & Scriban Engine',
    summary:
      'Initial open-source commit of ArchStudio with Roslyn DbSet & HasQueryFilter auto-injection, Clean Architecture CQRS templates, and User Guide.',
    sourceLabel: 'GitHub Commits',
    githubUrl:
      'https://github.com/MinimDev/minimdev-clean-architecture-scaffolder/commit/da8a857',
    changes: [
      {
        type: 'Added',
        text: 'Core .NET MAUI Blazor Hybrid desktop app setup, Roslyn + Scriban code generation services, Clean Architecture CQRS templates, README, and User Guide.',
      },
      {
        type: 'Fixed',
        text: 'Aligned injected DbSet properties and positioned HasQueryFilter cleanly before base.OnModelCreating for soft-deletable entities.',
      },
    ],
  },
  {
    id: 'ca-1-5-3',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.5.3',
    date: '2026-05-26',
    title: 'General Template Maintenance & Bug Fixes',
    summary: 'Minor updates, bug fixes, and general template refinements.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/compare/v1.5.2...v1.5.3',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.5.3',
    changes: [
      {
        type: 'Changed',
        text: 'Minor updates, bug fixes, and general template improvements.',
      },
    ],
  },
  {
    id: 'ca-1-5-2',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.5.2',
    date: '2026-04-29',
    title: 'Offline Local Scalar UI & Swashbuckle v10 Support',
    summary:
      'Hosted scalar.js locally for offline compatibility, updated Swashbuckle v10 security scheme syntax, and stabilized Hangfire in Testing environment.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/compare/v1.5.1...v1.5.2',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.5.2',
    changes: [
      {
        type: 'Changed',
        text: 'Hosted scalar.js locally instead of relying on external CDNs, updated Swashbuckle v10 OpenApiSecuritySchemeReference syntax, and fixed Hangfire test environment startup.',
      },
    ],
  },
  {
    id: 'ca-1-5-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.5.0',
    date: '2026-04-16',
    title: 'Refresh Token Rotation & SQLite In-Memory Integration Tests',
    summary:
      'Added rotating Refresh Token endpoints (/refresh, /revoke), silent WebUI 401 refresh, and CustomWebApplicationFactory SQLite integration tests.',
    sourceLabel: 'GitHub',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/compare/v1.4.0...v1.5.0',
    changes: [
      {
        type: 'Added',
        text: 'Refresh Token rotation system (POST /api/v1/Auth/refresh and /revoke) persisted in IdentityDB plus CustomWebApplicationFactory SQLite in-memory integration test suite.',
      },
      {
        type: 'Changed',
        text: 'Refactored TokenService and AuthorizationMessageHandler in WebUI for automatic silent refresh on 401 responses.',
      },
    ],
  },
  {
    id: 'ca-1-4-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.4.0',
    date: '2026-04-06',
    title: 'Mapster Auto-Scan Integration & WebUI Overhaul',
    summary:
      'Integrated Mapster IRegister auto-scan mapping, ProjectToType query projections, and a modernized MudBlazor User Management UI.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/compare/v1.3.1...v1.4.0',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.4.0',
    changes: [
      {
        type: 'Added',
        text: 'Mapster IRegister auto-scan configuration, ProductMappingConfig, and refreshed WebUI dashboard.',
      },
      {
        type: 'Fixed',
        text: 'Migrated page-level @attribute [Authorize] to <AuthorizeView> and fixed Users.razor child context ambiguity.',
      },
    ],
  },
  {
    id: 'ca-1-2-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.2.0',
    date: '2026-02-20',
    title: 'Visual Studio Full Support & Automated NuGet Publishing CI',
    summary:
      'Added .template.config/ide.host.json for Visual Studio New Project dialog, GitHub Actions CI & NuGet publish workflows, MIT LICENSE, and CHANGELOG.md.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/compare/v1.1.5...v1.2.0',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.2.0',
    changes: [
      {
        type: 'Added',
        text: 'Visual Studio ide.host.json support, GitHub Actions CI & automated NuGet publish workflow, MIT LICENSE, and CHANGELOG.md.',
      },
    ],
  },
  {
    id: 'ca-1-0-0',
    productSlug: 'clean-architecture-template',
    productName: 'Minimdev.CleanArchitecture.Template',
    version: 'v1.0.0',
    date: '2026-01-20',
    title: 'Initial Open-Source Release',
    summary:
      'Initial NuGet and GitHub release establishing the Clean Architecture layered template, CQRS, EF Core, Identity + JWT, FluentValidation, Scalar UI, Docker, and xUnit tests.',
    sourceLabel: 'GitHub & NuGet',
    githubUrl:
      'https://github.com/MinimDev/dotnet-clean-architecture-template/releases/tag/v1.0.0',
    nugetUrl:
      'https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template/1.0.0',
    changes: [
      {
        type: 'Added',
        text: 'Clean Architecture solution structure (Domain, Application, Infrastructure, Presentation), EF Core SQL Server, ASP.NET Core Identity + JWT, FluentValidation, Scalar UI, Health Checks, Soft Delete, Audit Trail, Docker, and xUnit tests.',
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
      'Continue strengthening the .NET 10 Clean Architecture baseline with flexible database provider choices, container polish, and updated Visual Studio 2022/2026 & CLI experience.',
    deliverables: [
      'Streamlined database provider switching alongside EF Core 10 Multi-DbContext',
      'Expanded automated integration test scenarios across PBAC, MassTransit, and audit trails',
      'Ongoing .NET 10 SDK & NuGet package maintenance releases',
    ],
  },
  {
    id: 'rm-2',
    quarter: 'Next in ArchStudio',
    productName: 'MinimDev Clean Architecture Scaffolder',
    productSlug: 'clean-architecture-scaffolder',
    status: 'In Progress',
    title: 'Tagged Releases, Diff Preview & Multi-Entity Batch Scaffolding',
    description:
      'Build on the v1.9.0 template alignment and full-stack MudBlazor WebUI generation with tagged desktop installers and dry-run file previews.',
    deliverables: [
      'Versioned GitHub Releases with pre-packaged desktop binaries alongside source builds',
      'Dry-run diff preview before writing or overwriting generated C# and Razor files',
      'Dedicated CHANGELOG.md tracking versioned ArchStudio releases',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
