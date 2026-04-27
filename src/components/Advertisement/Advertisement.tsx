type AdvertisementViewType = 'BANNER' | 'CARD';

type AdvertisementProps = {
  type: AdvertisementViewType;
  href: string;
  src: string;
  alt: string;
  title?: string;
  description?: string;
};

/**
 * Рекламный блок
 */
const Advertsement = ({
  type,
  href,
  description,
  src,
  alt,
  title,
}: AdvertisementProps) => {
  if (type === 'BANNER') {
    return (
      <a className="ad-banner" href={href}>
        <img src={src} alt={alt} />
      </a>
    );
  }

  return (
    <div className="ad-card">
      <a className="ad-image" href={href}>
        <img src={src} alt={alt} />
      </a>
      <a href={href} className="ad-title">
        {title}
      </a>
      <span className="ad-description">{description}</span>
    </div>
  );
};

export default Advertsement;
