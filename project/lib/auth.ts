import { NextAuthOptions, User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

interface ExtendedUser extends User {
  role: "readonly" | "readwrite";
}

type OTPRecord = { code: string; expiresAt: number };
const otps = new Map<string, OTPRecord>();

function createOtpForEmail(email: string): string {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 1000 * 60 * 5;
  otps.set(email, { code, expiresAt });
  return code;
}

function verifyOtpForEmail(email: string, code: string): boolean {
  const record = otps.get(email);
  if (!record) return false;
  if (Date.now() > record.expiresAt) {
    otps.delete(email);
    return false;
  }

  const isValid = record.code === code;
  if (isValid) otps.delete(email);
  return isValid;
}

function roleFromEmail(email: string): "readonly" | "readwrite" {
  if (email.includes("admin") || email.includes("readwrite")) {
    return "readwrite";
  }
  return "readonly";
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "otp-login",
      name: "OTP Login",
      credentials: {
        email: { label: "Email", type: "email" },
        otp: { label: "OTP", type: "text" },
        step: { label: "Step", type: "text" }
      },
      async authorize(credentials) {
        if (!credentials?.email) {
          throw new Error("Email is required");
        }
        // generate otp
        if (credentials.step === "request-otp") {
          const otp = createOtpForEmail(credentials.email);
          console.log(`OTP for ${credentials.email}: ${otp}`);
          throw new Error(`OTP_SENT:${otp}`);
        }
        // verify otp
        if (credentials.step === "verify-otp" && credentials.otp) {
          const isValidOtp = verifyOtpForEmail(credentials.email, credentials.otp);
          if (!isValidOtp) {
            throw new Error("Invalid or expired OTP");
          }
          const role = roleFromEmail(credentials.email);
          return {
            id: credentials.email,
            email: credentials.email,
            role: role,
          };
        }
        throw new Error("Invalid credentials");
      }
    })
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 2 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as ExtendedUser).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.role && session.user) {
        (session.user as ExtendedUser).role = token.role as "readonly" | "readwrite";
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};