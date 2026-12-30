interface SectionTitleProps {
  eyebrow: string;
  title: string;
}

function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div className="max-w-7xl mb-5">
      <p className="text-primary text-xs mb-5">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default SectionTitle;
