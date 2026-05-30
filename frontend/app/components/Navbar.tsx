"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "../page.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    router.push("/");
  }

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}>
      <div className={styles.navContainer}>
        <div className={styles.navBrand}>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/bb8b28842b0a589a9ae90f8b1524d25153e9668f?width=80"
            alt="InterAI Logo"
            className={styles.navLogo}
          />
          <span className={styles.navBrandName}>InterAI</span>
        </div>

        {!isLoggedIn && (
          <div className={styles.navLinks}>
            <span className={styles.navLinkActive}>Features</span>
            <span className={styles.navLink}>Pricing</span>
            <span className={styles.navLink}>Product</span>
            <span className={styles.navLink}>Company</span>
          </div>
        )}

        <div className={styles.navActions}>
          {isLoggedIn ? (
            <button onClick={handleLogout} className={styles.loginBtn}>
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" className={styles.loginBtn}>Login</Link>
              <Link href="/register" className={styles.startFreeBtn}>Start Free</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}