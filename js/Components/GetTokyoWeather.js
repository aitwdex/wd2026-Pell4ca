import { CodeToText } from "./CodeToText.js";

export async function GetTokyoWeather() {
  try {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=35.6895&longitude=139.6917&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTokyo";

    // ① URLにデータをお願いする（返事を待つ）
    const response = await fetch(url);

    // ② 返ってきたデータをJSONとして取り出す（これも待つ）
    const data = await response.json();

    // ③ 必要な値を取り出す（オブジェクトのプロパティアクセス！）
    console.log(data);
    const temp = data.current.temperature_2m;
    const code = data.current.weather_code;

    //自作ライブラリで数字から文字に変化
    const weather = CodeToText(code);

    // ④ DOMに表示する
    document.getElementById("temp").textContent =
      ` ${weather} / 気温:${temp}℃ `;
  } catch (error) {
    console.log("天気の取得に失敗しました", error);
  }
}
