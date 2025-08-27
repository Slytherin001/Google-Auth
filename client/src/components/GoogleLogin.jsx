import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

const GoogleLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const apiUrl = import.meta.env.VITE_API_URL;
  const handleGoogleLogin = () => {
    setIsLoading(true);
    try {
      const googleLoginUrl = `${apiUrl}/user/google`;
      window.location.href = googleLoginUrl; // Let backend handle redirect
    } catch (error) {
      navigate("/login")
      console.log(
        "Error while signing in with Google: ",
        error.response.data.message
      );
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={handleGoogleLogin}
        disabled={isLoading}
        className={`flex items-center justify-center gap-2 px-6 py-2 rounded-lg cursor-pointer border border-gray-300 bg-white shadow-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all`}
      >
        {isLoading ? (
          <div className="h-5 w-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <FcGoogle size={20} />
        )}
        <span>{isLoading ? "Signing in..." : "Sign in with Google"}</span>
      </button>
    </>
  );
};

export default GoogleLogin;


