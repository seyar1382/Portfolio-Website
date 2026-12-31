interface SectionTitleProps {
  eyebrow: string;
  title: string;
  eyebrowClassName?: string;
  titleClassName?: string;
}

function SectionTitle({
  eyebrow,
  title,
  eyebrowClassName,
  titleClassName,
}: SectionTitleProps) {
  return (
    <div className="max-w-7xl mb-5">
      <p className={`text-primary text-xs mb-5 ${eyebrowClassName}`}>
        {eyebrow}
      </p>
      <h2 className={titleClassName}>{title}</h2>
    </div>
  );
}

export default SectionTitle;
