import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/reset-password", {
        email,
        otp,
        password,
      });

      alert("Password reset successful");

      navigate("/login");
    } catch (e) {
      setErr(
        e.response?.data?.message ||
        "Password reset failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card p-7 w-full max-w-md">
        <h1 className="text-2xl font-semibold">
          Reset Password
        </h1>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <input
            className="input"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            required
          />

          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New Password"
            required
          />

          {err && (
            <div className="text-red-500 text-sm">
              {err}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-full py-3"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}