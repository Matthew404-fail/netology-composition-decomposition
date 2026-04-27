import { useMemo } from 'react';
import Weather, { type WeatherProps } from './widgets/Weather';
import Widget from './widgets/Widget';
import type { VisitedLinkInfoType } from './widgets/VisitedLink';
import VisitedLink from './widgets/VisitedLink';
import type { BroadcastLinkInfoType } from './widgets/BroadcastLink';
import BroadcastLink from './widgets/BroadcastLink';

/**
 * Дашборд
 */
const DashBoard = () => {
  const weather = useMemo(
    (): WeatherProps => ({
      currentTemperature: '+17',
      morningTemperature: '+17',
      afternoonTemperature: '+20',
    }),
    []
  );

  const visitedLinks = useMemo(
    (): VisitedLinkInfoType[] => [
      {
        id: 'visited-link-0',
        title: 'Недвижимость',
        description: 'о сталинках',
        href: '#',
      },
      {
        id: 'visited-link-1',
        title: 'Маркет',
        description: 'люстры и светильники',
        href: '#',
      },
      {
        id: 'visited-link-2',
        title: 'Авто.ру',
        description: 'привод 4х4 до 500 000',
        href: '#',
      },
    ],
    []
  );

  const tvProgramItems = useMemo(
    (): BroadcastLinkInfoType[] => [
      {
        id: 'tv-program-0',
        time: '02:00',
        title: 'ТНТ. Best',
        description: 'ТНТ International',
        href: '#',
      },
      {
        id: 'tv-program-1',
        time: '02:15',
        title: 'Джинглики',
        description: 'Карусель INT',
        href: '#',
      },
      {
        id: 'tv-program-2',
        time: '02:25',
        title: 'Наедине со всеми',
        description: 'Первый',
        href: '#',
      },
    ],
    []
  );

  const broadcastItems = useMemo(
    (): BroadcastLinkInfoType[] => [
      {
        id: 'broadcast-0',
        title: 'Управление как искусство',
        description: 'Успех',
        href: '#',
        src: 'src/assets/player.png',
        alt: '',
      },
      {
        id: 'broadcast-1',
        title: 'Ночь. Мир в это время',
        description: 'earthTV',
        href: '#',
        src: 'src/assets/player.png',
        alt: '',
      },
      {
        id: 'broadcast-2',
        title: 'Андрей вознесенский',
        description: 'Совершенно секретно',
        href: '#',
        src: 'src/assets/player.png',
        alt: '',
      },
    ],
    []
  );

  const tvProgramContent = useMemo(
    () => (
      <a className="tv-program-button" href="#">
        Эфир
      </a>
    ),
    []
  );

  return (
    <div className="dashboard">
      <div className="dashboard-column">
        <Widget title="Погода" href="#">
          <Weather
            currentTemperature={weather.currentTemperature}
            morningTemperature={weather.morningTemperature}
            afternoonTemperature={weather.afternoonTemperature}
          />
        </Widget>
        <Widget title="Посещаемое" href="#">
          {visitedLinks.map((link) => (
            <VisitedLink
              key={link.id}
              href={link.href}
              title={link.title}
              description={link.description}
            />
          ))}
        </Widget>
      </div>
      <div className="dashboard-column">
        <Widget title="Карта Германии" href="#">
          <span>Расписания</span>
        </Widget>
        <Widget
          title="Телепрограмма"
          href="#"
          additionalHeaderContent={tvProgramContent}
        >
          {tvProgramItems.map((tvProgram) => (
            <BroadcastLink {...tvProgram} key={tvProgram.id} />
          ))}
        </Widget>
      </div>
      <div className="dashboard-column">
        <Widget title="Эфир" href="#">
          {broadcastItems.map((broadcast) => (
            <BroadcastLink {...broadcast} key={broadcast.id} />
          ))}
        </Widget>
      </div>
    </div>
  );
};

export default DashBoard;
