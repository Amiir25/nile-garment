export function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-start justify-center gap-space-sm px-margin py-space-xl lg:px-8">
      <h1 className="font-headline text-headline-lg-mobile text-primary-container lg:text-headline-lg">
        {title}
      </h1>
      <p className="font-body text-body-md text-on-surface-variant">
        This page is not designed yet. Replace this component with the real content.
      </p>
    </section>
  );
}
