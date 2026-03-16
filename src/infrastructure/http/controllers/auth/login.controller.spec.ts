// src/infrastructure/http/controllers/auth/login.controller.spec.ts
import { describe, test, expect } from "bun:test";
import { Hono } from "hono";

import type { Variables, TenantContext } from "../../types";
import { loginController } from "./login.controller";
import type { LoginCommandInput, LoginCommandOutput } from "@/core/use-cases/commands";
import { httpErrorBoundary } from "../../error-boundary";
import { AppError } from "@/shared/errors/app-error";

type TestEnv = { Variables: Variables };
type LoginResult = LoginCommandOutput;

function makeUser(overrides: Partial<LoginResult["user"]> = {}): LoginResult["user"] {
  return {
    id: "u1",
    email: "a@a.com",
    name: "David",
    lastName: "Stewart",
    role: "admin",
    fotoPerfil: null,
    phoneNumber: null,
    isEmailVerified: true,
    lastLoginAt: new Date("2026-02-25T00:00:00.000Z"),
    ...overrides,
  };
}

function makeLoginResult(overrides: Partial<LoginResult> = {}): LoginResult {
  return {
    token: "jwt.mock",
    user: makeUser(),
    ...overrides,
  };
}

type Harness = {
  app: Hono<TestEnv>;
  executeCalls: LoginCommandInput[];
};

function makeTestApp(deps: {
  loginResult?: LoginResult;
  loginThrows?: unknown;
  tenant?: TenantContext;
  onExecute?: (input: LoginCommandInput) => void;
}): Harness {
  const executeCalls: LoginCommandInput[] = [];
  const app = new Hono<TestEnv>();

  // ✅ 1x: registra o error boundary aqui, no topo
  app.onError((err, c) => httpErrorBoundary(err, c));

  app.use("*", async (c, next) => {
    const tenant: TenantContext =
      "tenant" in deps
        ? deps.tenant ?? null
        : ({
            id: "t1",
            slug: "acme",
            schemaName: "tenant_acme", // veja nota abaixo sobre prefixo
          } satisfies NonNullable<TenantContext>);

    c.set("tenant", tenant);

    const loginCommandMock = {
      execute: async (input: LoginCommandInput): Promise<LoginResult> => {
        executeCalls.push(input);
        deps.onExecute?.(input);

        if (deps.loginThrows) throw deps.loginThrows;
        return deps.loginResult ?? makeLoginResult();
      },
    } satisfies Pick<Variables["loginCommand"], "execute">;

    c.set("loginCommand", loginCommandMock as unknown as Variables["loginCommand"]);

    await next();
  });

  app.post("/auth/login", (c) => loginController(c));

  return { app, executeCalls };
}

describe("Auth :: LoginController (parrudo + cenários de quebra premeditada)", () => {
  test("400 TENANT_REQUIRED quando tenant não existe no contexto (e NÃO chama o command)", async () => {
    // Arrange
    const { app, executeCalls } = makeTestApp({
      tenant: null,
    });

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456" }),
    });

    // Assert
    expect(res.status).toBe(400);

    const json = (await res.json()) as { message: string; code: string };
    expect(json.code).toBe("TENANT_REQUIRED");

    // Guardrail: se tenant faltou, não pode nem tentar autenticar
    expect(executeCalls.length).toBe(0);
  });

  test("200 quando login OK (retorna token + user) e chama execute exatamente 1x", async () => {
    // Arrange
    const expected = makeLoginResult({
      token: "jwt.abc",
      user: makeUser({ email: "ok@a.com" }),
    });

    const { app, executeCalls } = makeTestApp({ loginResult: expected });

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "ok@a.com", password: "123456" }),
    });

    // Assert
    expect(res.status).toBe(200);

    const json = (await res.json()) as any;

    // token e email
 expect(json.ok).toBe(true);
