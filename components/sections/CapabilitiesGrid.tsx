import { RevealGroup, RevealGroupItem } from "@/components/motion/RevealGroup";

interface Capability {
  id: string;
  title: string;
  description: string;
}

interface CapabilitiesGridProps {
  label: string;
  items: Capability[];
}

export function CapabilitiesGrid({ label, items }: CapabilitiesGridProps) {
  return (
    <section className="px-4 md:px-8 py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl border-t border-white/10 pt-16 grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        <aside className="col-span-full font-mono text-xs text-[#7B838C] uppercase tracking-wider lg:col-span-3 pb-12 lg:pb-0">
          {label}
        </aside>
        
        <div className="col-span-full lg:col-span-9">
          <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {items.map((item) => (
              <RevealGroupItem key={item.id} className="flex flex-col gap-4">
                <span className="font-mono text-xs text-[#8FE8FF]">{item.id}.</span>
                <h3 className="text-xl md:text-2xl text-[#F4F1E8] font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#AEB6BE] leading-relaxed">
                  {item.description}
                </p>
              </RevealGroupItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
