import { WeatherRepositoryImpl } from './weather.repository.impl';
import { CurrentWeatherResponse, Location, WeatherCurrent } from '../../application/weather/http/current-weather-response';
import { Weather } from '../../domain/weather/weather.entity';

describe('WeatherRepositoryImpl', () => {
  let weatherRepository: WeatherRepositoryImpl;

  beforeEach(() => {
    weatherRepository = new WeatherRepositoryImpl();
    jest.spyOn(global, 'fetch').mockClear();
  });

  it('should return a weather entity on successful fetch', async () => {
    const mockLocation: Location = {
      name: 'Santiago',
      country: 'Chile',
    } as Location;

    const mockCurrent: WeatherCurrent = {
      temp_c: 25,
      condition: {
        text: 'Sunny',
        icon: '//cdn.weatherapi.com/weather/64x64/day/113.png',
      },
      humidity: 50,
      wind_kph: 10,
    } as WeatherCurrent;

    const mockApiResponse: CurrentWeatherResponse = {
      location: mockLocation,
      current: mockCurrent,
    };

    const expectedWeather: Weather = {
      city: 'Santiago',
      country: 'Chile',
      temperature: 25,
      condition: 'Sunny',
      icon: 'https://cdn.weatherapi.com/weather/64x64/day/113.png',
      humidity: 50,
      windSpeed: 10,
    };

    (fetch as jest.Mock).mockResolvedValue({
      json: jest.fn().mockResolvedValue(mockApiResponse),
    });

    const result = await weatherRepository.getWeatherByCity('Santiago');

    expect(result).toEqual(expectedWeather);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should return null when fetch fails', async () => {
    (fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

    const result = await weatherRepository.getWeatherByCity('Santiago');

    expect(result).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
