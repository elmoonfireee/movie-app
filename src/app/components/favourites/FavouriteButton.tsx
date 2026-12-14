"use client";

import type { Movie } from "@/types/movie";
import { useFavourites } from "./FavouritesProvider";
import styles from "./FavouriteButton.module.css";

type FavouriteButtonProps = {
    movie: Movie;
};

export default function FavouriteButton({ movie }: FavouriteButtonProps) {
    const {
        favourites,
        setFavourite,
        storageReady,
        initialLoadFailed
    } = useFavourites();

    const isFavourite = favourites.some(
        savedMovie => savedMovie.imdbID === movie.imdbID
    );

    return (
        <button
            type="button"
            className={styles.button}
            data-favourite={isFavourite}
            disabled={!storageReady || initialLoadFailed}
            onClick={() => setFavourite(movie, !isFavourite)}
        >
            {!storageReady
                ? "Loading favourites..."
                : initialLoadFailed
                    ? "Favourites unavailable"
                    : isFavourite
                        ? "Remove from favourites"
                        : "Add to favourites"}
        </button>
    );
}