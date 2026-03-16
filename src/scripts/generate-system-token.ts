// src/scripts/generate-system-token.ts
import { signSystemToken } from "@/infrastructure/services/auth/system-jwt";

async function main() {
  const token = await signSystemToken({ sub: "system", role: "system_admin" });

  console.log("SYSTEM_ADMIN_TOKEN:");
  console.log(token);
  console.log("");
  console.log("Use:");
  console.log('Authorization: Bearer <TOKEN>');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});