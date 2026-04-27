export type SearchLinkProps = {
  href: string;
  title: string;
};

/**
 * Ссылка над полем ввода
 */
const SearchLink = ({ href, title }: SearchLinkProps) => {
  return (
    <a className="search-link" href={href}>
      {title}
    </a>
  );
};

export default SearchLink;
