"use client";

import { useFavourites } from "./FavouritesProvider";
import styles from "./FavouritesStorageError.module.css";


export default function FavouritesStorageError() {
    const { storageError } = useFavourites();
    if (!storageError) {
        return null;
    }
    return (
        <p className={styles.error} role="alert">
            {storageError}
        </p>
    );
}