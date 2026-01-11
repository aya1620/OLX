import React, { useState } from "react";
import Link from "next/link";
import styles from "../styles/Navbar.module.css";
import Logo from "../assets/OLX.png";
import Image from "next/image";
import { useRouter } from "next/router";
import { useLanguage } from "../context/LanguageContext";

export const Navbar = () => {
  const { language: lang, setLanguage: setLang } = useLanguage();
  const [query, setQuery] = useState<string>("");
  const router = useRouter();

  return (
    <nav
      className={`${styles.navbar} ${lang === "ar" ? styles.rtl : ""}`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className={styles.logo}>
        <Link href="/">
          <Image src={Logo} alt="OLX Logo" width={120} height={40} />
        </Link>
      </div>

      <ul className={styles.navLinks}>
        <li>
          <Link href="/">{lang === "ar" ? "الرئيسية" : "Home"}</Link>
        </li>
        <li>
          <Link href="/post-ad">{lang === "ar" ? "أنشر إعلان" : "Post An Ad"}</Link>
        </li>
      </ul>

      <form
        className={styles.searchForm}
        onSubmit={(e) => {
          e.preventDefault();
          const q = query.trim();
          if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
        }}
        role="search"
      >
        <input
          className={styles.search}
          type="search"
          placeholder={lang === "ar" ? "ابحث..." : "Search..."}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search"
        />
        <button className={styles.searchBtn} type="submit">
          {lang === "ar" ? "بحث" : "Search"}
        </button>
      </form>
      <div className={styles.switch} role="group" aria-label="Language selector">
        <button
          className={lang === "en" ? styles.langActive : styles.langBtn}
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
        >
          English
        </button>
        <button
          className={lang === "ar" ? styles.langActive : styles.langBtn}
          onClick={() => setLang("ar")}
          aria-pressed={lang === "ar"}
        >
          العربية
        </button>
      </div>
    </nav>

  );
};
