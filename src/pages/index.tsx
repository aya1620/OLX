// pages/index.tsx
import React from "react";
import { Navbar } from "../components/Navbar";
import { Categories, Category } from "../components/Categories";
import { Footer } from "../components/Footer";
import { GetServerSideProps } from "next";
import { useLanguage } from "../context/LanguageContext";
import banner from "../assets/Banner.png";
import styles from "../styles/Home.module.css";
import mobile1 from "../assets/mobile1.webp";
import mobile2 from "../assets/mobile2.webp";
import mobile3 from "../assets/mobile3.webp";
import car1 from "../assets/car1.webp";
import car2 from "../assets/car2.webp";
import car3 from "../assets/car3.webp";
import app1 from "../assets/app1.webp";
import app2 from "../assets/app2.webp";
import app3 from "../assets/app3.webp";

interface Ad {
  id: number;
  title: string;
  price: number;
  category: string;
  img: string;
}

interface Home {
  categories: Category[];
}

export default function Home({ categories }: Home) {
  const { language } = useLanguage();
  const image = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (image.current) {
        const scrolled = window.scrollY;
        image.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const t = {
    mobilePhones: language === 'ar' ? 'هواتف محمولة' : 'Mobile Phones',
    carsForSale: language === 'ar' ? 'سيارات للبيع' : 'Cars for Sale',
    apartmentsForRent: language === 'ar' ? 'شقق وفلل للإيجار' : 'Apartments & Villas For Rent',
    viewMore: language === 'ar' ? 'عرض المزيد' : 'View more',
    featured: language === 'ar' ? 'مميّز' : 'Featured',
  };

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar />

      <div className={styles.banner}>
        <img
          ref={image}
          src={banner.src}
        />
      </div>

      <Categories categories={categories} />

      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t.mobilePhones}</h2>
          <a href="#" className={styles.viewMore}>{t.viewMore}</a>
        </div>
        <div className={styles.Ads}>

          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={mobile1.src} />
              <span className={styles.featuredTag}>{t.featured}</span>
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$1100</div>
              <h3 className={styles.adTitle}>samsung fold 6 special edition 512gb</h3>
              <div className={styles.adMeta}>
                <span>Verdun, Beirut</span>
                <span>Today</span>
              </div>
            </div>
          </div>


          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={mobile2.src} />
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$800</div>
              <h3 className={styles.adTitle}>14 pro max 256</h3>
              <div className={styles.adMeta}>
                <span>Jounieh, Keserwan</span>
                <span>Yesterday</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={mobile3.src} />
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$650</div>
              <h3 className={styles.adTitle}>Xiaomi 13 Pro - Mint Condition</h3>
              <div className={styles.adMeta}>
                <span>Tripoli, Al Tal</span>
                <span>2 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t.carsForSale}</h2>
          <a href="#" className={styles.viewMore}>{t.viewMore}</a>
        </div>
        <div className={styles.Ads}>

          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={car1.src} />
              <span className={styles.featuredTag}>{t.featured}</span>
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$85,000</div>
              <h3 className={styles.adTitle}>BMW M4 Competition 2023 - 0km</h3>
              <div className={styles.adMeta}>
                <span>Dbayeh, Metn</span>
                <span>Today</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={car2.src} />
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$14,600</div>
              <h3 className={styles.adTitle}>2017 NISSAN ROGUE SV AWD [LOW MILEGE]</h3>
              <div className={styles.adMeta}>
                <span>Downtown, Beirut</span>
                <span>Yesterday</span>
              </div>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={car3.src} />
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$16,700</div>
              <h3 className={styles.adTitle}>Hyundai Tucson 2016</h3>
              <div className={styles.adMeta}>
                <span>Minet El Hoson, Metn</span>
                <span>2 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t.apartmentsForRent}</h2>
          <a href="#" className={styles.viewMore}>{t.viewMore}</a>
        </div>
        <div className={styles.Ads}>
          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={app1.src} />
              <span className={styles.featuredTag}>{t.featured}</span>
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$2,500/mo</div>
              <h3 className={styles.adTitle}>Luxury 3BR Apartment with Sea View</h3>
              <div className={styles.adMeta}>
                <span>Raouche, Beirut</span>
                <span>Today</span>
              </div>
            </div>
          </div>


          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={app2.src} />
            </div>

            <div className={styles.adContent}>
              <div className={styles.price}>$4,000/mo</div>
              <h3 className={styles.adTitle}>Modern Villa with Private Pool</h3>
              <div className={styles.adMeta}>
                <span>Faqra, Keserwan</span>
                <span>Yesterday</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.imgCont}>
              <img src={app3.src} />
            </div>
            <div className={styles.adContent}>
              <div className={styles.price}>$800/mo</div>
              <h3 className={styles.adTitle}>Cozy Studio in Mar Mikhael</h3>
              <div className={styles.adMeta}>
                <span>Mar Mikhael, Beirut</span>
                <span>3 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {

  let categoryList: Category[] = [];

  try {
    const response = await fetch("https://www.olx.com.lb/api/categories");

    const data = await response.json();
    categoryList = data || [];
  } catch (err) {

    console.error("Could not fetch categories:", err);
  }

  return {
    props: {
      ads: [],
      categories: categoryList,
    },
  };
};

