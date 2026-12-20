import Link from "next/link";
import { Plus } from "lucide-react";
import styles from "./Header.module.css";

// Задача 1. Замініть посилання навігації на NavLink (активне посилання — aria-current="page")
// і обгорніть <nav> у <Suspense> з такою самою розміткою, але <span className={styles.navFallback}>.
export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.prompt}>&gt;</span> meetly
          <span className={styles.cursor}>_</span>
        </Link>
        <nav className={styles.nav} aria-label="Головна навігація">
          <Link href="/">Головна</Link>
          <Link href="/meetups">Мітапи</Link>
        </nav>
        <div className={styles.actions}>
          <Link className="button buttonPrimary" href="/meetups/new">
            <Plus size={18} aria-hidden />
            Створити мітап
          </Link>
        </div>
      </div>
    </header>
  );
}
