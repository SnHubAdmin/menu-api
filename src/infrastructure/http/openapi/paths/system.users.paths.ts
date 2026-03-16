import {
  SystemLoginRequestSchema,
  SystemLoginResponseSchema,
  SystemUserSchema,
  SystemUserCreateRequestSchema,
  SystemUserUpdateRequestSchema,
} from "../components/schemas/system.schemas";

export const systemUsersPaths = {
  "/system/tenants/login": {
    post: {
      tags: ["System"],
      summary: "System login",
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: SystemLoginRequestSchema },
        },
      },
      responses: {
        200: {
          description: "OK",
          content: { "application/json": { schema: SystemLoginResponseSchema } },
        },
        400: { description: "Validation error" },
        401: { description: "Invalid credentials" },
      },
    },
  },

  "/system/tenants/users": {
    get: {
      tags: ["System"],
      summary: "List system users",
      security: [{ systemAuth: [] }],
      responses: {
        200: {
          description: "OK",
          content: {
            "application/json": { schema: SystemUserSchema.array() },
          },
        },
      },
    },
    post: {
      tags: ["System"],
      summary: "Create system user (signup)",
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: SystemUserCreateRequestSchema },
        },
      },
      responses: {
        201: {
          description: "Created",
          content: { "application/json": { schema: SystemUserSchema } },
        },
        400: { description: "Validation error" },
        409: { description: "Email already exists" },
      },
    },
  },

  "/system/tenants/users/{id}": {
    get: {
      tags: ["System"],
      summary: "Get system user by id",
      security: [{ systemAuth: [] }],
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
      responses: {
        200: {
          description: "OK",
          content: { "application/json": { schema: SystemUserSchema } },
        },
        404: { description: "Not found" },
      },
    },
    put: {
      tags: ["System"],
      summary: "Update system user",
      security: [{ systemAuth: [] }],
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": { schema: SystemUserUpdateRequestSchema },
        },
      },
      responses: {
        200: {
          description: "OK",
          content: { "application/json": { schema: SystemUserSchema } },
        },
        400: { description: "Validation error" },
        404: { description: "Not found" },
      },
    },
  },
};