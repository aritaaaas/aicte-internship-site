import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cohort Internship Candidate Portal",
  description:
    "A professional candidate portal for cohort internship interview details, centre allocation, and programme information.",
  keywords: [
    "cohort internship",
    "student interview",
    "candidate portal",
    "internship programme",
    "technical education",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
