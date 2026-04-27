type SearchFieldDescriptionProps = {
  example: string;
};

/**
 * Отображение описания под полем ввода
 */
const SearchFieldDescription = ({ example }: SearchFieldDescriptionProps) => {
  return (
    <span className="search-field-description">
      Найдется всё. Например,{' '}
      <span className="search-field-description-example">{example}</span>
    </span>
  );
};

export default SearchFieldDescription;
