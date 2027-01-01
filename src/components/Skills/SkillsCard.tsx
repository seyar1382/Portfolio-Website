import type { SkillsCardProps } from "../../types";

function SkillsCard({ name, icon: Icon, color }: SkillsCardProps) {
  return (
    <div className="fade-upwards skill-card-hover  relative  overflow-hidden flex flex-col items-center gap-3 rounded-xl bg-surface p-5">
      <Icon
        className="z-10 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg hover:scale-105"
        aria-hidden="true"
        size={40}
        style={{ color }}
      />
      <h3 className="text-base z-10 font-medium text-muted">{name}</h3>
    </div>
  );
}

export default SkillsCard;
