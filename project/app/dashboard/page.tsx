"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex-center" style={{ minHeight: "60vh" }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
      <div className="card">
        <h1 style={{ marginTop: 0, marginBottom: 16 }}>
          Welcome, {user.email}!
        </h1>
        <div style={{
          background: "#f8fafc",
          padding: "16px",
          borderRadius: "8px",
          marginBottom: "24px",
          textAlign: "left"
        }}>
          <h3 style={{ marginTop: 0, marginBottom: 12 }}>Your Account Info:</h3>
          <p style={{ margin: "4px 0" }}>
            <strong>Email:</strong> {user.email}
          </p>
          <p style={{ margin: "4px 0" }}>
            <strong>Access Level:</strong> {user.role === "readwrite" ? "Read/write user" : "Read-only user"}
          </p>
        </div>
        <button
          onClick={logout}
          className="btn btn-white"
          style={{ width: "100%" }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}