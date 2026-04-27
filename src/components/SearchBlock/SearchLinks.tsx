import { useMemo } from 'react';
import type { SearchLinkProps } from './SearchLink';
import SearchLink from './SearchLink';

/**
 * Отображение ссылок над полем ввода
 */
const SearchLinks = () => {
  const links = useMemo(
    (): SearchLinkProps[] => [
      { title: 'Видео', href: '#' },
      { title: 'Картинки', href: '#' },
      { title: 'Новости', href: '#' },
      { title: 'Карты', href: '#' },
      { title: 'Маркет', href: '#' },
      { title: 'Переводчик', href: '#' },
      { title: 'Эфир', href: '#' },
      { title: 'ещё', href: '#' },
    ],
    []
  );

  return (
    <div className="search-links">
      {links.map((link) => (
        <SearchLink key={link.title} title={link.title} href={link.href} />
      ))}
    </div>
  );
};

export default SearchLinks;
