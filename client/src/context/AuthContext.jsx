// import React, { createContext, useContext, useState, useEffect } from "react";
// import api from "../api/axios";

// const AuthContext = createContext();

// export const useAuth = () => useContext(AuthContext);

// // Temporary holders for accessToken (in-memory storage)
// let accessTokenMemory = null;
// export const getAccessToken = () => accessTokenMemory;
// export const setAccessToken = (token) => {
//   accessTokenMemory = token;
// };

// export const AuthProvider = ({ children }) => {
//   const [accessToken, setAccessTokenState] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Update state + memory
//   const updateAccessToken = (token) => {
//     setAccessTokenState(token);
//     setAccessToken(token);
//   };

//   // On first load → try to refresh token
//   useEffect(() => {
//     const refreshAccessToken = async () => {
//       try {
//         const res = await api.get("/user/refresh-token");
//         updateAccessToken(res.data.accessToken);
//       } catch (err) {
//         console.error("Refresh failed", err.response?.data || err.message);
//         updateAccessToken(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     refreshAccessToken();
//   }, []);

//   const login = async (data) => {
//     await api.post("/user/signin", data);
//     const res = await api.get("/user/refresh-token");
//     updateAccessToken(res.data.accessToken);
//   };

//   const logout = async () => {
//     await api.get("/user/logout");
//     updateAccessToken(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{ accessToken, login, logout, loading, api }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };













