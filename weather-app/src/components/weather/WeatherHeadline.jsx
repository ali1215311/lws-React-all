import { useContext } from "react";
import Pin from "../../assets/pin.svg";
import { WeatherContext } from "../../context/contexts";
import getFormatedDate from "../../utils/date-util";
import getWeatherIconSrc from "../../utils/weatherIcon";
const WeatherHeadline = () => {
  const { weatherData } = useContext(WeatherContext);
  const { climate, icon, temp, location, time } = weatherData;
  const iconSrc = getWeatherIconSrc(icon);

  return (
    <>
      <div>
        <div className="max-md:flex items-center justify-between md:-mt-10">
          <img src={iconSrc} alt={climate} />
          <div className="max-md:flex items-center max-md:space-x-4">
            <h1 className="text-[60px] lg:text-[80px] xl:text-[100px] leading-none md:mb-4">
              {Math.round(temp)}°
            </h1>
            <div className="flex items-center space-x-4 md:mb-4">
              <img src={Pin} />
              <h2 className="text-2xl lg:text-[50px]">{location}</h2>
            </div>
          </div>
        </div>
        <p className="text-sm lg:text-lg">
          {getFormatedDate(time, "time", false)} -{" "}
          {getFormatedDate(time, "date", false)}
        </p>
      </div>
    </>
  );
};
export default WeatherHeadline;
