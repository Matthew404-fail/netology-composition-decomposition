import DashBoard from './Dashboard/Dashboard';
import Advertsement from './Advertisement/Advertisement';
import NewsBlock from './NewsBlock/NewsBlock';
import SearchBlock from './SearchBlock/SearchBlock';

/**
 * Отображение главной страницы
 */
const YandexWebPage = () => {
  return (
    <div className="main-page-wrapper">
      <NewsBlock />
      <SearchBlock />
      <Advertsement
        type="BANNER"
        href="#"
        src="#"
        alt="Форсаж хоббс и шоу, в кино с 1 августа"
      />
      <DashBoard />
    </div>
  );
};

export default YandexWebPage;
