import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { Prisma } from '@/generated/prisma/client';
import { getCurrentAdmin } from './auth';

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: unknown,
  ) {
    super(message);
  }
}

export async function requireAdmin() {
  const admin = await getCurrentAdmin();
  if (!admin) throw new HttpError(401, 'Unauthorized');
  return admin;
}

export async function parseBody<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T>> {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    throw new HttpError(400, 'Invalid JSON body');
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    throw new HttpError(422, 'Validation failed', z.flattenError(result.error).fieldErrors);
  }
  return result.data;
}

export function parseId(raw: string) {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, 'Invalid id');
  return id;
}

/** Wraps a route handler with consistent JSON error responses. */
export function handle<Args extends unknown[]>(fn: (...args: Args) => Promise<Response>) {
  return async (...args: Args): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (err) {
      if (err instanceof HttpError) {
        return Response.json({ error: err.message, details: err.details }, { status: err.status });
      }
      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2002') {
          return Response.json({ error: 'A record with this value already exists' }, { status: 409 });
        }
        if (err.code === 'P2025') {
          return Response.json({ error: 'Not found' }, { status: 404 });
        }
      }
      console.error(err);
      return Response.json({ error: 'Internal server error' }, { status: 500 });
    }
  };
}

/** Refresh every public page that renders CMS data. */
export function revalidateSite() {
  revalidatePath('/', 'layout');
}
