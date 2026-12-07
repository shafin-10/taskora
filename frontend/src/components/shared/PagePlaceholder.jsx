export function PagePlaceholder({ title, description, meta, children }) {
  return (
    <section className="space-y-3">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 text-sm text-neutral-600">{description}</p>
        ) : null}
      </div>

      {meta ? (
        <div className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-600">
          {meta}
        </div>
      ) : null}

      {children}
    </section>
  );
}
