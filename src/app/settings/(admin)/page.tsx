import Link from 'next/link';
import { ArrowRight, Briefcase, FolderGit2, Link2, Plus, Sparkles } from 'lucide-react';
import { getAbout, getContact, getExperiences, getProjects } from '@/lib/data';
import { PageHeader } from '@/components/settings/PageHeader';

export default async function DashboardPage() {
  const [projects, experiences, contact, about] = await Promise.all([
    getProjects(),
    getExperiences(),
    getContact(),
    getAbout(),
  ]);

  const stats = [
    { label: 'Projects', value: projects.length, icon: FolderGit2, href: '/settings/projects' },
    { label: 'Experience', value: experiences.length, icon: Briefcase, href: '/settings/experience' },
    { label: 'Social links', value: contact.socials.length, icon: Link2, href: '/settings/contact' },
    { label: 'Focus areas', value: about.focusAreas.length, icon: Sparkles, href: '/settings/about' },
  ];

  return (
    <>
      <PageHeader title="Dashboard" description="Overview of the content on your portfolio." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-300">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-ink-500">{label}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <Icon className="h-[18px] w-[18px]" />
              </span>
            </div>
            <p className="mt-3 font-display text-3xl font-bold">{value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold">Projects</h2>
            <Link href="/settings/projects" className="inline-flex items-center gap-1 text-sm font-medium text-violet-700 hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {projects.length === 0 && <li className="px-5 py-8 text-center text-sm text-ink-500">No projects yet.</li>}
            {projects.slice(0, 5).map((p) => (
              <li key={p.id}>
                <Link href={`/settings/projects/${p.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover} alt="" className="h-10 w-14 shrink-0 rounded-md border border-slate-200 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.title}</p>
                    <p className="truncate text-xs text-ink-500">{p.category || '—'}</p>
                  </div>
                  <span className="shrink-0 text-xs text-ink-400">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold">Quick actions</h2>
          </div>
          <div className="space-y-2 p-4">
            {[
              { href: '/settings/projects/new', label: 'Add a project' },
              { href: '/settings/experience/new', label: 'Add experience' },
              { href: '/settings/about', label: 'Edit About section' },
              { href: '/settings/contact', label: 'Update contact info' },
            ].map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-ink-700 hover:border-violet-300 hover:bg-violet-50/50"
              >
                <Plus className="h-4 w-4 text-violet-600" />
                {a.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
