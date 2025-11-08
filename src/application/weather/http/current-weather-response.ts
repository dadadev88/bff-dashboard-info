export interface CurrentWeatherResponse {
  location: Location
  current: WeatherCurrent
}

export interface Location {
  name: string
  region: string
  country: string
  lat: number
  lon: number
  tz_id: string
  localtime_epoch: number
  localtime: string
}

export interface WeatherCurrent {
  temp_c: number
  temp_f: number
  is_day: number
  condition: WeatherCondition
  wind_kph: number
  humidity: number
}

export interface WeatherCondition {
  text: string
  icon: string
}