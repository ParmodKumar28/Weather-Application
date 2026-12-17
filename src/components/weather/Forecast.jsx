import CurrentConditions from "./CurrentConditions";
import DailyForecast from "./DailyForecast";
import HourlyForecast from "./HourlyForecast";
import WeatherDetails from "./WeatherDetails";

export default function Forecast({ weather }) {
  return (
    <div className="grid grid-cols-1 gap-3">
      <CurrentConditions weather={weather} />
      <HourlyForecast hours={weather.hours} />
      <div className="grid gap-3 lg:grid-cols-[3fr_2fr]">
        <DailyForecast days={weather.days} />
        <WeatherDetails weather={weather} />
      </div>
    </div>
  );
}
