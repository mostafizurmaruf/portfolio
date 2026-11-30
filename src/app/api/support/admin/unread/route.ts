import { handle, requireAdmin } from '@/lib/api';
import { countUnreadForAdmin } from '@/lib/support/service';

/** Unread inbox count for the admin sidebar badge. */
export const GET = handle(async () => {
  await requireAdmin();
  return Response.json({ unread: await countUnreadForAdmin() });
});
