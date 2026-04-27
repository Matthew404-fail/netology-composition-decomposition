import { useMemo } from 'react';
import Advertsement from '../../Advertisement/Advertisement';
import Currency from '../Currency/Currency';
import type { CurrencyInfoType, NewsInfoType } from '../types';
import NewsLink from './NewsLink';

type NewsTabPanelProps = {
  news: NewsInfoType[];
};

/**
 * Контент новостного раздела
 */
const NewsTabPanel = ({ news }: NewsTabPanelProps) => {
  const currency = useMemo(
    (): CurrencyInfoType[] => [
      { value: '63,52', title: 'USD MOEX', delta: '+0,09' },
      { value: '70,86', title: 'EUR MOEX', delta: '+0,14' },
      { value: '64,90', title: 'НЕФТЬ', delta: '+1,63%' },
    ],
    []
  );

  return (
    <div className="news-tab-panel">
      <div className="news-wrapper">
        <div className="news">
          {news.map((newsItem) => (
            <NewsLink
              key={newsItem.id}
              href={newsItem.href}
              title={newsItem.title}
              src={newsItem.src}
              alt={newsItem.alt}
            />
          ))}
        </div>

        <Advertsement
          type="CARD"
          src="#"
          alt="alt"
          href="#"
          title="Работа над ошибками"
          description="Смотрите на Яндексе и запоминайте"
        />
      </div>
      <Currency currency={currency} />
    </div>
  );
};

export default NewsTabPanel;
