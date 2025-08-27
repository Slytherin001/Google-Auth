import axios from "axios";
import store from "../redux/store";
import { SET_ACCESS_TOKEN, LOGOUT } from "../redux/types/authTypes";

const api = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  withCredentials: true,
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/user/refresh-token")
    ) {
      originalRequest._retry = true;
      try {
        const tokenRes = await api.get("/user/refresh-token");
        store.dispatch({
          type: SET_ACCESS_TOKEN,
          payload: tokenRes.data.accessToken,
        });
        originalRequest.headers[
          "Authorization"
        ] = `Bearer ${tokenRes.data.accessToken}`;
        return api(originalRequest);
      } catch (err) {
        store.dispatch({ type: LOGOUT });
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
