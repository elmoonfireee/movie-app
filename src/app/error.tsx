"use client";

import { useEffect } from "react";
import styles from "./page.module.css";

type ErrorProps = {
    error: Error;
    retry: () => void;
};

export default function ErrorPage({ error, retry }: ErrorProps) {

    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className={styles.page}>
            <h1 className={styles.title}>
                Something went wrong
            </h1>

            <p className={styles.error}>
                An unexpected error occurred.
            </p>

            <button
                type="button"
                className={styles.action}
                onClick={() => retry()}
            >
                Try again
            </button>
        </main>
    );
}