import type { Movie } from "@/types/movie";
import Link from "next/link";
import FavouriteButton from "../favourites/FavouriteButton";
import MoviePoster from "./MoviePoster";
import styles from "./MovieCard.module.css";

type MovieCardProps = {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {

    const {
        Title: title,
        Year: year,
        Type: type,
        Poster: poster,
        imdbID: imdbId
    } = movie;

    return (
        <article className={styles.card}>

            <Link
                href={`/movie/${imdbId}`}
                className={styles.detailsLink}
            >
                <MoviePoster
                    key={poster}
                    poster={poster}
                    title={title}
                />

                <h2 className={styles.title}>{title}</h2>
            </Link>

            <div className={styles.info}>
                <p>Release year: {year}</p>
                <p>Production type: {type}</p>
                <p>ID: {imdbId}</p>
            </div>

            <div className={styles.actions}>
                <FavouriteButton movie={movie} />
            </div>

        </article>
    )
}