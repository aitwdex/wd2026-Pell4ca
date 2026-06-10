import { GetNagoyaWeather } from "./Components/GetNagoyaWeather.js";
import { GetTokyoWeather } from "./Components/GetTokyoWeather.js";

// ボタンを押したらGetNagoyaWeatherライブラリから天気を取りに行く
document.getElementById("NagoyaBtn").addEventListener("click", () => {
  GetNagoyaWeather();
});

document.getElementById("TokyoBtn").addEventListener("click", () => {
  GetTokyoWeather();
})