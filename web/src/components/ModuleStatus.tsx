import { findNav } from "@/lib/nav";

// Honest placeholder for modules that are not built yet.
export function ModuleStatus({ href, description }: { href: string; description: string }) {
  const item = findNav(href);
  if (!item) return null;
  const Icon = item.icon;
  return (
    <div className="mx-auto max-w-3xl p-8">
      <div className="mb-6 flex items-center gap-3">
        <Icon className="text-emerald-400" size={22} aria-hidden />
        <h1 className="text-xl font-semibold text-slate-100">{item.label}</h1>
        <span className="rounded border border-slate-700 px-2 py-0.5 text-xs text-slate-400">{item.priority}</span>
        <span className="rounded border border-slate-700 px-2 py-0.5 text-xs text-slate-400">Phase {item.phase}</span>
      </div>
      <p className="mb-6 text-sm leading-relaxed text-slate-400">{description}</p>
      <div className="rounded-lg border border-dashed border-slate-700 p-6 text-sm text-slate-400">
        <div className="font-medium text-slate-200">Not built yet</div>
        {item.blocker ? (
          <div className="mt-1">
            Blocked by: <span className="text-amber-400">{item.blocker}</span>
          </div>
        ) : (
          <div className="mt-1">No external blocker. Scheduled in the roadmap.</div>
        )}
      </div>
    </div>
  );
}
