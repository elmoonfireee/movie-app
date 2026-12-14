import type { Metadata } from "next";
import FavouritesList from "../components/favourites/FavouritesList";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Favourites - Movie App",
  description: "Your favourite movies and TV series.",
};

export default function Favourites() {
  return (
    <main className={styles.page}>

      <header className={styles.intro}>
        <h1 className={styles.title}>
          Your Favourite Movies
        </h1>

        <p className={styles.subtitle}>
          All your saved movies in one place.
        </p>
      </header>

      <FavouritesList />

    </main>
  );
}