import type { Metadata } from "next";
import "../styles/globals.css";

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
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem' }}>
          {children}
        </main>
      </body>
    </html>
  );
}