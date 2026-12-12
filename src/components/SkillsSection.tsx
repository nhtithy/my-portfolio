import {
  DIGITAL_MARKETING_SKILLS,
  GRAPHIC_DESIGN_SKILLS,
} from '../data/portfolioData';

function SkillGroup({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div>
      <h3 className="font-display font-medium text-2xl m-0 mb-5">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-card border border-line-strong rounded-tag px-4 py-2.5 font-medium text-ink hover:bg-raised transition-colors duration-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 lg:py-24 border-t border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display font-medium text-4xl leading-[1.12] m-0 mb-3">Skills</h2>
          <p className="text-ink-2 m-0 max-w-xl">
            The craft fundamentals behind every piece above, plus the marketing skills that
            make design ship with a purpose.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <SkillGroup title="Graphic design" skills={GRAPHIC_DESIGN_SKILLS} />
          <SkillGroup title="Digital marketing" skills={DIGITAL_MARKETING_SKILLS} />
        </div>
      </div>
    </section>
  );
}
