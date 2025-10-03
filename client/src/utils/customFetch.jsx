import axios from "axios";

const customFetch = axios.create({
  baseURL: "/api/v1",
  withCredentials: true, // if you use cookies
});

export default customFetch;
