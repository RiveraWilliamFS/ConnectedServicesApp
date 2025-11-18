import * as functions from "firebase-functions";
import axios from "axios";

export const proxyWeather = functions.https.onRequest(async (req, res) => {
  try {
    const { lat, lon } = req.query;
    const apiKey = process.env.OPEN_WEATHER_KEY;
    if (!apiKey) {
      res.status(500).send("Missing OPEN_WEATHER_KEY");
      return;
    }

    const response = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: { lat, lon, units: "metric", appid: apiKey }
    });

    res.json(response.data);
  } catch (err: any) {
    console.error(err);
    res.status(500).send(err?.message ?? "Proxy error");
  }
});
