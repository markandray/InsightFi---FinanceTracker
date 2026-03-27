import axios from "axios";

const BASE_URL = "https://api.exchangerate-api.com/v4/latest/INR";

export async function fetchExchangeRates() {
  const response = await axios.get(BASE_URL);
  return response.data.rates;
}