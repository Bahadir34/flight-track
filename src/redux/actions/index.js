import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";
import params from "../../utils/constants";

// tr uzerindeki ucus verilerini getirir
const getFlights = createAsyncThunk("flights/getFlights", async () => {
  const res = await api.get("/flights/list-in-boundary", { params });

  const formattedData = res.data.aircraft.map((i) => ({
    flightId: i[0],
    callsign: i[1],
    lat: i[2],
    lon: i[3],
    direction: i[4],
    altitude: i[5],
    speed: i[6],
  }));

  // payloadi return et
  return formattedData;
});

// bir ucusun detay verilerini getirir
const getDetails = createAsyncThunk("detail/getDetails", async (flightId) => {
  const res = await api.get(`/flights/detail`, {
    params: { flight: flightId },
  });

  return res.data;
});

export { getFlights, getDetails };
