import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Incognito | Random video or voice chat with random people",
  description: "Random Video or Voice Chat with Random People. Incognito is a free online platform that allows you to connect with strangers through video or voice chat. Meet new people from around the world and have fun conversations without revealing your identity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
 
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
