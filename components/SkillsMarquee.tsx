import Icon from "@/components/Icon";
import { SKILL_CATEGORIES } from "@/lib/skills";

export default function SkillsMarquee() {
  const icons = SKILL_CATEGORIES.flatMap((category) =>
    category.skills.flatMap((skill) =>
      skill.icon
        ? [
            {
              name: skill.name,
              icon: skill.icon,
              iconInvert: skill.iconInvert ?? false,
            },
          ]
        : [],
    ),
  );

  const track = [...icons, ...icons];

  return (
    <div aria-hidden="true" className="marquee-mask overflow-hidden py-8">
      <div className="animate-marquee flex w-max items-center gap-14 pr-14">
        {track.map((skill, index) => (
          <Icon
            key={`${skill.name}-${index}`}
            src={skill.icon}
            title={skill.name}
            size={40}
            invert={skill.iconInvert}
            className="h-10 w-10 opacity-70 transition-opacity hover:opacity-100"
          />
        ))}
      </div>
    </div>
  );
}
