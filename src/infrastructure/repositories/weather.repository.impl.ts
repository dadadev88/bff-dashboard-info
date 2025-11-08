import { Weather } from "../../domain/weather/weather.entity";
import { WeatherRepository } from "../../domain/weather/weather.repository";
import { WeatherMapper } from "../../application/weather/weather.mapper";
import { CurrentWeatherResponse } from "../../application/weather/http/current-weather-response";

export class WeatherRepositoryImpl implements WeatherRepository {

  async getWeatherByCity(city: string): Promise<Weather | null> {
    try {
      const queryStr = `key=${process.env.WEATHER_API_KEY}&q=${city}`;
      const url = `${process.env.WEATHER_API_URL}/current.json?${queryStr}`;
      const response = await fetch(url);
      const data = await response.json() as CurrentWeatherResponse;
      return WeatherMapper.toDomain(data);
    } catch (error) {
      console.error(error);
      return null;
    }
  }
}
