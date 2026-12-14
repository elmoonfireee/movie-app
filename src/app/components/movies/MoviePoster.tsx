"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./MoviePoster.module.css";

type MoviePosterProps = {
    poster: string;
    title: string;
};

export function isAllowedPosterUrl(poster: string): boolean {
    try {
        const url = new URL(poster)

        if (
            url.port !== "" ||
            url.protocol !== "https:" ||
            url.hostname !== "m.media-amazon.com" ||
            !url.pathname.startsWith("/images/") ||
            url.search !== ""
        ) {
            return false;
        }
        return true
    }
    catch {
        return false
    }


}

export default function MoviePoster({
    poster,
    title
}: MoviePosterProps) {

    const [hasError, setHasError] = useState(false);
    const normalizedPoster = poster.trim();
    return (
        <div className={styles.poster}>
            {!isAllowedPosterUrl(normalizedPoster) || hasError ? (
                <p className={styles.placeholder}>
                    No poster available.
                </p>
            ) : (
                <Image
                    className={styles.image}
                    src={normalizedPoster}
                    alt={`Poster of ${title}`}
                    width={200}
                    height={300}
                    onError={() => setHasError(true)}
                />
            )}
        </div>
    );
}