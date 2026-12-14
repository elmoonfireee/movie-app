"use client";

import { useFavourites } from "./FavouritesProvider";
import MovieList from "../movies/MovieList";
import Loading from "../../loading";
import styles from "@/app/page.module.css";


export default function FavouritesList() {
    const { favourites, storageReady, initialLoadFailed } = useFavourites();

    if (initialLoadFailed) {
        return null;
    }

    if (!storageReady) {
        return <Loading />;
    }
    return (
        <>
            {favourites.length > 0 ? (
                <MovieList movies={favourites} />
            ) : (
                <p className={styles.message}>
                    No favourite movies yet.
                </p>
            )}
        </>
    );
}