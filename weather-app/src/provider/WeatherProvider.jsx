import { WeatherContext } from "../context/contexts";
import { useWeather } from "../hooks/hooks";

const WeatherProvider = ({ children }) => {
  const { error, loading, weatherData } = useWeather();
  return (
    <WeatherContext value={{ error, loading, weatherData }}>
      {children}
    </WeatherContext>
  );
};
export default WeatherProvider;
