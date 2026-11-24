---
title: PBAC Security & Identity
description: Configure Enterprise Permission-Based Access Control (PBAC), dynamic policy synthesis, JWT permission claims enrichment, Refresh Token rotation, and multi-DbContext separation.
section: Guides
order: 4
updatedAt: "2026-10-30"
---

## Enterprise PBAC (Permission-Based Access Control)

Instead of hardcoding brittle role strings such as `[Authorize(Roles = "Admin")]`, `Minimdev.CleanArchitecture.Template` implements granular **Permission-Based Access Control (PBAC)** introduced in **v1.7.0**.

### Declarative Endpoint Protection

Guard REST API controllers and actions with module-scoped permission constants defined in `Application.Common.Security.Permissions` (`Products`, `Users`, `AuditLogs`, `AppSettings`, `Notifications`):

```csharp
[HttpPost]
[HasPermission(Permissions.Products.Create)]
public async Task<IActionResult> Create([FromBody] CreateProductCommand command)
{
    var result = await _mediator.Send(command);
    return result.IsSuccess ? Ok(result) : BadRequest(result);
}
```

### How Dynamic Policy Evaluation Works

- **`PermissionPolicyProvider`**: Implements `IAuthorizationPolicyProvider` to synthesize authorization policies on demand—no manual policy registration boilerplate in `Program.cs`.
- **`PermissionAuthorizationHandler`**: Evaluates `PermissionRequirement` with automatic superadmin bypass for users in the `"Admin"` role.
- **`IPermissionService` + `IMemoryCache`**: Caches role-to-permission mappings (`RolePermission` entity with unique `(RoleName, Permission)` index) with a 15-minute TTL and automatic cache invalidation whenever permissions are updated.
- **JWT Claims Enrichment**: `TokenService` embeds active `"permission"` claims directly into JWT access tokens during login and refresh so incoming API requests avoid redundant database roundtrips.

### PBAC Management Endpoints & WebUI Matrix

Manage role permissions via API or visually inside the Blazor Server **WebUI** (`Users.razor`):

- `GET /api/v1/Users/permissions` — Returns all system permissions grouped by functional module.
- `GET /api/v1/Users/roles/{roleName}/permissions` — Returns active permissions assigned to a role.
- `PUT /api/v1/Users/roles/{roleName}/permissions` — Updates permissions for a role and invalidates cache.

In `WebUI`, the **Role Permissions Matrix** provides per-module accordions, toggle-all controls, unsaved-change indicators, and dynamic sidebar menu filtering via `TokenProvider.HasPermission(...)`.

## Multi-DbContext & Refresh Token Rotation

Persistence and Identity live in dedicated Infrastructure projects (`Infrastructure.Persistence` and `Infrastructure.Identity`) with isolated DbContexts:

1. **Short-lived JWT Access Tokens** paired with opaque rotating **Refresh Tokens**.
2. **Silent 401 Refresh in WebUI**: `AuthorizedHttpClient` automatically refreshes expired access tokens on `401 Unauthorized` responses to prevent abrupt UI lockouts.
3. **Secret Safety**: Provide JWT signing keys via environment variables or user secrets—never commit production keys to Git.
