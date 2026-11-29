import Link from 'next/link';
import { Pencil, Plus } from 'lucide-react';
import { getExperiences } from '@/lib/data';
import { PageHeader, primaryBtn, secondaryBtn } from '@/components/settings/PageHeader';
import { DeleteButton } from '@/components/settings/DeleteButton';

export default async function ExperienceSettingsPage() {
  const items = await getExperiences();
  return (
    <>
      <PageHeader
        title="Experience"
        description={`${items.length} position${items.length === 1 ? '' : 's'} · lower sort order shows first`}
        action={
          <Link href="/settings/experience/new" className={primaryBtn}>
            <Plus className="h-4 w-4" /> Add experience
          </Link>
        }
      />
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Company</th>
                <th className="px-5 py-3">Period</th>
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-ink-500">
                    No experience yet.
                  </td>
                </tr>
              )}
              {items.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <p className="font-medium text-ink-900">
                      {e.role}
                      {e.current && (
                        <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">Current</span>
                      )}
                    </p>
                    <p className="text-xs text-ink-500">{e.location}</p>
                  </td>
                  <td className="px-5 py-3 text-ink-700">{e.company}</td>
                  <td className="px-5 py-3 text-ink-700">{e.period || '—'}</td>
                  <td className="px-5 py-3 text-ink-700">{e.sortOrder}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <Link href={`/settings/experience/${e.id}`} className={secondaryBtn}>
                        <Pencil className="h-4 w-4" /> Edit
                      </Link>
                      <DeleteButton url={`/api/experiences/${e.id}`} name={`${e.role} @ ${e.company}`} />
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
