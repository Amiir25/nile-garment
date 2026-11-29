import { Eye, Target } from "lucide-react";
import { mission, vision } from "@/lib/about-data";

const items = [
  { icon: Target, ...mission },
  { icon: Eye, ...vision },
];

export function MissionVision() {
  return (
    <section className="bg-primary-container px-margin py-space-xl text-on-primary lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-space-md md:grid-cols-2 lg:gap-8">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-space-sm rounded-xl bg-white/5 p-space-lg ring-1 ring-white/10 lg:p-8">
            <Icon className="size-7 text-tertiary-fixed" aria-hidden />
            <h2 className="font-headline text-headline-sm font-bold lg:text-headline-md">{title}</h2>
            <p className="font-body text-body-md leading-relaxed text-on-primary-container">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
