import { CodeToText } from "./CodeToText.js";

export async function GetNagoyaWeather() {
  // 天気を取得して表示する非同期関数
  // 名古屋の現在の天気を取得するURL
  try {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=35.18&longitude=136.91&current_weather=true";
    // ① URLにデータをお願いする（返事を待つ）
    const response = await fetch(url);
    // ② 返ってきたデータをJSONとして取り出す（これも待つ）
    const data = await response.json();
    // ③ 必要な値を取り出す（オブジェクトのプロパティアクセス！）
    const temp = data.current_weather.temperature;
    const code = data.current_weather.weathercode;
    //自作ライブラリで数字から文字に変化
    const weather = CodeToText(code);
    // ④ DOMに表示する
    document.getElementById("temp").textContent = ` ${weather} / 気温:${temp}℃ `;
  } catch (error) {
    console.error("天気の取得に失敗しました", error);
  }
}
