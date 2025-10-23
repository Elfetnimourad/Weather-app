import { configureStore } from "@reduxjs/toolkit";
import weatherSlice from "./WeatherSlice";

export default configureStore({
  reducer: {
    weather: weatherSlice,
  },
});
