import axios from "axios";

export const apiInstance = axios.create({
  baseURL: "https://jsearch.p.rapidapi.com/",
  headers: {
    "x-rapidapi-key": process.env.NEXT_PUBLIC_RAPID_API_KEY as string,
    "x-rapidapi-host": process.env.NEXT_PUBLIC_RAPID_API_HOST as string,
  },
});
