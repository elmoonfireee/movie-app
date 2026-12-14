import SearchForm from "./components/search/SearchForm";
import { TitleValidation, YearValidation, TypeValidation, PageParser } from "../utils/validation";
import searchMovies from "../services/omdb";
import MovieList from "./components/movies/MovieList";
import PagePagination from "./components/search/Pagination";
import type { OmdbSearchResponse } from "@/types/movie";
import styles from "./page.module.css";

export default async function Home({ searchParams }: PageProps<"/">) {

  const params = await searchParams;

  const title = params.movie_title;
  const year = params.movie_year;
  const type = params.production_type;
  const page = params.page;

  // Validate the title parameter
  const { isValid: isTitleValid, value: validatedTitle, errorMessage: titleError } = TitleValidation(title);

  // Validate the year parameter
  const { isValid: isYearValid, value: validatedYear, errorMessage: yearError } = YearValidation(year);

  // Validate the type parameter
  const { isValid: isTypeValid, value: validatedType, errorMessage: typeError } = TypeValidation(type);

  // Validate the page number
  const validatedPage = PageParser(page)

  const isSearchValid = isTitleValid && isYearValid && isTypeValid;
  const hasSearchParams = title !== undefined || year !== undefined || type !== undefined;

  let data: OmdbSearchResponse | null = null;
  let apiError: string | null = null;
  if (isSearchValid && hasSearchParams) {
    try {
      data = await (searchMovies({ title: validatedTitle ?? "", year: validatedYear ?? "", type: validatedType ?? "", page: validatedPage }))
    }
    catch (error) {
      apiError = error instanceof Error ? error.message : "Unknown error occurred";
    }
  }

  const totalPages = data?.Response === "True"
    ? Math.min(Math.ceil(Number(data.totalResults) / 10), 100)
    : 0;

  return (
    <main className={styles.page}>

      <header className={styles.intro}>
        <h1 className={styles.title}>
          Discover and explore movies
        </h1>

        <p className={styles.subtitle}>
          Search movies, TV series and episodes,
          and save your favourites.
        </p>
      </header>

      <SearchForm
        title={validatedTitle ?? ""}
        year={validatedYear ?? ""}
        type={validatedType ?? ""}
      />

      {!hasSearchParams && (
        <p className={styles.message}>
          Please enter a movie title to search.
        </p>
      )}

      {data?.Response === "True" && data.Search.length > 0 && (
        <>
          <MovieList movies={data.Search} />

          <PagePagination
            currentPage={validatedPage}
            totalPages={totalPages}
            title={validatedTitle ?? ""}
            year={validatedYear ?? ""}
            type={validatedType ?? ""}
          />
        </>
      )}
      {data?.Response === "True" && data.Search.length === 0 && (
        <p className={styles.message}>
          No movies found.
        </p>
      )}

      {data?.Response === "False" && (
        <p className={styles.message}>
          {data.Error}
        </p>
      )}

      {apiError && (
        <p className={styles.error}>
          Unable to load movies. Please try again.
        </p>
      )}

      {hasSearchParams && !isSearchValid && (
        <div className={styles.error}>
          {!isTitleValid && <p>{titleError}</p>}
          {!isYearValid && <p>{yearError}</p>}
          {!isTypeValid && <p>{typeError}</p>}
        </div>
      )}

    </main>
  );
}
