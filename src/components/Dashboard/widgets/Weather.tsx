export type WeatherProps = {
  currentTemperature: string;
  morningTemperature: string;
  afternoonTemperature: string;
};

/**
 * Отображение погоды
 */
const Weather = ({
  currentTemperature,
  afternoonTemperature,
  morningTemperature,
}: WeatherProps) => {
  return (
    <div className="weather">
      <span className="current-weather">{currentTemperature}</span>

      <div className="detail-weather">
        <span className="">
          Утром {morningTemperature}, днем {afternoonTemperature}
        </span>
      </div>
    </div>
  );
};

export default Weather;
