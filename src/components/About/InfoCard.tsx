import type { Info } from "../../types";

function InfoCard({ title, description, icon: Icon, color }: Info) {
  return (
    <article className="p-2.5 md:p-5 rounded-xl info-card-hover fade-upwards bg-surface">
      <div className="flex items-center gap-2 mb-2">
        <div className={`${color.background} p-2 rounded-md`}>
          <Icon className={color.text} />
        </div>
        <h3 className="text-xl">{title}</h3>
      </div>
      <p className="text-muted">{description}</p>
    </article>
  );
}

export default InfoCard;
