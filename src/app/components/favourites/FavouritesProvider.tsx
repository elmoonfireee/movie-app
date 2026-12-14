"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Movie } from "@/types/movie";
import { isMovie } from "@/utils/validation";

type FavouritesContextValue = {
    favourites: Movie[],
    setFavourite: (movie: Movie, shouldBeFavourite: boolean) => void,
    storageReady: boolean,
    storageError: string | null,
    initialLoadFailed: boolean
};

const FavouritesContext = createContext<FavouritesContextValue | null>(null);

type FavouritesProviderProps = {
    children: ReactNode;
};

function readFavouritesFromStorage(): Movie[] {

    const saved = localStorage.getItem("favourites")
    if (saved !== null) {
        const movies = JSON.parse(saved);
        if (!Array.isArray(movies)) {

            throw new Error("Invalid favourites data.")
        }


        const validMovies = movies.filter(movie => isMovie(movie));
        return validMovies
    }
    return []

}

export default function FavouritesProvider({
    children
}: FavouritesProviderProps) {

    const [favourites, setFavourites] = useState<Movie[]>([]);
    const [storageReady, setStorageReady] = useState<boolean>(false);
    const [storageError, setStorageError] = useState<string | null>(null);
    const [initialLoadFailed, setInitialLoadFailed] = useState(false);

    useEffect(() => {
        try {
            const savedMovies: Movie[] = readFavouritesFromStorage();
            // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore favourites from localStorage after hydration.
            setFavourites(savedMovies);
            setInitialLoadFailed(false);
            setStorageError(null);
        }
        catch (error) {
            console.error("Unable to load favourites.", error);
            setStorageError("Unable to access favourites. Please try again.");
            setInitialLoadFailed(true);
        }
        finally {
            setStorageReady(true);
        }

    }, []);

    useEffect(() => {
        const handleStorageChange = (event: StorageEvent) => {
            if (
                event.storageArea === localStorage &&
                (event.key === "favourites" || event.key === null)
            ) {
                try {
                    const updatedMovies = readFavouritesFromStorage()
                    setFavourites(updatedMovies)
                    setStorageError(null)
                    setInitialLoadFailed(false)
                }
                catch (error) {
                    console.error("Unable to synchronize favourites.", error);
                    setStorageError("Unable to synchronize favourites. Please try again.");
                }

            }
        }
        window.addEventListener("storage", handleStorageChange)
        return () => {
            window.removeEventListener("storage", handleStorageChange)
        }

    }, [])


    function setFavourite(movie: Movie, shouldBeFavourite: boolean): void {
        try {
            const currentMovies = readFavouritesFromStorage();

            const exists = currentMovies.some(existingMovie => existingMovie.imdbID === movie.imdbID)
            let updatedMovies: Movie[];
            if (shouldBeFavourite) {
                updatedMovies = exists
                    ? currentMovies
                    : [...currentMovies, movie];
            } else {
                updatedMovies = currentMovies.filter(
                    existingMovie => existingMovie.imdbID !== movie.imdbID
                );
            }

            localStorage.setItem("favourites", JSON.stringify(updatedMovies))
            setFavourites(updatedMovies);
            setStorageError(null)
            setInitialLoadFailed(false)
        }
        catch (error) {
            console.error("Unable to save favourites.", error);
            setStorageError("Unable to load favourites. Please refresh the page to try again.");
        }
    }

    return (
        <FavouritesContext.Provider value={{
            favourites,
            setFavourite,
            storageReady,
            storageError,
            initialLoadFailed
        }}>
            {children}
        </FavouritesContext.Provider>
    );
}

export function useFavourites(): FavouritesContextValue {
    const context = useContext(FavouritesContext);


    if (context === null) {
        throw new Error(
            "useFavourites must be used within FavouritesProvider."
        );
    }
    return context;
}