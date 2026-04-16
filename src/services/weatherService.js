import { API_KEY, BASE_URL } from "../constants/api";

export const fetchWeatherByCity = async (city, unit) => {
     const response = await fetch(
          `${BASE_URL}?q=${city}&appid=${API_KEY}&units=${unit}`
     );

     return response.json();
};

export const fetchWeatherByCoords = async (lat, lon, unit) => {
     const response = await fetch(
          `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
     );

     return response.json();
};