import type { ProjectVisual } from '../data/content';

/**
 * Hand-built mini UI previews for each project — unique visual
 * identity per project without external images.
 */

const bar = 'rounded-sm bg-current';

function StudentsVisual() {
  const rows = [
    { w: '62%', c: 'text-accent', s: 'bg-accent' },
    { w: '48%', c: 'text-zinc-400', s: 'bg-zinc-400' },
    { w: '71%', c: 'text-accent', s: 'bg-accent' },
    { w: '55%', c: 'text-zinc-400', s: 'bg-zinc-400' },
  ];
  return (
    <div className="space-y-2.5" aria-hidden="true">
      {rows.map((row, i) => (
        <div key={i} className="flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2.5 dark:bg-white/5">
          <span className={`h-7 w-7 shrink-0 rounded-full ${row.s} opacity-80`} />
          <span className={`h-2 ${bar} ${row.c} opacity-30`} style={{ width: row.w }} />
          <span className="ml-auto rounded-full bg-accent/15 px-2 py-0.5 text-[9px] font-bold text-accent">ENROLLED</span>
        </div>
      ))}
    </div>
  );
}

function InventoryVisual() {
  const items = [
    { label: 'Stock level A', pct: 82 },
    { label: 'Stock level B', pct: 46 },
    { label: 'Stock level C', pct: 64 },
    { label: 'Reorder point', pct: 24 },
  ];
  return (
    <div className="space-y-3.5" aria-hidden="true">
      {items.map((item, i) => (
        <div key={item.label}>
          <div className="mb-1.5 flex justify-between text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
            <span>{item.label}</span>
            <span className={item.pct < 30 ? 'text-red-500' : 'text-accent'}>{item.pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
            <div
              className={`h-full rounded-full transition-all duration-700 group-hover:brightness-110 ${item.pct < 30 ? 'bg-red-500' : 'bg-accent'}`}
              style={{ width: `${item.pct}%`, transitionDelay: `${i * 60}ms` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function DashboardVisual() {
  const bars = [38, 56, 44, 72, 60, 88, 70, 96];
  return (
    <div aria-hidden="true">
      <div className="mb-4 grid grid-cols-3 gap-2.5">
        {['Revenue', 'Sales', 'Growth'].map((label, i) => (
          <div key={label} className="rounded-xl bg-white/70 px-3 py-2.5 dark:bg-white/5">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">{label}</p>
            <p className="mt-0.5 font-display text-sm font-extrabold text-zinc-900 dark:text-white">
              {['₱482K', '1,284', '+18.2%'][i]}
            </p>
          </div>
        ))}
      </div>
      <div className="flex h-28 items-end gap-2 rounded-xl bg-white/70 px-4 pb-3 pt-4 dark:bg-white/5">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-md transition-all duration-500 group-hover:opacity-100 ${bar} ${i === bars.length - 1 ? 'text-accent opacity-100' : 'text-accent opacity-45'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function BookingVisual() {
  const cells = Array.from({ length: 35 }, (_, i) => i);
  const active = new Set([8, 9, 15, 22, 29]);
  const today = 15;
  return (
    <div aria-hidden="true">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="h-2 w-16 rounded-sm bg-zinc-300 dark:bg-white/25" />
        <span className="rounded-full bg-accent px-2.5 py-0.5 text-[9px] font-bold text-white">BOOKED</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell) => (
          <span
            key={cell}
            className={`flex aspect-square items-center justify-center rounded-lg text-[10px] font-semibold ${
              cell === today
                ? 'bg-accent text-white'
                : active.has(cell)
                  ? 'bg-accent/25 text-accent dark:bg-accent/30'
                  : 'bg-white/70 text-zinc-400 dark:bg-white/5 dark:text-zinc-500'
            }`}
          >
            {(cell % 28) + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

function EcommerceVisual() {
  const orders = [
    { id: '#ORD-1042', status: 'Fulfilled', tone: 'bg-green-500/15 text-green-600 dark:text-green-400' },
    { id: '#ORD-1043', status: 'Processing', tone: 'bg-accent/15 text-accent' },
    { id: '#ORD-1044', status: 'In transit', tone: 'bg-amber-500/15 text-amber-600 dark:text-amber-400' },
    { id: '#ORD-1045', status: 'Fulfilled', tone: 'bg-green-500/15 text-green-600 dark:text-green-400' },
  ];
  return (
    <div className="space-y-2.5" aria-hidden="true">
      {orders.map((order) => (
        <div
          key={order.id}
          className="flex items-center justify-between rounded-xl bg-white/70 px-3.5 py-2.5 dark:bg-white/5"
        >
          <span className="font-display text-xs font-bold text-zinc-800 dark:text-zinc-100">{order.id}</span>
          <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${order.tone}`}>{order.status}</span>
        </div>
      ))}
    </div>
  );
}

export default function ProjectVisual({ visual }: { visual: ProjectVisual }) {
  switch (visual) {
    case 'students':
      return <StudentsVisual />;
    case 'inventory':
      return <InventoryVisual />;
    case 'dashboard':
      return <DashboardVisual />;
    case 'booking':
      return <BookingVisual />;
    case 'ecommerce':
      return <EcommerceVisual />;
  }
}
