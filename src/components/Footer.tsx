import React from 'react';
import styles from '../styles/Footer.module.css';

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.section}>
                        <h3 className={styles.title}>Popular Categories</h3>
                        <span className={styles.link}>Cars</span>
                        <span className={styles.link}>Flats for rent</span>
                        <span className={styles.link}>Mobile Phones</span>
                        <span className={styles.link}>Jobs</span>
                    </div>
                    <div className={styles.section}>
                        <h3 className={styles.title}>Trending Searches</h3>
                        <span className={styles.link}>Bikes</span>
                        <span className={styles.link}>Watches</span>
                        <span className={styles.link}>Books</span>
                        <span className={styles.link}>Dogs</span>
                    </div>
                    <div className={styles.section}>
                        <h3 className={styles.title}>About Us</h3>
                        <span className={styles.link}>Contact Us</span>
                        <span className={styles.link}>OLX for Businesses</span>
                    </div>
                    <div className={styles.section}>
                        <h3 className={styles.title}>OLX</h3>
                        <span className={styles.link}>Help</span>
                        <span className={styles.link}>Sitemap</span>
                        <span className={styles.link}>Terms of use</span>
                        <span className={styles.link}>Privacy Policy</span>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        © 2026 OLX Lebanon. All rights reserved.
                    </div>
                    <div className={styles.socials}>
                        <div className={styles.socialIcon}>fb</div>
                        <div className={styles.socialIcon}>ig</div>
                        <div className={styles.socialIcon}>tw</div>
                        <div className={styles.socialIcon}>yt</div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
