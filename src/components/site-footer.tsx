export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-mist px-6 py-8 sm:px-8 lg:px-12">
      <div className="section-shell flex flex-col gap-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-2xl text-navy">BlueTide</p>
          <p className="mt-1">Professional swim coaching for confident swimmers.</p>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          <a href="mailto:hello@bluetideswim.com" className="transition hover:text-navy">
            hello@bluetideswim.com
          </a>
          <p>Poolside lessons, family coaching, and adult confidence sessions.</p>
        </div>
      </div>
    </footer>
  );
}
