import {
  BadgePercent,
  FileText,
  LayoutGrid,
  Megaphone,
  Palette,
  PanelTop,
  PenLine,
  Search,
  Share2,
  ThumbsUp,
  type LucideIcon,
} from 'lucide-react';
import {
  DIGITAL_MARKETING_SERVICES,
  GRAPHIC_DESIGN_SERVICES,
  type ServiceItem,
} from '../data/portfolioData';

const ICONS: Record<string, LucideIcon> = {
  'layout-grid': LayoutGrid,
  'file-text': FileText,
  'panel-top': PanelTop,
  'badge-percent': BadgePercent,
  'share-2': Share2,
  'thumbs-up': ThumbsUp,
  'pen-line': PenLine,
  search: Search,
};

function ServiceRows({ services }: { services: ServiceItem[] }) {
  return (
    <>
      {services.map((service) => {
        const Icon = ICONS[service.icon] ?? LayoutGrid;
        return (
          <div
            key={service.title}
            className="grid grid-cols-[40px_1fr] gap-4 items-start py-5 border-t border-line last:border-b"
          >
            <span className="w-10 pt-0.5 text-ink-2">
              <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h4 className="font-display font-medium text-[19px] m-0">{service.title}</h4>
              <p className="text-ink-2 text-[15px] m-0 mt-1">{service.description}</p>
            </div>
          </div>
        );
      })}
    </>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-24 border-t border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display font-medium text-4xl leading-[1.12] m-0 mb-3">
            What I can do for your team
          </h2>
          <p className="text-ink-2 m-0 max-w-xl">
            Two skill sets in one hire: production-ready graphic design, and the digital
            marketing thinking that makes it perform.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h3 className="font-display font-medium text-2xl m-0 mb-4 flex items-center gap-3">
              <Palette size={18} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
              Graphic design
            </h3>
            <ServiceRows services={GRAPHIC_DESIGN_SERVICES} />
          </div>
          <div>
            <h3 className="font-display font-medium text-2xl m-0 mb-4 flex items-center gap-3">
              <Megaphone size={18} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
              Digital marketing
            </h3>
            <ServiceRows services={DIGITAL_MARKETING_SERVICES} />
          </div>
        </div>
      </div>
    </section>
  );
}
