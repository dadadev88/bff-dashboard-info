import { Weather } from "../../domain/weather/weather.entity";
import { CurrentWeatherResponse } from "./http/current-weather-response";

export class WeatherMapper {
  static toDomain(weather: CurrentWeatherResponse): Weather {
    return {
      city: weather.location.name,
      country: weather.location.country,
      temperature: weather.current.temp_c,
      condition: weather.current.condition.text,
      icon: 'https:' + weather.current.condition.icon,
      humidity: weather.current.humidity,
      windSpeed: weather.current.wind_kph
    };
  }
}
