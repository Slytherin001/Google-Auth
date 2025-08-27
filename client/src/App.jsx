import React, { useEffect } from "react";
// import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Profile from "./components/Profile";
import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./redux/actions/authActions";

const App = () => {
  const dispatch = useDispatch();
  const { error,loading } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkAuth()); 
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
