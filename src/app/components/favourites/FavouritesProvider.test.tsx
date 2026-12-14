
/**
 * @vitest-environment jsdom
 */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { beforeEach, afterEach, describe, expect, test, vi } from "vitest";
import type { Movie } from "@/types/movie";
import FavouritesProvider, { useFavourites } from "./FavouritesProvider";

const movieA: Movie = {
    Title: "Batman",
    Year: "1989",
    Type: "movie",
    imdbID: "tt0096895",
    Poster: "N/A"
};

const movieB: Movie = {
    Title: "Inception",
    Year: "2010",
    Type: "movie",
    imdbID: "tt1375666",
    Poster: "N/A"
};

const movieC: Movie = {
    Title: "Interstellar",
    Year: "2014",
    Type: "movie",
    imdbID: "tt0816692",
    Poster: "N/A"
};

// Component used only to observe and interact with the provider.
function TestConsumer() {
    const {
        favourites,
        setFavourite,
        storageReady,
        storageError,
        initialLoadFailed
    } = useFavourites();

    const loadStatus = !storageReady
        ? "loading"
        : initialLoadFailed
            ? "failed"
            : "ready";

    return (
        <div>
            <output data-testid="movies">
                {favourites.map(movie => movie.Title).join(", ")}
            </output>

            <output data-testid="status">
                {loadStatus}
            </output>

            <output data-testid="error">
                {storageError ?? ""}
            </output>

            <button
                type="button"
                onClick={() => setFavourite(
                    movieC,
                    !favourites.some(movie => movie.imdbID === movieC.imdbID)
                )}
            >
                Toggle Interstellar
            </button>
        </div>
    );
}

let container: HTMLDivElement;
let root: Root;

function readOutput(testId: string): string | null {
    return container.querySelector(
        `[data-testid="${testId}"]`
    )?.textContent ?? null;
}

async function mountProvider() {
    await act(async () => {
        root.render(
            <FavouritesProvider>
                <TestConsumer />
            </FavouritesProvider>
        );
    });
}

async function clickToggle() {
    const button = container.querySelector("button");

    if (!button) {
        throw new Error("Toggle button not found.");
    }

    await act(async () => {
        button.click();
    });
}

beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);

    localStorage.clear();

    vi.spyOn(console, "error").mockImplementation(() => { });

    container = document.createElement("div");
    document.body.appendChild(container);

    root = createRoot(container);
});

afterEach(async () => {
    await act(async () => {
        root.unmount();
    });

    vi.restoreAllMocks();
    vi.unstubAllGlobals();

    localStorage.clear();
    container.remove();
});

describe("FavouritesProvider - localStorage", () => {
    test("does not overwrite favourites when reading fails during toggle", async () => {
        localStorage.setItem(
            "favourites",
            JSON.stringify([movieA, movieB])
        );

        await mountProvider();

        expect(readOutput("movies")).toBe("Batman, Inception");

        const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

        vi.spyOn(Storage.prototype, "getItem")
            .mockImplementationOnce(() => {
                throw new Error("Storage read failed");
            });

        await clickToggle();

        expect(setItemSpy).not.toHaveBeenCalled();

        expect(readOutput("movies")).toBe("Batman, Inception");

        expect(readOutput("error")).toContain(
            "Unable to load favourites. Please refresh the page to try again."
        );

        expect(
            JSON.parse(localStorage.getItem("favourites")!)
        ).toEqual([movieA, movieB]);
    });

    test("reports an error when initial storage loading fails", async () => {
        localStorage.setItem(
            "favourites",
            JSON.stringify([movieA, movieB])
        );

        vi.spyOn(Storage.prototype, "getItem")
            .mockImplementationOnce(() => {
                throw new Error("Storage unavailable");
            });

        await mountProvider();

        expect(readOutput("status")).toBe("failed");
        expect(readOutput("movies")).toBe("");

        expect(readOutput("error")).toContain(
            "Unable to access favourites. Please try again."
        );

        expect(
            JSON.parse(localStorage.getItem("favourites")!)
        ).toEqual([movieA, movieB]);
    });

    test("recovers after a successful storage synchronization", async () => {
        localStorage.setItem(
            "favourites",
            JSON.stringify([movieA, movieB])
        );

        vi.spyOn(Storage.prototype, "getItem")
            .mockImplementationOnce(() => {
                throw new Error("Temporary storage failure");
            });

        await mountProvider();

        expect(readOutput("status")).toBe("failed");

        await act(async () => {
            window.dispatchEvent(
                new StorageEvent("storage", {
                    key: "favourites",
                    storageArea: localStorage
                })
            );
        });

        expect(readOutput("status")).toBe("ready");
        expect(readOutput("movies")).toBe("Batman, Inception");
        expect(readOutput("error")).toBe("");
    });

    test("preserves favourites after a failed write and recovers on retry", async () => {
        localStorage.setItem(
            "favourites",
            JSON.stringify([movieA])
        );

        await mountProvider();

        const setItemSpy = vi.spyOn(Storage.prototype, "setItem")
            .mockImplementation(() => {
                throw new Error("Quota exceeded");
            });

        await clickToggle();

        expect(readOutput("movies")).toBe("Batman");
        expect(readOutput("error")).toContain(
            "Unable to load favourites. Please refresh the page to try again."
        );

        setItemSpy.mockRestore();

        await clickToggle();

        expect(readOutput("movies")).toBe("Batman, Interstellar");
        expect(readOutput("error")).toBe("");

        expect(
            JSON.parse(localStorage.getItem("favourites")!)
        ).toEqual([movieA, movieC]);
    });
});
