"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { validateEmail, validatePassword } from "@/utils/validators";
import { useAuth } from "@/hooks/useAuth";

export default function Signup() {
  const router = useRouter();
  const { loginWithOtp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [debugOtp, setDebugOtp] = useState("");
  const [error, setError] = useState<string|null>(null);
  const [emailError, setEmailError] = useState<string|null>(null);
  const [passwordError, setPasswordError] = useState<string|null>(null);
  const [loading, setLoading] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (emailError) setEmailError(null);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (passwordError) setPasswordError(null);
  };

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setEmailError(null);
    setPasswordError(null);

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email");
      return;
    }

    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 6 characters with one uppercase letter and one number");
      return;
    }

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
              <div style={{ width: "100%" }}>
                <input
                  value={email}
                  onChange={handleEmailChange}
                  className="input"
                  placeholder="Email"
                  disabled={loading}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    borderColor: emailError ? "#ef4444" : undefined,
                    borderWidth: emailError ? "2px" : undefined,
                    outline: emailError ? "none" : undefined
                  }}
                />
                {emailError && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "14px",
                    marginTop: "4px",
                    marginLeft: "2px"
                  }}>
                    {emailError}
                  </div>
                )}
              </div>
              <div>
                <div style={{ position: "relative", width: "100%" }}>
                  <input
                    value={password}
                    onChange={handlePasswordChange}
                    className="input"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    disabled={loading}
                    style={{
                      paddingRight: "40px",
                      width: "100%",
                      boxSizing: "border-box",
                      borderColor: passwordError ? "#ef4444" : undefined,
                      borderWidth: passwordError ? "2px" : undefined,
                      outline: passwordError ? "none" : undefined
                    }}
                  />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "2px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 10
                  }}
                  disabled={loading}
                >
                  <Image
                    src="/show-password.png"
                    alt={showPassword ? "Hide password" : "Show password"}
                    width={16}
                    height={8}
                    style={{
                      opacity: showPassword ? 0.5 : 1,
                      filter: showPassword ? "grayscale(100%)" : "none"
                    }}
                  />
                </button>
                </div>
                {passwordError && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "14px",
                    marginTop: "4px",
                    marginLeft: "2px"
                  }}>
                    {passwordError}
                  </div>
                )}
              </div>
              <div style={{
                fontSize: "14px",
                color: "#6b7280",
                marginTop: "8px",
                marginBottom: "4px"
              }}>
                <div style={{ fontWeight: "500", marginBottom: "4px" }}>Password requirements:</div>
                <ul style={{
                  margin: 0,
                  paddingLeft: "16px",
                  listStyle: "disc"
                }}>
                  <li style={{
                    marginBottom: "2px"
                  }}>
                    At least 6 characters
                  </li>
                  <li style={{
                    marginBottom: "2px"
                  }}>
                    At least one uppercase letter
                  </li>
                  <li>
                    At least one number
                  </li>
                </ul>
              </div>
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
      </div>
    </div>
  );
}
