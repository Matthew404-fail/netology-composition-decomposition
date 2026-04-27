import type { NewsInfoType } from '../types';

type NewsLinkProps = Omit<NewsInfoType, 'id'>;

/**
 * Отображение новости
 */
const NewsLink = ({ href, title, src, alt }: NewsLinkProps) => {
  return (
    <a href={href} className="news-link">
      {src && <img src={src} alt={alt} />}
      {title}
    </a>
  );
};

export default NewsLink;
