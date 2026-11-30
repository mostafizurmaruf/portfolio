/**
 * Demo data for the support inbox: 5 Envato buyers, 6 items, 13 purchase
 * codes, and conversations in different states. Only touches the demo
 * buyers below, so it is safe to re-run.
 *
 *   npm run db:seed:support
 */
import 'dotenv/config';
import { createHash } from 'node:crypto';
import { prisma } from '../src/lib/prisma';

if (process.env.NODE_ENV === 'production' && !process.argv.includes('--force')) {
  console.error('Refusing to seed demo support data in production (pass --force to override).');
  process.exit(1);
}

const DAY = 86400_000;
const HOUR = 3600_000;
const now = Date.now();
const ago = (days: number, hours = 0) => new Date(now - days * DAY - hours * HOUR);
const ahead = (days: number) => new Date(now + days * DAY);

const items = {
  nexus: { id: 48211001, name: 'Nexus — Laravel Multi-Vendor eCommerce' },
  pos: { id: 48211002, name: 'QuickPOS — Laravel Point of Sale' },
  food: { id: 48211003, name: 'FoodRush — Flutter Food Delivery App' },
  fit: { id: 48211004, name: 'FitPulse — Flutter Fitness & Workout App' },
  lms: { id: 48211005, name: 'EduNest — Next.js Learning Platform' },
  desk: { id: 48211006, name: 'DeskFlow — Helpdesk & Ticketing (Laravel)' },
};

type Msg = [sender: 'customer' | 'admin' | 'system', at: Date, body: string, item?: keyof typeof items];

type DemoBuyer = {
  username: string;
  email: string;
  status: 'open' | 'solved';
  /** false = admin has not opened the latest customer message (shows as unread) */
  adminRead: boolean;
  licenses: { n: number; item: keyof typeof items; license?: string; sold: Date; until: Date | null }[];
  messages: Msg[];
};

