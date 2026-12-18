import { Scale, Search, ShoppingBag } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const steps = [
  {
    icon: Search,
    title: '1. Search',
    text: 'Look up a product or browse a category to find what you need.',
  },
  {
    icon: Scale,
    title: '2. Compare',
    text: 'See Amazon and Flipkart prices next to each other, with the lower price highlighted.',
  },
  {
    icon: ShoppingBag,
    title: '3. Buy',
    text: 'Tap Buy Now and you are taken to the store through our affiliate link to complete the purchase.',
  },
];

export default function HowItWorks() {
  return (
    <section className="container-x py-12">
      <div className="mb-6 text-center">
        <h2 className="section-title">How DealGlass works</h2>
        <p className="mt-1 text-slate-600">Three quick steps to a smarter purchase.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }) => (
          <GlassCard key={title} className="p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
          </GlassCard>
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-slate-500">
        DealGlass is supported by affiliate commissions. It costs you nothing extra, and it helps
        keep the site free.
      </p>
    </section>
  );
}
