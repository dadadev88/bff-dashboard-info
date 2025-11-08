import { Weather } from './weather.entity';

export interface WeatherRepository {
  getWeatherByCity(city: string): Promise<Weather | null>;
}
