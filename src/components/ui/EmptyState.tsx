import type { ReactNode } from 'react';
import GlassCard from './GlassCard';

interface Props {
  title: string;
  text?: string;
  children?: ReactNode;
}

export default function EmptyState({ title, text, children }: Props) {
  return (
    <section className="container-x py-16 text-center">
      <GlassCard className="mx-auto max-w-lg p-10">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        {text && <p className="mt-2 text-slate-600">{text}</p>}
        {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
      </GlassCard>
    </section>
  );
}
