import type { Metadata } from "next";
import AuthContext from "@/components/AuthContext";
import Header from "@/components/Header";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Alkira Take Home Exercise",
  description: "Login + MFA",
  icons: {
    icon: "/alkira.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <AuthContext>
          <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <main style={{ flex: 1 }} className="container">
              {children}
            </main>
            <footer className="container footer">
              Built for the Alkira take-home exercise • Mock OTP flow
            </footer>
          </div>
        </AuthContext>
      </body>
    </html>
  );
}