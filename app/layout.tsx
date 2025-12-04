import "./globals.css";
import Header from "@/components/own/menu/header";
import { BgSoftAI } from "@/components/own/background";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head />
      <body className=" relative    shadow-[white] ">
        <BgSoftAI />
        <Header />

        {children}
      </body>
    </html>
  );
}
