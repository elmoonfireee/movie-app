import { getMovieDetails } from "@/services/omdb";
import type { OmdbMovieDetailsSuccess } from "@/types/movie";
import { isValidImdbId } from "@/utils/validation";
import type { Metadata } from "next"
import FavouriteButton from "@/app/components/favourites/FavouriteButton";
import type { Movie } from "@/types/movie";
import MoviePoster from "@/app/components/movies/MoviePoster";
import styles from "./MovieDetails.module.css";
import { notFound } from "next/navigation";

async function loadMovieDetails(params: Promise<{ id: string }>): Promise<OmdbMovieDetailsSuccess> {
    const { id } = await params;
    if (!isValidImdbId(id)) {
        notFound()

    }
    const data = await getMovieDetails(id);


    if (data.Response === "False") {
        if (data.Error === "Movie not found!" || data.Error === "Incorrect IMDb ID.") {
            notFound()
        }
        throw new Error("OMDb service error")
    }
    return data;
}

export default async function MovieDetailsPage({ params }: PageProps<"/movie/[id]">) {

    const data = await loadMovieDetails(params);

    const movie: Movie = {
        Title: data.Title,
        Year: data.Year,
        Type: data.Type,
        imdbID: data.imdbID,
        Poster: data.Poster
    };

    const {
        Title,
        Plot,
        Year,
        imdbRating,
        Runtime,
        Genre,
        Director,
        Actors,
        Poster,
        Ratings
    } = data;




    return (
        <main className={styles.details}>
            <h1 className={styles.title}>{Title}</h1>

            <div className={styles.layout}>

                <div className={styles.posterColumn}>
                    <MoviePoster
                        key={Poster}
                        poster={Poster}
                        title={Title}
                    />

                    <FavouriteButton movie={movie} />
                </div>

                <div className={styles.content}>

                    <section>
                        <h2>Plot</h2>
                        <p className={styles.plot}>{Plot}</p>
                    </section>

                    <dl className={styles.facts}>
                        <dt>Year</dt>
                        <dd>{Year}</dd>

                        <dt>IMDb rating</dt>
                        <dd>{imdbRating}</dd>

                        <dt>Runtime</dt>
                        <dd>{Runtime}</dd>

                        <dt>Genre</dt>
                        <dd>{Genre}</dd>

                        <dt>Director</dt>
                        <dd>{Director}</dd>

                        <dt>Actors</dt>
                        <dd>{Actors}</dd>
                    </dl>

                    <section>
                        <h2>Ratings</h2>

                        {Ratings.length > 0 ? (
                            <ul className={styles.ratings}>
                                {Ratings.map(rating => (
                                    <li key={rating.Source}>
                                        <span>{rating.Source}</span>
                                        <strong>{rating.Value}</strong>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>No ratings available.</p>
                        )}
                    </section>

                </div>
            </div>
        </main>
    );

}

export async function generateMetadata({
    params
}: PageProps<"/movie/[id]">): Promise<Metadata> {

    const data = await loadMovieDetails(params)

    return {
        title: `${data.Title} (${data.Year}) | Movie App`,
        description: data.Plot
    };
}
