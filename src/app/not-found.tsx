import Link from "next/link";
import styles from "./page.module.css";

export default function NotFound() {
    return (
        <main className={styles.page}>
            <h1 className={styles.title}>
                404 - Page not found
            </h1>

            <p className={styles.subtitle}>
                The requested page could not be found.
            </p>

            <Link href="/" className={styles.action}>
                Back to homepage
            </Link>
        </main>
    );
}