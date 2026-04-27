import type { CurrencyInfoType } from '../types';
import CurrencyItem from './CurrencyItem';

type CurrencyProps = {
  currency: CurrencyInfoType[];
};

/**
 * Отображение валют
 */
const Currency = ({ currency }: CurrencyProps) => {
  return (
    <div className="currency-wrapper">
      {currency.map((currencyItem) => (
        <CurrencyItem
          key={currencyItem.title}
          value={currencyItem.value}
          title={currencyItem.title}
          delta={currencyItem.delta}
        />
      ))}
      <a className="currency-link" href="#">
        ...
      </a>
    </div>
  );
};

export default Currency;