const code = (n: number) => `de000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');

const buyers: DemoBuyer[] = [
  {
    // Open + unread: an older issue was solved, now a new question about another item
    username: 'alex_dev',
    email: 'alex@example.com',
    status: 'open',
    adminRead: false,
    licenses: [
      { n: 1, item: 'nexus', sold: ago(120), until: ahead(60) },
      { n: 2, item: 'pos', sold: ago(40), until: ahead(140) },
      { n: 3, item: 'food', sold: ago(10), until: ahead(170) },
    ],
    messages: [
      ['customer', ago(20, 5), 'Hi! After uploading Nexus to my server I get "500 | Server Error" on the home page. Fresh install, PHP 8.2.', 'nexus'],
      ['admin', ago(20, 3), 'Hi Alex, thanks for reaching out. Please check storage/logs/laravel.log — most of the time this is a missing APP_KEY. Run `php artisan key:generate` and clear the cache with `php artisan optimize:clear`.', 'nexus'],
      ['customer', ago(20, 1), 'That was it, APP_KEY was empty. Site is up now. Thanks a lot!'],
      ['admin', ago(20, 0), 'Great to hear! Marking this as solved — message here anytime.'],
      ['system', ago(20, 0), 'Issue marked as solved'],
      ['customer', ago(0, 2), 'Hello again 👋 Does FoodRush support Stripe out of the box, or only PayPal? I need Stripe for my client in the UK.', 'food'],
      ['customer', ago(0, 1), 'Also, is there a way to change the primary colour without rebuilding the whole app?', 'food'],
    ],
  },
  {
    // Solved: admin answered, customer confirmed
    username: 'sarah_k',
    email: 'sarah.k@example.com',
    status: 'solved',
    adminRead: true,
    licenses: [
      { n: 4, item: 'fit', sold: ago(60), until: ahead(120) },
      { n: 5, item: 'lms', sold: ago(15), until: ahead(165) },
    ],
    messages: [
      ['customer', ago(3, 6), 'The iOS build of FitPulse fails with "CocoaPods could not find compatible versions for pod Firebase/Core". Any idea?', 'fit'],
      ['admin', ago(3, 4), 'Hi Sarah! Run `cd ios && pod repo update && pod install`. If it still fails, set the iOS deployment target to 13.0 in the Podfile — the latest Firebase needs it.', 'fit'],
      ['customer', ago(3, 2), 'Changing the deployment target fixed it. The app is running on my iPhone now 🎉'],
      ['admin', ago(3, 1), 'Awesome! Enjoy, and let me know if you need anything else.'],
      ['system', ago(3, 1), 'Issue marked as solved'],
    ],
  },
  {
    // Open, waiting for the customer: several issues over months, admin replied last
    username: 'mbtech_studio',
    email: 'hello@mbtech.example.com',
    status: 'open',
    adminRead: true,
    licenses: [
      { n: 6, item: 'nexus', license: 'Extended License', sold: ago(150), until: ahead(30) },
      { n: 7, item: 'desk', sold: ago(150), until: ahead(30) },
      { n: 8, item: 'pos', sold: ago(90), until: ahead(90) },
      { n: 9, item: 'lms', sold: ago(5), until: ahead(175) },
    ],
    messages: [
      ['customer', ago(45, 8), 'We bought the Extended License for Nexus. Can we use it for a SaaS where our clients pay a monthly fee?', 'nexus'],
      ['admin', ago(45, 6), 'Yes — the Extended License allows an end product that end users are charged for. One license covers one end product, though, so a second SaaS would need another license.', 'nexus'],
      ['customer', ago(45, 5), 'Perfect, that is clear. Thanks!'],
      ['system', ago(45, 4), 'Issue marked as solved'],
      ['customer', ago(12, 3), 'DeskFlow e-mail piping is not creating tickets. Mails arrive in the cPanel inbox but nothing shows in the app.', 'desk'],
      ['admin', ago(12, 1), 'Could you check two things: 1) the pipe path in cPanel → Forwarders points to `/home/USER/public_html/artisan`, 2) artisan has 755 permissions. Then send a test mail and share the output of storage/logs/mail-pipe.log.', 'desk'],
      ['customer', ago(11, 22), 'Permissions were 644. Fixed and tickets are coming in now.'],
      ['system', ago(11, 21), 'Issue marked as solved'],
      ['customer', ago(1, 5), 'New one: EduNest video lessons buffer forever on Safari, Chrome works fine.', 'lms'],
      ['admin', ago(1, 2), 'Thanks for the report! Safari needs byte-range support for video. Are the videos on your own server or S3? If own server, please share your nginx/Apache config for the uploads folder and I will send you the exact fix.', 'lms'],
    ],
  },
  {
    // Support expired on every item: can read, cannot send
    username: 'rahim_codes',
    email: 'rahim@example.com',
    status: 'solved',
    adminRead: true,
    licenses: [
      { n: 10, item: 'food', sold: ago(420), until: ago(240) },
      { n: 11, item: 'desk', sold: ago(400), until: ago(220) },
    ],
    messages: [
      ['customer', ago(250, 4), 'Push notifications are not arriving on Android 13 devices in FoodRush.', 'food'],
      ['admin', ago(250, 2), 'Android 13 needs the POST_NOTIFICATIONS runtime permission. Update to v2.4 — it asks for it on first launch.', 'food'],
      ['customer', ago(249, 20), 'Updated to 2.4 and it works now. Thanks!'],
      ['system', ago(249, 19), 'Issue marked as solved'],
    ],
  },
  {
    // Verified but never wrote: does not appear in the admin list until the first message
    username: 'lucia.m',
    email: 'lucia@example.com',
    status: 'open',
    adminRead: true,
    licenses: [
      { n: 12, item: 'lms', sold: ago(2), until: ahead(178) },
      { n: 13, item: 'nexus', sold: ago(2), until: null },
    ],
    messages: [],
  },
  {
    // Long history (~70 messages over 80 days) to try the admin infinite scroll
    username: 'longtime_client',
    email: 'ops@longtime.example.com',
    status: 'open',
    adminRead: false,
    licenses: [
      { n: 14, item: 'desk', license: 'Extended License', sold: ago(200), until: ahead(160) },
      { n: 15, item: 'nexus', sold: ago(180), until: ahead(10) },
    ],
    messages: longHistory(),
  },
];

/** Nine issues, each a short back-and-forth; all solved except the latest. */
function longHistory(): Msg[] {
  const topics: [string, keyof typeof items][] = [
    ['SLA timers in DeskFlow ignore our business hours', 'desk'],
    ['Customer replies by e-mail land in the wrong department', 'desk'],
    ['Nexus vendor payouts show the wrong currency', 'nexus'],
    ['Agent notifications are delayed by ~10 minutes', 'desk'],
    ['Product import from CSV skips rows with accents', 'nexus'],
    ['Canned responses lose line breaks', 'desk'],
    ['Checkout throws 419 Page Expired on Safari', 'nexus'],
    ['Ticket search is slow with 200k tickets', 'desk'],
    ['Can we add a custom field to the ticket form?', 'desk'],
  ];
  const out: Msg[] = [];
  topics.forEach(([topic, item], i) => {
    const day = 80 - i * 9;
    const last = i === topics.length - 1;
    out.push(
      ['customer', ago(day, 10), `${topic}. Could you take a look?`, item],
      ['admin', ago(day, 8), `Thanks for the report! Could you share your version number and a screenshot of the settings page for this?`, item],
      ['customer', ago(day, 7), `We are on the latest version. Settings are default apart from the timezone (Europe/Berlin).`],
      ['admin', ago(day, 5), `Got it, I can reproduce it on my side. Working on a fix now.`],
    );
    if (last) {
      out.push(['customer', ago(0, 3), 'Any update on this one? Our team is asking. 🙏', item]);
      return;
    }
    out.push(
      ['admin', ago(day - 1, 9), `Fixed — please replace the attached files from the patch I e-mailed and clear the cache with \`php artisan optimize:clear\`.`, item],
      ['customer', ago(day - 1, 6), `Applied the patch and it works now. Thank you!`],
      ['system', ago(day - 1, 5), 'Issue marked as solved'],
    );
  });
  return out;
}

