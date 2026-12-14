import type { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";
import styles from "./MovieList.module.css";

type MovieListProps = {
    movies: Movie[];
}

export default function MovieList({ movies }: MovieListProps) {
    return (
        <ul className={styles.movieList}>
            {movies.map(movie => (
                <li key={movie.imdbID}>
                    <MovieCard movie={movie} />
                </li>
            ))}
        </ul>
    )
}