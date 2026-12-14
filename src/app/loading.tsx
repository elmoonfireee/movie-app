import styles from "./page.module.css";

export default function Loading() {
    return (
        <p className={styles.message} role="status">
            Loading movies...
        </p>
    );
}