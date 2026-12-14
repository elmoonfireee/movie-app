import type { OmdbSearchResponse, OmdbMovieDetailsResponse } from "@/types/movie"
import type { SearchFilters } from "@/types/search";
import { isOmdbResponse, isOmdbSearchSuccess, isOmdbMovieDetailsSuccess, isOmdbError } from "../utils/validation";



type SearchMoviesParams = SearchFilters & {
    page?: number;
};

async function fetchOmdb(url: string): Promise<unknown> {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `OMDB API request failed with status: ${response.status}`
        );
    }

    return response.json();
}

export default async function searchMovies({ title, year, type, page = 1 }: SearchMoviesParams): Promise<OmdbSearchResponse> {

    const url = buildUrl({ title, year, type, page });

    const data = await fetchOmdb(url);

    if (!isOmdbResponse(data)) {
        throw new Error("Invalid OMDb response");
    }

    if (data.Response === "True") {
        if (!isOmdbSearchSuccess(data)) {
            throw new Error("Invalid OMDb search response");
        }
        return data;
    }

    if (!isOmdbError(data)) {
        throw new Error("Invalid OMDb error response");
    }

    return data;
}


export async function getMovieDetails(
    id: string
): Promise<OmdbMovieDetailsResponse> {

    const url = buildUrl({ id });

    const data = await fetchOmdb(url);

    if (!isOmdbResponse(data)) {
        throw new Error("Invalid OMDb response");
    }

    if (data.Response === "True") {
        if (!isOmdbMovieDetailsSuccess(data)) {
            throw new Error("Invalid OMDb movie details response");
        }
        return data;
    }

    if (!isOmdbError(data)) {
        throw new Error("Invalid OMDb error response");
    }

    return data;
}


function buildUrl(query: SearchMoviesParams | { id: string }): string {
    const apiKey = process.env.OMDB_API_KEY;
    const apiUrl = process.env.OMDB_API_URL;

    if (!apiKey || !apiUrl) {
        throw new Error(
            "OMDB API or URL is not defined in the environment variables."
        );
    }

    const params = new URLSearchParams();

    params.set("apikey", apiKey);


    if ("id" in query) {
        params.set("i", query.id);
        params.set("plot", "full");
    } else {
        const { title, year, type, page = 1 } = query;

        params.set("s", title);

        if (year) {
            params.set("y", year);
        }
        if (type) {
            params.set("type", type);
        }
        if (page > 1) {
            params.set("page", String(page));
        }
    }

    return `${apiUrl}?${params.toString()}`;
}