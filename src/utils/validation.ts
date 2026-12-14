
import type {
    Movie,
    Rating,
    OmdbSearchSuccess,
    OmdbMovieDetailsSuccess,
    OmdbSearchError,
} from "@/types/movie";

// ========================================
// Types
// ========================================

type SearchParam = string | string[] | undefined;

type ValidationResult = {
    isValid: boolean;
    errorMessage?: string;
    value?: string;
};

// ========================================
// Search Parameters Validation
// ========================================

export function TitleValidation(title?: SearchParam): ValidationResult {
    if (title === undefined) {
        return {
            isValid: false,
            errorMessage: "Title is required.",
        };
    }

    if (typeof title !== "string") {
        return {
            isValid: false,
            errorMessage: "Only one movie title can be provided.",
        };
    }

    if (title.trim() === "") {
        return {
            isValid: false,
            errorMessage: "Title cannot be empty.",
        };
    }

    return {
        isValid: true,
        value: title.trim(),
    };
}

export function YearValidation(year?: SearchParam): ValidationResult {
    if (year === undefined) {
        return {
            isValid: true,
        };
    }

    if (typeof year !== "string") {
        return {
            isValid: false,
            errorMessage: "Year must be a string.",
        };
    }

    if (year.trim() === "") {
        return {
            isValid: true,
        };
    }

    if (!/^[0-9]{4}$/.test(year.trim())) {
        return {
            isValid: false,
            errorMessage: "Year must be a 4-digit number.",
        };
    }

    return {
        isValid: true,
        value: year.trim(),
    };
}

export function TypeValidation(type?: SearchParam): ValidationResult {
    if (type === undefined) {
        return {
            isValid: true,
        };
    }

    if (typeof type !== "string") {
        return {
            isValid: false,
            errorMessage: "Type must be a string.",
        };
    }

    if (type.trim() === "") {
        return {
            isValid: true,
        };
    }

    if (!["movie", "series", "episode"].includes(type.trim())) {
        return {
            isValid: false,
            errorMessage: "Type must be one of 'movie', 'series', or 'episode'.",
        };
    }

    return {
        isValid: true,
        value: type.trim(),
    };
}

// ========================================
// Parameter Parsing & ID Validation
// ========================================

export function PageParser(page?: SearchParam): number {
    if (typeof page !== "string") {
        return 1;
    }

    if (!/^[0-9]+$/.test(page.trim())) {
        return 1;
    }

    const pageNumber = Number(page);

    if (pageNumber < 1 || pageNumber > 100) {
        return 1;
    }

    return pageNumber;
}

export function isValidImdbId(id: string): boolean {
    return /^tt[0-9]+$/.test(id);
}

// ========================================
// Basic Type Guards
// ========================================

export function isMovie(value: unknown): value is Movie {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        "Title" in value &&
        typeof value.Title === "string" &&
        "Year" in value &&
        typeof value.Year === "string" &&
        "Type" in value &&
        typeof value.Type === "string" &&
        "imdbID" in value &&
        typeof value.imdbID === "string" &&
        isValidImdbId(value.imdbID) &&
        "Poster" in value &&
        typeof value.Poster === "string"
    );
}

export function isRating(value: unknown): value is Rating {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        "Source" in value &&
        typeof value.Source === "string" &&
        "Value" in value &&
        typeof value.Value === "string"
    );
}

// ========================================
// OMDb Response Validation
// ========================================

export function isOmdbResponse(
    value: unknown
): value is { Response: "True" | "False" } {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        "Response" in value &&
        (value.Response === "True" || value.Response === "False")
    );
}

export function isOmdbSearchSuccess(
    value: unknown
): value is OmdbSearchSuccess {
    if (!isOmdbResponse(value)) {
        return false;
    }

    if (value.Response !== "True") {
        return false;
    }

    return (
        "Search" in value &&
        Array.isArray(value.Search) &&
        value.Search.every(isMovie) &&
        "totalResults" in value &&
        typeof value.totalResults === "string" &&
        /^(0|[1-9][0-9]*)$/.test(value.totalResults) &&
        Number.isSafeInteger(Number(value.totalResults)) &&
        Number(value.totalResults) >= value.Search.length &&
        (value.Search.length > 0 || value.totalResults === "0")
    );
}

export function isOmdbMovieDetailsSuccess(
    value: unknown
): value is OmdbMovieDetailsSuccess {
    if (!isMovie(value)) {
        return false;
    }

    if (!("Response" in value) || value.Response !== "True") {
        return false;
    }

    if (
        !("Ratings" in value) ||
        !Array.isArray(value.Ratings) ||
        !value.Ratings.every(isRating)
    ) {
        return false;
    }

    return (
        "Genre" in value &&
        typeof value.Genre === "string" &&
        "Plot" in value &&
        typeof value.Plot === "string" &&
        "Director" in value &&
        typeof value.Director === "string" &&
        "Actors" in value &&
        typeof value.Actors === "string" &&
        "Runtime" in value &&
        typeof value.Runtime === "string" &&
        "imdbRating" in value &&
        typeof value.imdbRating === "string"
    );
}

export function isOmdbError(
    value: unknown
): value is OmdbSearchError {
    return (
        isOmdbResponse(value) &&
        value.Response === "False" &&
        "Error" in value &&
        typeof value.Error === "string" &&
        value.Error.trim().length > 0
    );
}
