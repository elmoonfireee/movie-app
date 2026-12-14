
/* ========================================
   Base Types
======================================== */

export type Movie = {
    Title: string;
    Year: string;
    Type: string;
    imdbID: string;
    Poster: string;
};

export type Rating = {
    Source: string;
    Value: string;
};

/* ========================================
   OMDb Error Response
======================================== */

export type OmdbSearchError = {
    Response: "False";
    Error: string;
};

/* ========================================
   OMDb Search Response
======================================== */

export type OmdbSearchSuccess = {
    Search: Movie[];
    totalResults: string;
    Response: "True";
};

export type OmdbSearchResponse =
    | OmdbSearchSuccess
    | OmdbSearchError;

/* ========================================
   OMDb Movie Details Response
======================================== */

export type OmdbMovieDetailsSuccess = Movie & {
    Genre: string;
    Plot: string;
    Director: string;
    Actors: string;
    Runtime: string;
    imdbRating: string;
    Response: "True";
    Ratings: Rating[];
};

export type OmdbMovieDetailsResponse =
    | OmdbMovieDetailsSuccess
    | OmdbSearchError;
