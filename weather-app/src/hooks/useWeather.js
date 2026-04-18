import { useContext, useEffect, useState } from "react";
import { LocationContext } from "../context/contexts";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState({
    location: "",
    climate: "",
    temp: "",
    maxTemp: "",
    minTemp: "",
    humidity: "",
    cloud: "",
    wind: "",
    time: "",
    longitude: "",
    latitude: "",
    icon: "",
    description: "",
  });

  const [loading, setLoading] = useState({
    state: false,
    message: "",
  });

  const [error, setError] = useState(null);

  const { selectedLocation } = useContext(LocationContext);

  useEffect(() => {
    const fetchWeatherData = async (latitude, longitude) => {
      try {
        setLoading((prev) => ({
          ...prev,
          state: true,
          message: "Loaidng Weather Data...",
        }));
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
          throw new Error(
            `Fetching Weather Data Failed... [${response.status}]`
          );
        }
        const data = await response.json();
        const requiredData = {
          location: data?.name,
          climate: data?.weather[0]?.main,
          temp: data?.main?.temp,
          maxTemp: data?.main?.temp_max,
          minTemp: data?.main?.temp_min,
          humidity: data?.main?.humidity,
          cloud: data?.clouds?.all,
          wind: data?.wind?.speed,
          time: data?.dt,
          longitude: data?.coord?.lon,
          latitude: data?.coord?.lat,
          icon: data?.weather[0]?.icon,
          description: data?.weather[0]?.description,
        };
        setWeatherData((prev) => ({ ...prev, ...requiredData }));
      } catch (error) {
        setError(error);
      } finally {
        setLoading({
          state: false,
          message: "",
        });
      }
    };
    setLoading((prev) => ({
      ...prev,
      state: true,
      message: "Finding Location...",
    }));

    if (selectedLocation.latitude && selectedLocation.longitude) {
      fetchWeatherData(selectedLocation.latitude, selectedLocation.longitude);
    } else {
      navigator.geolocation.getCurrentPosition((position) =>
        fetchWeatherData(position.coords.latitude, position.coords.longitude)
      );
    }
  }, [selectedLocation.latitude, selectedLocation.longitude]);

  return {
    weatherData,
    error,
    loading,
  };
};
