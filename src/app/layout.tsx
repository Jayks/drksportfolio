import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Karthick Sekar | Oral & Maxillofacial Surgeon and TMJ Specialist Malaysia",
  description:
    "Dr. Karthick Sekar is a highly skilled Oral & Maxillofacial Surgeon and TMJ Specialist based in Malaysia. FFD RCSI (Ireland), FDS RCS (Glasgow). Expert in managing complex facial trauma, head and neck infections, jaw deformities, and TMJ disorders.",
  keywords: [
    "TMJ specialist Malaysia",
    "oral surgeon Malaysia",
    "maxillofacial surgeon",
    "TMJ arthroscopy",
    "jaw clicking",
    "jaw locking",
    "facial trauma",
    "Dr Karthick Sekar",
  ],
  openGraph: {
    title: "Dr. Karthick Sekar | Oral & Maxillofacial Surgeon",
    description:
      "Fellowship-trained TMJ specialist and oral surgeon in Malaysia. Expert in TMJ disorders, arthroscopy, and facial trauma surgery.",
    type: "website",
  },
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
