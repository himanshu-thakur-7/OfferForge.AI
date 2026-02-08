import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "OfferForge.AI — AI-Powered Career Toolkit",
  description:
    "Generate tailored resumes, cold outreach emails, and interview prep artifacts with specialized AI agents. Upload PDF/DOCX resumes, connect GitHub, and use Research Mode to auto-find and apply to matching jobs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
