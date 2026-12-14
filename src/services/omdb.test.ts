import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import searchMovies, { getMovieDetails } from "./omdb";


const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
    fetchMock.mockReset();

    vi.stubEnv("OMDB_API_KEY", "test-key");
    vi.stubEnv("OMDB_API_URL", "https://omdb.example/");
    vi.stubGlobal("fetch", fetchMock)
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
})

describe("searchMovies", () => {
    test("should return movies from the API", async () => {
        const expected = {
            Response: "True",
            totalResults: "1",
            Search: [
                {
                    Title: "Batman",
                    Year: "1989",
                    Type: "movie",
                    imdbID: "tt0096895",
                    Poster: "N/A"

                }
            ]

        };

        fetchMock.mockResolvedValueOnce(
            new Response(JSON.stringify(expected), { status: 200 })
        );

        const result = await searchMovies({
            title: "Batman",
            year: "",
            type: ""
        })

        expect(result).toEqual(expected)
        expect(fetchMock).toHaveBeenCalledTimes(1)
    });
    test("rejects successful response when Search is missing", async () => {
        const expected = {
            Response: "True",
        };

        fetchMock.mockResolvedValueOnce(
            new Response(JSON.stringify(expected), { status: 200 })
        );

        await expect(
            searchMovies({
                title: "Batman",
                year: "",
                type: ""
            })
        ).rejects.toThrow();
        expect(fetchMock).toHaveBeenCalledTimes(1)
    });

    test("rejects successful response containing invalid movie objects", async () => {
        const expected = {
            Response: "True",
            totalResults: "3",
            Search: [null, 123, "Batman"]
        };

        fetchMock.mockResolvedValueOnce(
            new Response(JSON.stringify(expected), { status: 200 })
        )

        await expect(
            searchMovies({
                title: "Batman",
                year: "",
                type: ""
            })
        ).rejects.toThrow();
        expect(fetchMock).toHaveBeenCalledTimes(1)
    });

    test("rejects API response without Response field", async () => {
        const invalidResponse = {};

        fetchMock.mockResolvedValueOnce(
            Response.json(invalidResponse, { status: 200 })
        );

        await expect(
            searchMovies({
                title: "Batman",
                year: "",
                type: ""
            })
        ).rejects.toThrow();

        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    test("rejects successful response when totalResults is missing", async () => {
        const expected = {
            Response: "True",
            Search: []
        }

        fetchMock.mockResolvedValueOnce(
            new Response(JSON.stringify(expected), { status: 200 })
        )

        await expect(
            searchMovies({
                title: "Batman",
                year: "",
                type: ""
            })
        ).rejects.toThrow();
        expect(fetchMock).toHaveBeenCalledTimes(1)


    });



    test.each([
        ["Batman", "", "", "https://omdb.example/?apikey=test-key&s=Batman"],
        ["Batman", "2005", "", "https://omdb.example/?apikey=test-key&s=Batman&y=2005"],
        ["Batman", "", "movie", "https://omdb.example/?apikey=test-key&s=Batman&type=movie"],
        ["Batman", "2005", "movie", "https://omdb.example/?apikey=test-key&s=Batman&y=2005&type=movie"],
        ["Batman & Robin", "", "", "https://omdb.example/?apikey=test-key&s=Batman+%26+Robin"]
    ])(
        "should build the request URL for title =% s, year =% s, type =% s",
        async (title, year, type, expected) => {
            fetchMock.mockResolvedValueOnce(
                Response.json(
                    {
                        Response: "False",
                        Error: "Movie not found!"
                    },
                    { status: 200 }
                )
            )

            await searchMovies({ title, year, type })

            expect(fetchMock).toHaveBeenCalledTimes(1)
            expect(fetchMock).toHaveBeenCalledWith(expected)

        }
    )

})

describe("getMovieDetails", () => {
    test("rejects successful response when Ratings is missing", async () => {
        const invalidResponse = {
            Response: "True",
            Title: "Batman",
            Year: "1989",
            Type: "movie",
            imdbID: "tt0096895",
            Poster: "N/A",
            Genre: "Action",
            Plot: "Batman protects Gotham City.",
            Director: "Tim Burton",
            Actors: "Michael Keaton",
            Runtime: "126 min",
            imdbRating: "7.5"
            // Brakuje Ratings
        };

        fetchMock.mockResolvedValueOnce(
            Response.json(invalidResponse, { status: 200 })
        );

        await expect(
            getMovieDetails("tt0096895")
        ).rejects.toThrow();

        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    test("accepts valid movie details with Ratings", async () => {
        const expected = {
            Response: "True",
            Title: "Batman",
            Year: "1989",
            Type: "movie",
            imdbID: "tt0096895",
            Poster: "N/A",
            Genre: "Action",
            Plot: "Batman protects Gotham City.",
            Director: "Tim Burton",
            Actors: "Michael Keaton",
            Runtime: "126 min",
            imdbRating: "7.5",
            Ratings: [
                {
                    Source: "Internet Movie Database",
                    Value: "7.5/10"
                }
            ]
        };

        fetchMock.mockResolvedValueOnce(
            Response.json(expected, { status: 200 })
        );

        await expect(
            getMovieDetails("tt0096895")
        ).resolves.toEqual(expected);
    });

    test("accepts valid API error response", async () => {
        const expected = {
            Response: "False",
            Error: "Movie not found!"
        };

        fetchMock.mockResolvedValueOnce(
            Response.json(expected, { status: 200 })
        );

        await expect(
            getMovieDetails("tt9999999")
        ).resolves.toEqual(expected);
    });

    test.each([
        ["Ratings contains null", { Ratings: [null] }],
        ["Title is missing", { Title: undefined }],
    ])("rejects movie details when %s", async (_, changes) => {
        const validMovie = {
            Response: "True",
            Title: "Batman",
            Year: "1989",
            Type: "movie",
            imdbID: "tt0096895",
            Poster: "N/A",
            Genre: "Action",
            Plot: "Batman protects Gotham City.",
            Director: "Tim Burton",
            Actors: "Michael Keaton",
            Runtime: "126 min",
            imdbRating: "7.5",
            Ratings: [
                {
                    Source: "Internet Movie Database",
                    Value: "7.5/10"
                }
            ]
        };

        const invalidResponse = {
            ...validMovie,
            ...changes
        };

        fetchMock.mockResolvedValueOnce(
            Response.json(invalidResponse, { status: 200 })
        );

        await expect(
            getMovieDetails("tt0096895")
        ).rejects.toThrow("Invalid OMDb movie details response");
    });

    test.each([
        ["non-numeric totalResults", {
            Response: "True",
            totalResults: "abc",
            Search: [{
                Title: "Batman",
                Year: "1989",
                Type: "movie",
                imdbID: "tt0096895",
                Poster: "N/A"
            }]
        }],
        ["empty imdbID", {
            Response: "True",
            totalResults: "1",
            Search: [{
                Title: "Batman",
                Year: "1989",
                Type: "movie",
                imdbID: "",
                Poster: "N/A"
            }]
        }]
    ])("rejects search response with %s", async (_, invalidResponse) => {
        fetchMock.mockResolvedValueOnce(
            Response.json(invalidResponse, { status: 200 })
        );

        await expect(
            searchMovies({ title: "Batman", year: "", type: "" })
        ).rejects.toThrow("Invalid OMDb search response");
    });

    test.each([
        [{ Response: "False" }],
        [{ Response: "False", Error: "" }],
        [{ Response: "False", Error: "   " }],
        [{ Response: "False", Error: 123 }]
    ])("rejects invalid OMDb error response: %j", async (invalidResponse) => {
        fetchMock.mockResolvedValueOnce(
            Response.json(invalidResponse, { status: 200 })
        );

        await expect(
            searchMovies({ title: "Batman", year: "", type: "" })
        ).rejects.toThrow("Invalid OMDb error response");
    });

    test("accepts empty search results when totalResults is zero", async () => {
        const expected = {
            Response: "True",
            Search: [],
            totalResults: "0"
        };

        fetchMock.mockResolvedValueOnce(
            Response.json(expected, { status: 200 })
        );

        await expect(
            searchMovies({ title: "Batman", year: "", type: "" })
        ).resolves.toEqual(expected);
    });
});


