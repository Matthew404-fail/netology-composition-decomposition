import type { CurrencyInfoType } from '../types';

type CurrencyItemProps = CurrencyInfoType;

/**
 * Отображение валюты
 */
const CurrencyItem = ({ title, value, delta }: CurrencyItemProps) => {
  return (
    <span className="currency-item">
      {title} {value} <span className="currency-item-delta">{delta}</span>
    </span>
  );
};

export default CurrencyItem;
