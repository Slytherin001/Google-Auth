import api from "../../api/axios";
import {
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  SET_ACCESS_TOKEN,
  SET_LOADING,
  SET_USER,
} from "../types/authTypes";

// Login
export const login = (data) => async (dispatch) => {
  dispatch({ type: SET_LOADING, payload: true });
  try {
    await api.post("/user/signin", data); // signin sets refresh token in cookies
    const tokenRes = await api.get("/user/refresh-token"); // get new access token
    dispatch({ type: LOGIN_SUCCESS, payload: tokenRes.data.accessToken });
    const profileRes = await api.get("/user/profile", {
      headers: {
        Authorization: `Bearer ${tokenRes.data.accessToken}`,
      },
    });
    dispatch({ type: SET_USER, payload: profileRes.data });

    return { success: true }; // return for alert in component
  } catch (err) {
    const message = err.response?.data?.message || "Login failed";
    dispatch({ type: LOGIN_FAILURE, payload: message });
    return { success: false, message }; // return message
  } finally {
    dispatch({ type: SET_LOADING, payload: false });
  }
};

//Google Login and SignUp
// export const googleLogin = () => async (dispatch) => {
//   dispatch({ type: SET_LOADING, payload: true });
//   try {
//     const tokenRes = await api.get("/user/refresh-token");
//     dispatch({ type: LOGIN_SUCCESS, payload: tokenRes.data.accessToken });

//     const profileRes = await api.get("/user/profile", {
//       headers: {
//         Authorization: `Bearer ${tokenRes.data.accessToken}`,
//       },
//     });
//     dispatch({ type: SET_USER, payload: profileRes.data });
//     return { success: true };
//   } catch (error) {
//     dispatch({ type: LOGIN_FAILURE, payload: "Login failed" });
//     return { success: false, message };
//   } finally {
//     dispatch({ type: SET_LOADING, payload: false });
//   }
// };

//Google Login and SignUp
export const googleLogin = () => async (dispatch) => {
  dispatch({ type: SET_LOADING, payload: true });
  try {
    const tokenRes = await api.get("/user/refresh-token");
    dispatch({ type: LOGIN_SUCCESS, payload: tokenRes.data.accessToken });

    const profileRes = await api.get("/user/profile", {
      headers: {
        Authorization: `Bearer ${tokenRes.data.accessToken}`,
      },
    });
    dispatch({ type: SET_USER, payload: profileRes.data });
    return { success: true };
  } catch (error) {
    const message = error.response?.data?.message || "Google login failed";
    dispatch({ type: LOGIN_FAILURE, payload: message });
    return { success: false, message };
  } finally {
    dispatch({ type: SET_LOADING, payload: false });
  }
};

// Logout
export const logout = () => async (dispatch) => {
  try {
    await api.get("/user/logout");
  } catch (err) {
    console.error(err);
  }
  dispatch({ type: LOGOUT });
};

// Refresh token on app load
export const refreshAccessToken = () => async (dispatch) => {
  dispatch({ type: SET_LOADING, payload: true });
  try {
    const res = await api.get("/user/refresh-token");
    dispatch({ type: SET_ACCESS_TOKEN, payload: res.data.accessToken });
  } catch (err) {
    dispatch({ type: SET_ACCESS_TOKEN, payload: null });
  } finally {
    dispatch({ type: SET_LOADING, payload: false });
  }
};

export const checkAuth = () => async (dispatch) => {
  dispatch({ type: SET_LOADING, payload: true });

  try {
    const tokenRes = await api.get("/user/refresh-token");
    dispatch({ type: SET_ACCESS_TOKEN, payload: tokenRes.data.accessToken });

    const resp = await api.get("/user/profile", {
      headers: { Authorization: `Bearer ${tokenRes.data.accessToken}` },
    });
    dispatch({ type: SET_USER, payload: resp.data });
    return { success: true, user: resp.data };
  } catch (error) {
    dispatch({ type: LOGOUT });
    return { success: false };
  } finally {
    dispatch({ type: SET_LOADING, payload: false });
  }
};
