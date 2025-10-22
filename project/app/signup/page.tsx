"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { validateEmail, validatePassword } from "@/utils/validators";
import { useAuth } from "@/hooks/useAuth";

export default function Signup() {
  const router = useRouter();
  const { loginWithOtp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [debugOtp, setDebugOtp] = useState("");
  const [error, setError] = useState<string|null>(null);
  const [loading, setLoading] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email)) return setError("Enter a valid email");
    if (!validatePassword(password)) return setError("Password must be 6+ characters");

    try {
      setLoading(true);

      if (!otpSent) {
        const result = await loginWithOtp(email);
        if (result.success && result.step === "otp-sent") {
          setOtpSent(true);
          setDebugOtp(result.otp || "");
          setError(null);
        } else {
          setError(result.error || "Failed to send OTP");
        }
      } else {
        if (!otp) return setError("Please enter the OTP code");

        const result = await loginWithOtp(email, otp);

        if (result.success) {
          router.push("/dashboard");
        } else {
          setError(result.error || "Invalid OTP");
        }
      }
    } catch {
      setError("Unable to process request");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: "32px auto" }}>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>
          {otpSent ? "Enter OTP Code" : "Create account"}
        </h2>
        <form
          className="form"
          onSubmit={handleCreate}
          style={{ marginTop: 14 }}
        >
          {!otpSent ? (
            <>
              <input
                value={email}
                onChange={e=>setEmail(e.target.value)}
                className="input"
                placeholder="Email"
                disabled={loading}
              />
              <input
                value={password}
                onChange={e=>setPassword(e.target.value)}
                className="input"
                type="password"
                placeholder="Password"
                disabled={loading}
              />
            </>
          ) : (
            <>
              <div className="text-secondary" style={{ marginBottom: 12 }}>
                Enter the OTP code sent to <strong>{email}</strong>
              </div>
              {debugOtp && (
                <div style={{
                  background: "#f0f9ff",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  marginBottom: "12px",
                  fontSize: "14px",
                  border: "1px solid #0ea5e9"
                }}>
                  <span style={{fontWeight:"bold"}}>Dev Mode:</span>{" "}
                  Your OTP is{" "}
                  <code>{debugOtp}</code>
                  <br />
                  <span style={{fontSize: "12px", opacity: 0.8}}>
                    Your code will expire in 5 minutes
                  </span>
                </div>
              )}
              <input
                value={otp}
                onChange={e=>setOtp(e.target.value)}
                className="input"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                disabled={loading}
              />
            </>
          )}
          {error && <div className="error">{error}</div>}
          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Processing…" : otpSent ? "Verify OTP & Sign In" : "Create Account & Send OTP"}
          </button>
        </form>
        {otpSent && (
          <button
            onClick={() => {
              setOtpSent(false);
              setOtp("");
              setDebugOtp("");
              setError(null);
            }}
            className="btn btn-ghost"
            style={{ width: "100%", marginTop: 8 }}
          >
            Back to Email & Password
          </button>
        )}
        {!otpSent && (
          <div style={{ marginTop: 12 }} className="text-secondary">
            Already have an account? <a href="/login">Sign in</a>
          </div>
        )}
      </div>
    </div>
  );
}
