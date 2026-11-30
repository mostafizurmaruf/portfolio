import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@/generated/prisma/client';

function createClient() {
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error('DATABASE_URL is not set');
  const url = new URL(raw);

  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ''),
    connectionLimit: 5,
    // Needed for MySQL 8 `caching_sha2_password` over non-TLS connections
    allowPublicKeyRetrieval: true,
  });

  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient; prismaClass?: typeof PrismaClient };

function getClient() {
  // After `prisma generate` the dev server hot-reloads a new PrismaClient
  // class; drop the cached instance built from the old one so new models work.
  if (globalForPrisma.prisma && globalForPrisma.prismaClass !== PrismaClient) {
    void globalForPrisma.prisma.$disconnect().catch(() => {});
    globalForPrisma.prisma = undefined;
  }
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createClient();
    globalForPrisma.prismaClass = PrismaClient;
  }
  return globalForPrisma.prisma;
}

/**
 * Created on first use (not at import) so `next build` works without a
 * database, and cached on globalThis so dev hot-reloads reuse one pool.
 */
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});
