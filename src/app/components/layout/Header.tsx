import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>

                <Link href="/" className={styles.logo}>
                    Movie App
                </Link>

                <nav aria-label="Main navigation">
                    <ul className={styles.navList}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/favourites">Favourites</Link></li>
                    </ul>
                </nav>

            </div>
        </header>
    );
}