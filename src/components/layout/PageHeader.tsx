import { Reveal } from "@/components/ui/Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Optional right-hand column (facts, status) that makes the header a composition rather than a banner. */
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

/**
 * Shared page opener. The title spans the full wide container; below it the lead sits left
 * and the optional aside is offset to the right, so the header uses the whole width.
 */
export function PageHeader({ index, eyebrow, title, lead, aside, children }: Props) {
  return (
    <header className="relative overflow-hidden border-b border-line pt-32 pb-14 md:pt-40 md:pb-20">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="container-page">
        <Reveal y={10}>
          <p className="eyebrow">
            <span>{index}</span>
            <span aria-hidden>/</span>
            <span>{eyebrow}</span>
          </p>
        </Reveal>
        <Reveal delay={0.07}>
          <h1 className="t-h1 mt-7 max-w-[20ch] xl:max-w-[22ch]">{title}</h1>
        </Reveal>

        {(lead || aside || children) && (
          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-6 xl:col-span-5">
              {lead && (
                <Reveal delay={0.14}>
                  <p className="t-lead max-w-2xl">{lead}</p>
                </Reveal>
              )}
              {children && <Reveal delay={0.2} className="mt-9">{children}</Reveal>}
            </div>
            {aside && (
              <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">
                {aside}
              </Reveal>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
