import type { SearchFilters } from "@/types/search";
import styles from "./SearchForm.module.css";

export default function SearchForm({ title, year, type }: SearchFilters) {
    return (
        <form method="GET" action="/" className={styles.form}>

            <div className={styles.field}>
                <label htmlFor="movie_title">Movie title</label>
                <input
                    id="movie_title"
                    name="movie_title"
                    type="text"
                    defaultValue={title}
                    placeholder="Search for a movie..."
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="movie_year">Year</label>
                <input
                    id="movie_year"
                    name="movie_year"
                    type="text"
                    pattern="[0-9]{4}"
                    inputMode="numeric"
                    maxLength={4}
                    defaultValue={year}
                    placeholder="e.g. 2010"
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="production_type">Production type</label>
                <select
                    id="production_type"
                    name="production_type"
                    defaultValue={type}
                >
                    <option value="">All</option>
                    <option value="movie">Movie</option>
                    <option value="series">Series</option>
                    <option value="episode">Episode</option>
                </select>
            </div>

            <button type="submit" className={styles.submitButton}>
                Search
            </button>
        </form>
    );
}