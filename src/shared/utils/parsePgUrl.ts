export function parsePgUrl(url: string) {
  const u = new URL(url);

  const host = u.hostname;
  const port = u.port ? Number(u.port) : 5432;

  // URL: postgres://user:pass@host:5432/db
  const user = decodeURIComponent(u.username || "");
  const password = decodeURIComponent(u.password || "");
  const database = u.pathname.replace(/^\//, "");

  if (!host) throw new Error("DATABASE_URL inválida: host ausente");
  if (!database) throw new Error("DATABASE_URL inválida: database ausente");

  return { host, port, user, password, database };
}