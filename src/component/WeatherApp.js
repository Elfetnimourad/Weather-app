import React, { useEffect, useState } from "react";
import "./weatherApp.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "../WeatherSlice";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Grid } from "@mui/material";
import clear_Icon from "./Assets/clear.png";
import humide_Icon from "./Assets/humidity.png";
import wind_Icon from "./Assets/wind.png";
import cloud_Icon from "./Assets/cloud.png";
import rain_Icon from "./Assets/rain.png";
import snow_Icon from "./Assets/snow.png";
import drizzle_Icon from "./Assets/drizzle.png";

export const WeatherApp = () => {
  const dispatch = useDispatch();
  const [city, setCity] = useState("");
  const state = useSelector((state) => state.weather.weather);

  useEffect(() => {
    try {
      if (city?.trim() !== "") {
        dispatch(fetchWeather(city));
      }
    } catch (err) {
      console.log("err", err);
    }
  }, [city]);

  const imageComp = () => {
    if (state && state.weatherStatus) {
      const status = state.weatherStatus.toLowerCase();
      if (status === "clear") {
        return <img className="card-img weather-State" src={clear_Icon} alt="weather" />;
      } else if (status === "clouds") {
        return <img className="card-img weather-State" src={cloud_Icon} alt="weather" />;
      } else if (status === "rain") {
        return <img className="card-img weather-State" src={rain_Icon} alt="weather" />;
      } else if (status === "snow") {
        return <img className="card-img weather-State" src={snow_Icon} alt="weather" />;
      } else if (status === "drizzle") {
        return <img className="card-img weather-State" src={drizzle_Icon} alt="weather" />;
      }
    } else if (city.trim() === "") {
      return <img className="weather-State" alt="" />;
    }
  };

  return (
    <div className="weather-content">
      <div className="container">
        <div className="card">
          <Grid container>
            <Grid item xs={10}>
              <input
                type="text"
                className="form-control inputStyle"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </Grid>
            <Grid item xs={2}>
              <button className="btnStyle">
                <SearchRoundedIcon />
              </button>
            </Grid>
          </Grid>

          {imageComp()}

          <h1 className="text-center">
            {city && Math.floor(state?.weatherMain?.temp - 273)}°C
          </h1>
          <h2 className="text-center cityName">{state?.weatherName}</h2>

          <div className="here">
            <img className="card-img humidity-icon me-auto" src={humide_Icon} alt="" />
            <div>
              <h6>{state?.weatherMain?.humidity}%</h6>
              <h6>Humidity</h6>
            </div>
            <img className="card-img wind-icon" src={wind_Icon} alt="" />
            <div>
              <h6>{state?.speedWind}km/h</h6>
              <h6>Wind Speed</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
