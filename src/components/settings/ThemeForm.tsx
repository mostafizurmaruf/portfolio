'use client';
import { useState, type CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';
import { buildPalette, defaultBrandColor, readableBrand, themeVars } from '@/lib/theme';
import type { ThemeData } from '@/lib/types';
import { Field, SaveBar, Section, TextInput, useSubmit } from './fields';

const isHex = (v: string) => /^#[0-9a-f]{6}$/i.test(v);

export function ThemeForm({ initial }: { initial: ThemeData }) {
  const [text, setText] = useState(initial.brandColor);
  // Last valid color, so the picker and preview hold steady while a code is being typed
  const [color, setColor] = useState(initial.brandColor);
  const { submit, saving, error, fieldErrors: fe } = useSubmit<ThemeData>('/api/theme', 'PUT');

  const change = (raw: string) => {
    const v = raw.trim();
    const hex = v && !v.startsWith('#') ? `#${v}` : v;
    setText(hex);
    if (isHex(hex)) setColor(hex);
  };
  const darkened = readableBrand(color) !== color;

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        submit({ brandColor: text });
      }}
    >
      <Section title="Brand color" description="Lighter and darker shades are made from this one color.">
        <Field label="Color" hint="Pick a color or paste a code like #2B004F" error={fe.brandColor} group>
          <div className="flex items-center gap-2">
            <input
              type="color"
              aria-label="Pick a color"
              value={color.toLowerCase()}
              onChange={(e) => change(e.target.value.toUpperCase())}
              className="h-10 w-14 shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
            />
            <TextInput aria-label="Color code" value={text} maxLength={7} onChange={(e) => change(e.target.value)} />
            <button
              type="button"
              onClick={() => change(defaultBrandColor)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-ink-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Default
            </button>
          </div>
          {darkened && (
            <p className="mt-2 text-xs font-medium text-amber-700">
              This color is too light for white button text, so the site will use a darker version of it.
            </p>
          )}
        </Field>

        <Field label="Preview" full group>
          <div style={themeVars(color) as CSSProperties} className="space-y-4">
            <div className="flex overflow-hidden rounded-lg border border-slate-200">
              {Object.entries(buildPalette(color)).map(([shade, hex]) => (
                <span key={shade} title={hex} className="h-10 flex-1" style={{ background: hex }} />
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 p-4">
                <span className="rounded-lg bg-gradient-to-br from-violet-600 to-violet-500 px-4 py-2 text-sm font-semibold text-white">
                  View Projects
                </span>
                <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700">
                  Badge
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 rounded-lg bg-[#09090E] p-4">
                <span className="text-sm font-semibold text-violet-300">On dark sections</span>
                <span className="rounded-full border border-violet-400/50 px-3 py-1 text-sm text-violet-400">Badge</span>
              </div>
            </div>
          </div>
        </Field>
      </Section>

      <SaveBar saving={saving} error={error} />
    </form>
  );
}
