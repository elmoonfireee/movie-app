import Link from "next/link";
import type { SearchFilters } from "@/types/search";
import styles from "./Pagination.module.css";

type PaginationProps = SearchFilters & {
    currentPage: number;
    totalPages: number;
};

export default function PagePagination({ currentPage, totalPages, title, year, type }: PaginationProps) {

    const params = new URLSearchParams();

    if (title) {
        params.set("movie_title", title)
    }
    if (year) {
        params.set("movie_year", year)
    }
    if (type) {
        params.set("production_type", type)
    }
    function buildPageUrl(page: number): string {
        params.set("page", String(page));
        return `/?${params.toString()}`;
    }

    return (
        <nav className={styles.pagination} aria-label="Pagination">

            {currentPage > 1 && (
                <Link
                    href={buildPageUrl(currentPage - 1)}
                    className={`${styles.link} ${styles.previous}`}
                >
                    Previous
                </Link>
            )}

            <p className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
            </p>

            {currentPage < totalPages && (
                <Link
                    href={buildPageUrl(currentPage + 1)}
                    className={`${styles.link} ${styles.next}`}
                >
                    Next
                </Link>
            )}

        </nav>
    );
}

