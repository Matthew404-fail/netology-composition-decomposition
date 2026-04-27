import type { NewsInfoType } from '../types';

type NewsTabProps = Omit<NewsInfoType, 'id'>;

/**
 * Заголовок новостного раздела
 */
const NewsTab = ({ href, title }: NewsTabProps) => {
  return (
    <a className="news-tab-title" href={href}>
      {title}
    </a>
  );
};

export default NewsTab;
