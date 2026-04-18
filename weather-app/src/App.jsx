import Header from "./components/header/Header";
import WeatherBoard from "./components/weather/WeatherBoard";

import BgIamge from "./assets/body-bg.png";
import FavProvider from "./provider/FavProvider";
import LocationProvider from "./provider/LocationProvider";
import WeatherProvider from "./provider/WeatherProvider";

const App = () => {
  return (
    <LocationProvider>
      <WeatherProvider>
        <FavProvider>
          <div
            style={{ backgroundImage: `url(${BgIamge})` }}
            className={`bg-body text-light bg-no-repeat bg-cover font-Roboto h-screen grid place-items-center`}
          >
            <Header />
            <main>
              <section>
                <WeatherBoard />
              </section>
            </main>
          </div>
        </FavProvider>
      </WeatherProvider>
    </LocationProvider>
  );
};
export default App;