expect(json.data.token).toBe("jwt.abc");
expect(json.data.user.email).toBe("ok@a.com");
expect(typeof json.data.user.lastLoginAt).toBe("string");

    // ⚠️ JSON serializa Date -> string (ISO). Então isso deve ser string.


    // Guardrail: o command deve ser chamado apenas uma vez
    expect(executeCalls.length).toBe(1);

    // Guardrail: valida o input que o controller montou
    expect(executeCalls[0]).toEqual({
      tenantId: "t1",
      tenantSlug: "acme",
      tenantSchema: "tenant_acme",
      email: "ok@a.com",
      password: "123456",
    });
  });

  test("Resposta NUNCA deve vazar credenciais (não pode existir 'password' / 'passwordHash' no JSON)", async () => {
    // Arrange
    const { app } = makeTestApp({
      loginResult: makeLoginResult({
        token: "jwt.abc",
        user: makeUser(),
      }),
    });

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456" }),
    });

    // Assert
    expect(res.status).toBe(200);
    const json = JSON.stringify(await res.json());

    expect(json.includes("password")).toBe(false);
    expect(json.includes("passwordHash")).toBe(false);
  });

  test("Body inválido (Zod): deve falhar (hoje depende de error middleware)", async () => {
    // Arrange
    const { app, executeCalls } = makeTestApp({});

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "" }), // inválido e sem password
    });

    // Assert
    // Sem error middleware, isso pode virar 500.
    expect([400, 500]).toContain(res.status);

    // Guardrail: body inválido não pode chamar command
    expect(executeCalls.length).toBe(0);
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // A PARTIR DAQUI: CENÁRIOS "PREMEDITADOS" PARA NÃO PASSAR (intencionalmente)
  // Objetivo: forçar decisões de design + padronização de erro e segurança.
  // ─────────────────────────────────────────────────────────────────────────────

  test("PREMEDITADO (deve falhar hoje): quando LoginCommand lançar INVALID_CREDENTIALS, controller deve retornar 401 com code", async () => {
    // Arrange
const err = new AppError("E-mail ou senha, inválidos!", 401, "INVALID_CREDENTIALS");

    const { app } = makeTestApp({ loginThrows: err });

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "wrong12" }),
    });

    // Assert (vai falhar hoje porque o controller não tem try/catch e não aplicamos error middleware aqui)
    expect(res.status).toBe(401);

    const json = (await res.json()) as { code: string; message: string };
    expect(json.code).toBe("INVALID_CREDENTIALS");
    expect(json.message).toBeTruthy();
  });

  test("PREMEDITADO (deve falhar hoje): deve normalizar email (trim + lowercase) antes de chamar execute", async () => {
    // Arrange
    const { app, executeCalls } = makeTestApp({});

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "  OK@A.COM  ", password: "123456" }),
    });

    // Assert: hoje provavelmente passa '  OK@A.COM  ' sem normalizar
    expect(res.status).toBe(200);
    expect(executeCalls.length).toBe(1);
    expect(executeCalls[0]!.email).toBe("ok@a.com"); // ← intencionalmente exigente
  });

  test("PREMEDITADO (deve falhar hoje): tenantSchema deve ser validado (ex: começar com 'tenant_')", async () => {
    // Arrange
    const { app } = makeTestApp({
      tenant: { id: "t1", slug: "acme", schemaName: "public" }, // suspeito/perigoso
    });

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456" }),
    });

    // Assert: hoje o controller aceita qualquer schemaName
    expect(res.status).toBe(400);
    const json = (await res.json()) as { code: string };
    expect(json.code).toBe("TENANT_SCHEMA_INVALID");
  });

  test("PREMEDITADO (deve falhar hoje): resposta deve seguir envelope padrão { ok, data, code }", async () => {
    // Arrange
    const { app } = makeTestApp({
      loginResult: makeLoginResult({ token: "jwt.abc" }),
    });

    // Act
    const res = await app.request("/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "a@a.com", password: "123456" }),
    });

    // Assert: hoje o controller retorna result direto (sem envelope).
    expect(res.status).toBe(200);

    const json = (await res.json()) as any;
    expect(json.ok).toBe(true);
    expect(json.data.token).toBe("jwt.abc");
    expect(json.code).toBeUndefined();
  });

  /*
    CONSIDERAÇÕES (por que esses testes “premeditados” existem):

    1) Mapeamento de erros:
       - Hoje o controller não captura erros e depende do error middleware global.
       - O teste "INVALID_CREDENTIALS -> 401" força você a padronizar o comportamento em teste:
         ou plugar o error middleware no harness, ou tratar errors no controller (menos desejável).

    2) Normalização de input:
       - Email com espaços/maiúsculas é comum no mundo real.
       - Teste força decisão: normalizar no DTO (Zod transform), no controller, ou no próprio Use Case.

    3) Validação de tenantSchema:
       - Multi-tenancy via schema é sensível: aceitar "public" pode virar vulnerabilidade e vazamento.
       - Teste exige que exista uma regra explícita de schema válido (e um code consistente).

    4) Envelope de resposta:
       - Hoje você retorna o resultado "cru".
       - Teste força uma padronização de response (ex.: { ok, data, code }) para facilitar frontend e logs.

    5) Segurança de payload:
       - "não vazar credenciais" é um guardrail barato e valioso.
       - Mesmo que hoje você não retorne password, esse teste protege contra regressões futuras.

    Observação importante:
    - Esses testes “premeditados” vão falhar por design (como você pediu).
    - A ideia é servir como lista de decisões arquiteturais/contratuais antes do problema aparecer em produção.
  */
});