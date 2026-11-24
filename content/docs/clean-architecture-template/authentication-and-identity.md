---
title: Authentication & Dual DbContexts
description: Configure JWT bearer tokens, rotating refresh tokens, and isolated Application vs ASP.NET Core Identity Entity Framework contexts.
section: Guides
order: 4
updatedAt: "2026-03-14"
---

## Dual Entity Framework Core Contexts

`Minimdev.CleanArchitecture.Template` intentionally separates persistence into two distinct EF Core contexts:

1. **`ApplicationDbContext`**: Owns core business aggregates, audit fields, and domain tables.
2. **`IdentityDbContext`**: Owns ASP.NET Core Identity tables (`AspNetUsers`, `AspNetRoles`, claims) alongside persisted `RefreshTokens`.

Separating these contexts keeps domain migrations clean, prevents identity schema changes from colliding with business tables, and allows you to move Identity to an independent database or service as your platform scales.

## JWT Access Tokens & Refresh Token Rotation

Short-lived JWT access tokens (default 15 minutes) minimize exposure if a token is intercepted, while opaque refresh tokens stored in `IdentityDbContext` support seamless session renewal and immediate revocation.

### Authentication Lifecycle

1. Client posts credentials to `/api/auth/login`.
2. Server validates credentials via `UserManager<ApplicationUser>` and returns a signed JWT plus a newly issued refresh token.
3. When the JWT expires, the client calls `/api/auth/refresh`.
4. Server revokes the previous refresh token, persists a replacement token, and issues a fresh access token pair.

### Configuration Keys

Configure token signing parameters via environment variables or user secrets—never commit production signing keys to Git:

```json
{
  "Jwt": {
    "Issuer": "https://api.minimdev.com",
    "Audience": "minimdev-clients",
    "SigningKey": "SET_VIA_ENVIRONMENT_SECRET_MIN_32_CHARS",
    "AccessTokenExpirationMinutes": 15,
    "RefreshTokenExpirationDays": 14
  }
}
```
