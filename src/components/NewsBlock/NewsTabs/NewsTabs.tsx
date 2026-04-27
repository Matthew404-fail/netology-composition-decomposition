import NewsTab from './NewsTab';
import type { NewsInfoType } from '../types';
import CurrentDate from '../CurrentDate';

type NewsTabsProps = {
  tabsDescription: NewsInfoType[];
};

/**
 * Отображение заголовков панели новостей и текущей даты
 */
const NewsTabs = ({ tabsDescription }: NewsTabsProps) => {
  return (
    <div className="news-tabs">
      {tabsDescription.map((tab) => (
        <NewsTab key={tab.id} href={tab.href} title={tab.title} />
      ))}

      <CurrentDate />
    </div>
  );
};

export default NewsTabs;
