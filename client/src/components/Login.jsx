import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/actions/authActions";
import { useNavigate, useLocation } from "react-router-dom";
import GoogleLogin from "./GoogleLogin";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [googleError, setGoogleError] = useState("");
  const [showError, setShowError] = useState("");
  const dispatch = useDispatch();
  const { error, loading } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const errMsg = params.get("error");
    if (errMsg) {
      setGoogleError(errMsg);

      // clear error after 10 seconds
      const timer = setTimeout(() => {
        setGoogleError("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [location]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch({ type: "LOGIN_FAILURE", payload: null });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login(formData));
    if (result.success) {
      navigate("/profile");
    }
  };

  return (
    <div className="flex flex-col gap-3 p-4 w-80 mx-auto">
      {/* Normal login error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Google login error */}
      {googleError && <p style={{ color: "red" }}>{googleError}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-500 cursor-pointer text-white p-2 rounded"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      <GoogleLogin />
    </div>
  );
};

export default Login;
