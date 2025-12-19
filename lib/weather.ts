const API_URL_CURRENT = "https://api.weatherapi.com/v1/current.json";
const API_URL_FORECAST = "https://api.weatherapi.com/v1/forecast.json";
const API_KEY = "183c515c4bc6405e94e223957252401";

export async function getWeather(city: string) {
  const res = await fetch(
    `${API_URL_FORECAST}?key=${API_KEY}&q=${city}&days=3&aqi=no&alerts=no`
  );

  if (!res.ok) {
    throw new Error("City not found");
  }

  return res.json();
}
