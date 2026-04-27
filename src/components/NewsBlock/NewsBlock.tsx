import { useMemo } from 'react';
import NewsTabs from './NewsTabs/NewsTabs';
import type { NewsInfoType } from './types';
import NewsTabPanel from './NewsTabs/NewsTabPanel';

/**
 * Блок новостей
 */
const NewsBlock = () => {
  const tabsDescpition = useMemo(
    (): NewsInfoType[] => [
      { id: 'news-tab-0', title: 'Сейчас в СМИ', href: '#' },
      { id: 'news-tab-1', title: 'В Германии', href: '#' },
      { id: 'news-tab-2', title: 'Рекомендуем', href: '#' },
    ],
    []
  );

  const news = useMemo(
    (): NewsInfoType[] => [
      {
        id: 'news-link-0',
        title: 'Путин упростил получение автомобильных номеров',
        href: '#',
        src: 'https://avatars.dzeninfra.ru/get-ynews-logo/135513/1002-1544074003449-square/logo-square',
        alt: 'РИА',
      },
      {
        id: 'news-link-1',
        title: 'В команде Зеленского раскрыли план реформ на Украине',
        href: '#',
        src: 'https://avatars.dzeninfra.ru/get-ynews-logo/135513/1002-1544074003449-square/logo-square',
        alt: 'РИА',
      },
      {
        id: 'news-link-2',
        title:
          '"Турпомощь" прокомментировала гибель десятков россиян в Анталье',
        href: '#',
        src: 'https://avatars.dzeninfra.ru/get-ynews-logo/271828/1116-1718714036070-square/logo-square',
        alt: 'РИА',
      },
      {
        id: 'news-link-3',
        title: 'Суд закрыл дело Демпартии США против России',
        href: '#',
        src: 'https://avatars.dzeninfra.ru/get-ynews-logo/271828/1048-1697109461569-square/logo-square',
        alt: 'РИА',
      },
      {
        id: 'news-link-4',
        title: 'На Украине призвали создать ракеты для удара по Москве',
        href: '#',
        src: 'https://avatars.dzeninfra.ru/get-ynews-logo/41096/1040-1640775230584-square/logo-square',
        alt: 'РИА',
      },
    ],
    []
  );

  return (
    <div className="news-block">
      <NewsTabs tabsDescription={tabsDescpition} />
      <NewsTabPanel news={news} />
    </div>
  );
};

export default NewsBlock;
