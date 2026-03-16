# Snapshot da Arquitetura

- **Root:** `C:\dev\cardapio-online\cardapio-api`
- **Gerado em:** 2026-03-03T17:36:13.613Z
- **Formato:** `md`
- **Profundidade máxima:** `12`
- **Incluir arquivos:** `true`

## Árvore de pastas

```txt
cardapio-api/
├── src/
│   ├── application/
│   │   ├── dto/
│   │   │   ├── auth.dto.ts
│   │   │   ├── category.dto.ts
│   │   │   ├── company.dto.ts
│   │   │   ├── product.dto.ts
│   │   │   ├── system-tenant.dto.ts
│   │   │   ├── system-user.dto.ts
│   │   │   └── tenant.dto.ts
│   │   ├── factories/
│   │   │   └── tenant-db.ts
│   │   └── middlewares/
│   │       ├── auth.middleware.ts
│   │       ├── logger.middleware.ts
│   │       ├── request-context.middleware.ts
│   │       ├── system-auth.middleware.spec.ts
│   │       ├── system-auth.middleware.ts
│   │       └── tenant.middleware.ts
│   ├── core/
│   │   ├── entities/
│   │   │   └── tenant.ts
│   │   ├── events/
│   │   │   ├── event-bus.ts
│   │   │   └── tenant-provisioned.event.ts
│   │   ├── repositories/
│   │   │   ├── categories/
│   │   │   │   └── categories.types.ts
│   │   │   ├── products/
│   │   │   │   └── products.types.ts
│   │   │   ├── system-users/
│   │   │   │   └── system-users.repository.interface.ts
│   │   │   ├── tenants/
│   │   │   │   ├── tenant.repository.interface.ts
│   │   │   │   └── tenant.types.ts
│   │   │   ├── users/
│   │   │   │   ├── password-resets.repository.ts
│   │   │   │   ├── users.command-repository.ts
│   │   │   │   └── users.repository.ts
│   │   │   ├── image-storage.ts
│   │   │   ├── index.ts
│   │   │   └── password-hasher.ts
│   │   ├── use-cases/
│   │   │   ├── commands/
│   │   │   │   ├── login/
│   │   │   │   │   └── login.command.type.ts
│   │   │   │   └── index.ts
│   │   │   ├── orders/
│   │   │   │   ├── commands/
│   │   │   │   └── queries/
│   │   │   ├── products/
│   │   │   │   ├── commands/
│   │   │   │   │   └── create-product.command.ts
│   │   │   │   └── queries/
│   │   │   ├── system-user/
│   │   │   │   ├── commands/
│   │   │   │   │   ├── create-system-user.command.type.ts
│   │   │   │   │   ├── system-login.command.ts
│   │   │   │   │   ├── system-login.command.type.ts
│   │   │   │   │   └── update-system-user.command.type.ts
│   │   │   │   └── queries/
│   │   │   │       ├── get-system-user-by-id.query.type.ts
│   │   │   │       └── list-system-users.query.type.ts
│   │   │   └── tenants/
│   │   │       ├── commands/
│   │   │       │   ├── activate-tenant.command.ts
│   │   │       │   ├── bootstrap-tenant-admin.command.ts
│   │   │       │   ├── create-tenant.command.ts
│   │   │       │   ├── index.ts
│   │   │       │   ├── set-tenant-status.command.ts
│   │   │       │   └── update-tenant.command.ts
│   │   │       ├── queries/
│   │   │       │   └── get-tenant-by-slug.query.ts
│   │   │       └── users/
│   │   │           ├── login.command.ts
│   │   │           ├── request-password-reset.command.ts
│   │   │           └── reset-password.command.ts
│   │   └── value-objects/
│   │       ├── tenant-schema-name.ts
│   │       └── tenant-slug.ts
│   ├── infrastructure/
│   │   ├── config/
│   │   │   ├── drizzle-env.ts
│   │   │   ├── env.auth.guards.ts
│   │   │   ├── env.guards.ts
│   │   │   └── env.ts
│   │   ├── db/
│   │   │   ├── drizzle/
│   │   │   │   ├── migrations/
│   │   │   │   │   ├── meta/
│   │   │   │   │   ├── public/
│   │   │   │   │   │   ├── meta/
│   │   │   │   │   │   │   ├── _journal.json
│   │   │   │   │   │   │   ├── 0000_snapshot.json
│   │   │   │   │   │   │   ├── 0001_snapshot.json
│   │   │   │   │   │   │   └── 0002_snapshot.json
│   │   │   │   │   │   ├── 0000_watery_silver_surfer.sql
│   │   │   │   │   │   ├── 0001_volatile_toad.sql
│   │   │   │   │   │   └── 0002_sudden_scream.sql
│   │   │   │   │   └── tenant/
│   │   │   │   │       ├── meta/
│   │   │   │   │       │   ├── _journal.json
│   │   │   │   │       │   ├── 0000_snapshot.json
│   │   │   │   │       │   └── 0001_snapshot.json
│   │   │   │   │       ├── 0000_premium_martin_li.sql
│   │   │   │   │       └── 0001_complex_spencer_smythe.sql
│   │   │   │   ├── schemas/
│   │   │   │   │   ├── public/
│   │   │   │   │   │   ├── users/
│   │   │   │   │   │   │   ├── password_resets.ts
│   │   │   │   │   │   │   ├── system_users.ts
│   │   │   │   │   │   │   └── users.ts
│   │   │   │   │   │   └── tenants.ts
│   │   │   │   │   └── tenant-template/
│   │   │   │   │       ├── categories.ts
│   │   │   │   │       ├── companies.ts
│   │   │   │   │       ├── company-logos.ts
│   │   │   │   │       ├── product-images.ts
│   │   │   │   │       └── products.ts
│   │   │   │   ├── tenant-migrator.ts
│   │   │   │   └── tenant-provisioned.handler.ts
│   │   │   ├── kysely/
│   │   │   │   ├── client/
│   │   │   │   │   ├── db.ts
│   │   │   │   │   ├── factory.ts
│   │   │   │   │   ├── kysely.types.ts
│   │   │   │   │   ├── pool.ts
│   │   │   │   │   ├── schema-manager.ts
│   │   │   │   │   ├── search-path.ts
│   │   │   │   │   └── tenant-db.ts
│   │   │   │   └── repositories/
│   │   │   │       ├── commands/
│   │   │   │       │   ├── category/
│   │   │   │       │   │   └── categories.commands.repository.ts
│   │   │   │       │   ├── companies/
│   │   │   │       │   │   ├── companies.commands.repository.ts
│   │   │   │       │   │   └── company-logos.commands.repository.ts
│   │   │   │       │   ├── product/
│   │   │   │       │   │   └── product-images.commands.repository.ts
│   │   │   │       │   ├── users/
│   │   │   │       │   │   ├── password-resets.repository.impl.ts
│   │   │   │       │   │   └── users.commands.repository.impl.ts
│   │   │   │       │   └── tenant.repository.pg.ts
│   │   │   │       └── queries/
│   │   │   │           ├── category/
│   │   │   │           │   ├── interfaces/
│   │   │   │           │   │   └── categories.queries.repository.interface.ts
│   │   │   │           │   └── categories.queries.repository.ts
│   │   │   │           ├── companies/
│   │   │   │           │   └── companies.queries.repository.ts
│   │   │   │           ├── products/
│   │   │   │           │   ├── interfaces/
│   │   │   │           │   │   └── products.commands.repository.interface.ts
│   │   │   │           │   ├── products.commands.repository.ts
│   │   │   │           │   └── products.queries.repository.ts
│   │   │   │           ├── system-users/
│   │   │   │           │   └── system-users.repository.pg.ts
│   │   │   │           └── users.repository.impl.ts
│   │   │   └── redis/
│   │   ├── http/
│   │   │   ├── controllers/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── bootstrap-admin.controller.ts
│   │   │   │   │   ├── forgot-password.controller.ts
│   │   │   │   │   ├── login.controller.spec.ts
│   │   │   │   │   ├── login.controller.ts
│   │   │   │   │   └── reset-password.controller.ts
│   │   │   │   ├── categories/
│   │   │   │   │   ├── create-category.controller.ts
│   │   │   │   │   ├── delete-category.controller.ts
│   │   │   │   │   ├── get-category-by-id.controller.ts
│   │   │   │   │   ├── list-categories.controller.ts
│   │   │   │   │   ├── search-categories.controller.ts
│   │   │   │   │   └── update-category.controller.ts
│   │   │   │   ├── companies/
│   │   │   │   │   ├── company.schemas.ts
│   │   │   │   │   ├── create-company.controller.ts
│   │   │   │   │   ├── get-company.controller.ts
│   │   │   │   │   ├── get-current-company.controller.ts
│   │   │   │   │   ├── list-public-companies.controller.ts
│   │   │   │   │   ├── update-company.controller.ts
│   │   │   │   │   └── upload-company-logo.controller.ts
│   │   │   │   ├── dev/
│   │   │   │   │   ├── r2-ping.controller.ts
│   │   │   │   │   └── tenant-migrations.controller.ts
│   │   │   │   ├── products/
│   │   │   │   │   ├── create-product.controller.ts
│   │   │   │   │   ├── get-product-by-id.controller.ts
│   │   │   │   │   ├── list-products.controller.ts
│   │   │   │   │   ├── set-product-active.controller.ts
│   │   │   │   │   ├── soft-delete-product.controller.ts
│   │   │   │   │   ├── update-product.controller.ts
│   │   │   │   │   └── upload-product-image.controller.ts
│   │   │   │   ├── system/
│   │   │   │   │   ├── create-system-user.controller.spec.ts
│   │   │   │   │   ├── create-system-user.controller.ts
│   │   │   │   │   ├── get-system-user.controller.spec.ts
│   │   │   │   │   ├── get-system-user.controller.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── list-system-users.controller.spec.ts
│   │   │   │   │   ├── list-system-users.controller.ts
│   │   │   │   │   ├── login-system.controller.spec.ts
│   │   │   │   │   ├── login-system.controller.ts
│   │   │   │   │   ├── system-user-body.ts
│   │   │   │   │   ├── update-system-user.controller.spec.ts
│   │   │   │   │   └── update-system-user.controller.ts
│   │   │   │   ├── tenant/
│   │   │   │   │   ├── activate-tenant.controller.spec.ts
│   │   │   │   │   ├── activate-tenant.controller.ts
│   │   │   │   │   ├── create-tenant.controller.ts
│   │   │   │   │   ├── debug-tenant.controller.ts
│   │   │   │   │   ├── get-tenant.controller.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── set-tenant-status.controller.ts
│   │   │   │   │   ├── update-tenant.controller.spec.ts
│   │   │   │   │   └── update-tenant.controller.ts
│   │   │   │   └── webhooks/
│   │   │   │       └── stripe-webhook.controller.ts
│   │   │   ├── middlewares/
│   │   │   │   └── rate-limit.middleware.ts
│   │   │   ├── openapi/
│   │   │   │   ├── components/
│   │   │   │   │   ├── schemas/
│   │   │   │   │   │   ├── auth.schemas.ts
│   │   │   │   │   │   ├── category.schemas.ts
│   │   │   │   │   │   ├── company.schemas.ts
│   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   ├── product.schemas.ts
│   │   │   │   │   │   ├── system.schemas.ts
│   │   │   │   │   │   └── tenant.schemas.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   └── security.ts
│   │   │   │   ├── paths/
│   │   │   │   │   ├── auth.paths.ts
│   │   │   │   │   ├── categories.paths.ts
│   │   │   │   │   ├── companies.paths.ts
│   │   │   │   │   ├── dev.paths.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── products.paths.ts
│   │   │   │   │   ├── system.users.paths.ts
│   │   │   │   │   ├── tenants.public.paths.ts
│   │   │   │   │   └── tenants.system.paths.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── spec.ts
│   │   │   │   └── tags.ts
│   │   │   ├── plugins/
│   │   │   │   ├── dev/
│   │   │   │   │   ├── dev.routes.ts
│   │   │   │   │   └── swagger.routes.ts
│   │   │   │   ├── tenant/
│   │   │   │   │   ├── company.public.routes.ts
│   │   │   │   │   └── products.public.routes.ts
│   │   │   │   ├── auth.routes.ts
│   │   │   │   ├── company.routes.ts
│   │   │   │   ├── products.routes.ts
│   │   │   │   ├── public.routes.spec.ts
│   │   │   │   ├── public.routes.ts
│   │   │   │   ├── system.routes.ts
│   │   │   │   ├── tenant.routes.ts
│   │   │   │   └── webhooks.routes.ts
│   │   │   ├── test-utils/
│   │   │   │   └── test-app.ts
│   │   │   ├── di.ts
│   │   │   ├── error-boundary.ts
│   │   │   ├── server.ts
│   │   │   └── types.ts
│   │   ├── logger/
│   │   │   └── pino.ts
│   │   ├── messaging/
│   │   │   ├── event-bus.ts
│   │   │   └── smtp-mailer.ts
│   │   ├── services/
│   │   │   └── auth/
│   │   │       ├── jwt.ts
│   │   │       ├── password-hasher.impl.ts
│   │   │       ├── password.ts
│   │   │       └── system-jwt.ts
│   │   └── storage/
│   │       └── r2.storage.ts
│   ├── scripts/
│   │   ├── generate-system-token.ts
│   │   ├── migrate-tenant-schema.ts
│   │   ├── seed-system-admin.ts
│   │   └── seed-tenant.ts
│   ├── shared/
│   │   ├── constants/
│   │   ├── crypto/
│   │   │   └── reset-token.ts
│   │   ├── errors/
│   │   │   ├── app-error.ts
│   │   │   ├── company.errors.ts
│   │   │   └── pg.ts
│   │   ├── keys/
│   │   │   └── r2-keys.ts
│   │   ├── types/
│   │   │   ├── pagination.ts
│   │   │   └── response.ts
│   │   ├── utils/
│   │   │   ├── parsePgUrl.ts
│   │   │   └── readJson.ts
│   │   └── validators/
│   │       └── image.ts
│   └── main.ts
├── tools/
│   ├── drizzle-tenant-template.mjs
│   └── snapshot-arch.mjs
├── ARCHITECTURE_SNAPSHOT.md
├── commands.txt
├── drizzle.config.ts
├── drizzle.public.config.ts
├── drizzle.tenant.config.ts
├── idea.txt
├── index.ts
├── package.json
├── README.md
├── setup-folders.ts
└── tsconfig.json
```

## Partes de assembly detectadas (heurística)

```txt
- src/
- src/application/
- src/core/
- src/core/entities/
- src/core/repositories/
- src/core/use-cases/
- src/core/value-objects/
- src/infrastructure/
- src/infrastructure/db/
- src/infrastructure/db/drizzle/
- src/infrastructure/db/kysely/
- src/infrastructure/http/
- src/infrastructure/http/controllers/
- src/infrastructure/http/middlewares/
- src/infrastructure/http/plugins/
- src/main.ts
- src/scripts/
- src/shared/
```

_Dica: ajuste os marcadores em `ARCHITECTURE_MARKERS` para refletir seu padrão real (Clean/Hexagonal/Nx/etc)._
