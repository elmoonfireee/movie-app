import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import FavouritesProvider from "./components/favourites/FavouritesProvider";
import FavouritesStorageError from "./components/favourites/FavouritesStorageError";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Movie App",
  description: "Search and discover movies and TV series, explore movie details and save your favorites.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>

      <body>
        <FavouritesProvider>
          <Header />

          <div className="app-content">
            <FavouritesStorageError />
            {children}
          </div>
          <Footer />
        </FavouritesProvider>

      </body>


    </html>
  );
}
