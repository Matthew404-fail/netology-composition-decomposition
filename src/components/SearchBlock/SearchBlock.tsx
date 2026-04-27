import Logo from './Logo';
import SearchField from './SearchField';
import SearchFieldDescription from './SearchFieldDescription';
import SearchLinks from './SearchLinks';

/**
 * Отображение блока поиска
 */
const SearchBlock = () => {
  const descriptionExample = 'фаза луны сегодня';

  return (
    <div className="search-block">
      <Logo name="Яндекс" />
      <div className="search-field-wrapper">
        <SearchLinks />
        <SearchField />
        <SearchFieldDescription example={descriptionExample} />
      </div>
    </div>
  );
};

export default SearchBlock;
