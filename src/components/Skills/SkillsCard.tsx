import type { SkillsCardProps } from "../../types";

function SkillsCard({ name, icon: Icon, color }: SkillsCardProps) {
  return (
    <div className="fade-upwards info-card-hover flex flex-col items-center gap-3 rounded-xl bg-surface p-5">
      <Icon aria-hidden="true" size={40} style={{ color }} />
      <h3 className="text-base font-medium text-muted">{name}</h3>
    </div>
  );
}

export default SkillsCard;
