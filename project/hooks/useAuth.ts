"use client";

import { useSession, signOut, signIn } from "next-auth/react";

export type User = {
  email: string;
  role: "readonly" | "readwrite"
} | null;

export function useAuth() {
  const { data: session, status } = useSession();

  const user: User = session?.user ? {
    email: session.user.email!,
    role: (session.user as { role?: "readonly" | "readwrite" }).role || "readonly"
  } : null;

  const logout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  const loginWithOtp = async (email: string, otp?: string) => {
    if (!otp) {
      try {
        const result = await signIn("otp-login", {
          email,
          step: "request-otp",
          redirect: false,
        });

        if (result?.error?.startsWith("OTP_SENT:")) {
          const otpCode = result.error.split(":")[1];
          return { success: true, otp: otpCode, step: "otp-sent" };
        }

        throw new Error("Failed to send OTP");
      } catch {
        return { success: false, error: "Failed to send OTP" };
      }
    } else {
      const result = await signIn("otp-login", {
        email,
        otp,
        step: "verify-otp",
        redirect: false,
      });

      if (result?.ok) {
        return { success: true, step: "logged-in" };
      } else {
        return { success: false, error: result?.error || "Invalid OTP" };
      }
    }
  };

  return {
    user,
    isLoading: status === "loading",
    isAuthenticated: !!user,
    logout,
    loginWithOtp,
  };
}