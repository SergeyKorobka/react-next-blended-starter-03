import Link from "next/link";
import styles from "./NavLink.module.css";

// Задача 1. Клієнтський компонент: порівняйте href з usePathname()
// і передайте aria-current="page" активному посиланню
// (для "/" — точний збіг, для інших — pathname.startsWith(href)).
type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  return (
    <Link href={href} className={styles.link}>
      {children}
    </Link>
  );
}
