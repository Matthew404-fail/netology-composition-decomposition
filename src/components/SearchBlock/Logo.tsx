type LogoProps = {
  name: string;
};

/**
 * Отображение логотипа
 */
const Logo = ({ name }: LogoProps) => {
  return <h1 className="logo">{name}</h1>;
};

export default Logo;
