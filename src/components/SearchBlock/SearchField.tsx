/**
 * Отображение поля ввода текста поиска
 */
const SearchField = () => {
  return (
    <div className="search-field">
      <input id="search-input" type="text" value={''} onChange={() => {}} />
      <button type="button" onClick={() => {}}>
        Найти
      </button>
    </div>
  );
};

export default SearchField;
