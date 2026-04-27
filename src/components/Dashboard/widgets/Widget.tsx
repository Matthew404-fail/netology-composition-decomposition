import type { ReactNode } from 'react';

type WidgetProps = {
  title: string;
  href: string;
  additionalHeaderContent?: ReactNode;
  children: ReactNode;
};

/**
 * Отображение контейнера с заголовком
 */
const Widget = ({
  title,
  children,
  href,
  additionalHeaderContent,
}: WidgetProps) => {
  return (
    <div className="widget">
      <div className="widget-header">
        <a className="widget-title" href={href}>
          {title}
        </a>
        {additionalHeaderContent}
      </div>
      <div className="widget-content">{children}</div>
    </div>
  );
};

export default Widget;
