import Link from 'next/link';
import { Pencil, Plus } from 'lucide-react';
import { getProjects } from '@/lib/data';
import { PageHeader, primaryBtn, secondaryBtn } from '@/components/settings/PageHeader';
import { DeleteButton } from '@/components/settings/DeleteButton';

export default async function ProjectsSettingsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader
        title="Projects"
        description={`${projects.length} project${projects.length === 1 ? '' : 's'} · lower sort order shows first`}
        action={
          <Link href="/settings/projects/new" className={primaryBtn}>
            <Plus className="h-4 w-4" /> New project
          </Link>
        }
      />
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3">Project</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Year</th>
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-ink-500">
                    No projects yet.
                  </td>
                </tr>
              )}
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.cover} alt="" className="h-10 w-14 shrink-0 rounded-md border border-slate-200 object-cover" />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink-900">{p.title}</p>
                        <p className="truncate text-xs text-ink-500">/projects/{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-700">{p.category || '—'}</td>
                  <td className="px-5 py-3 text-ink-700">{p.year || '—'}</td>
                  <td className="px-5 py-3 text-ink-700">{p.sortOrder}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <Link href={`/settings/projects/${p.id}`} className={secondaryBtn}>
                        <Pencil className="h-4 w-4" /> Edit
                      </Link>
                      <DeleteButton url={`/api/projects/${p.id}`} name={p.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
