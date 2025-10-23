import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (city) => {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=37080b387b0944bca0ef672a03381bcb`
    );
    console.log(response.data);
    const weatherName = response?.data.name;
    const weatherMain = response.data?.main;
    // const temp = response?.main?.temp;
    // const humid = response?.main?.humidity;
    // const speed = response?.wind?.speed;
    const weatherStatus = response.data.weather[0].main;
    const speedWind = response.data.wind.speed;
    return {
      weatherName,
      weatherMain,
      weatherStatus,
      speedWind,
    };
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    result: "",
    weather: {},
  },
  reducers: {
    getData: (state, action) => {
      state.result = "changed";
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchWeather.pending, (state, action) => {
        console.log(state);
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.weather = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        console.log(state);
      });
  },
});
export const { getData } = weatherSlice.actions;

export default weatherSlice.reducer;