async function main() {
  await prisma.supportCustomer.deleteMany({ where: { envatoUsername: { in: buyers.map((b) => b.username) } } });

  for (const b of buyers) {
    const last = b.messages.at(-1)?.[1] ?? null;
    const customer = await prisma.supportCustomer.create({
      data: {
        envatoUsername: b.username,
        email: b.email,
        status: b.status,
        lastMessageAt: last,
        adminReadAt: last && b.adminRead ? new Date(last.getTime() + 60_000) : last ? ago(30) : null,
        customerReadAt: last,
      },
    });

    const licenseIds = new Map<string, number>();
    for (const l of b.licenses) {
      const row = await prisma.supportLicense.create({
        data: {
          codeHash: sha256(code(l.n)),
          codeLast4: code(l.n).slice(-4),
          customerId: customer.id,
          itemId: items[l.item].id,
          itemName: items[l.item].name,
          license: l.license ?? 'Regular License',
          soldAt: l.sold,
          supportedUntil: l.until,
          verifiedAt: new Date(),
        },
      });
      licenseIds.set(l.item, row.id);
    }

    for (const [sender, at, body, item] of b.messages) {
      await prisma.supportMessage.create({
        data: { customerId: customer.id, sender, body, createdAt: at, licenseId: item ? licenseIds.get(item) : null },
      });
    }
  }

  console.log('\nSupport demo data ready. Sign in at /support with any of these purchase codes (any e-mail):\n');
  console.table(
    buyers.flatMap((b) =>
      b.licenses.map((l) => ({
        buyer: b.username,
        'purchase code': code(l.n),
        item: items[l.item].name,
        support: l.until === null ? 'no end date' : l.until.getTime() > now ? 'active' : 'EXPIRED',
      })),
    ),
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
