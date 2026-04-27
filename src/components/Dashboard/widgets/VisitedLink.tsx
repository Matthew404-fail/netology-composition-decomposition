export type VisitedLinkInfoType = {
  id: string;
  href: string;
  title: string;
  description: string;
};

type VisitedLinkProps = Omit<VisitedLinkInfoType, 'id'>;

/**
 * Отображение ссылки из раздела "Посещаемое"
 */
const VisitedLink = ({ description, href, title }: VisitedLinkProps) => {
  return (
    <a className="visited-link" href={href}>
      <span className="visited-link-title">{title}</span>
      <span className="visited-link-separator"> – </span>
      <span className="visited-link-description">{description}</span>
    </a>
  );
};

export default VisitedLink;
