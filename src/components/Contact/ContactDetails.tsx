import type { ContactDetailsProps } from "../../types";

function ContactDetails({
  url,
  ariaLabel,
  icon: Icon,
  label,
}: ContactDetailsProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="group flex items-center gap-1 text-muted hover:text-text transition-colors duration-300 focus-outline md:text-lg lg:text-xl"
    >
      <Icon aria-hidden={true} className="inline-block text-primary" />
      {label}
    </a>
  );
}

export default ContactDetails;
