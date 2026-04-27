export type BroadcastLinkInfoType = {
  id: string;
  title: string;
  description: string;
  href: string;
  time?: string;
  src?: string;
  alt?: string;
};

type BroadcastLinkProps = Omit<BroadcastLinkInfoType, 'id'>;

/**
 * Отображение ссылки на тв-программу или эфир
 */
const BroadcastLink = ({
  href,
  title,
  description,
  time,
  src,
  alt,
}: BroadcastLinkProps) => {
  return (
    <a href={href} className="broadcast-link">
      {time && <span className="broadcast-time">{time}</span>}
      {src && <img className="broadcast-icon" src={src} alt={alt} />}
      <span className="broadcast-title">{title}</span>
      <span className="broadcast-description">{description}</span>
    </a>
  );
};

export default BroadcastLink;
