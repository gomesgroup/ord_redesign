"use client";
import React from "react";
import styles from "./LandingPage.module.css";

export default function LandingPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@300;400&display=swap"
      />
      <div className={styles.container}>
        {/* Background decorative elements */}
        <div className={styles.backgroundElements}>
          <div className={styles.bgCircle1} />
          <div className={styles.bgCircle2} />
          <div className={styles.bgCircle3} />
          <div className={styles.bgCircle4} />
          <div className={styles.bgCircle5} />
        </div>

        {/* Header Navigation */}
        <header className={styles.header}>
          <img
            src="/logo.png"
            alt="ORD Logo"
            className={styles.logo}
          />
          <nav className={styles.navigation}>
            <div className={styles.navItem}>About</div>
            <div className={styles.navItem}>Docs</div>
            <div className={styles.navItem}>Contribute</div>
          </nav>
          <div className={styles.mobileMenu}>
            <i className="ti ti-menu-2" />
          </div>
        </header>

        {/* Main Search Section */}
        <main className={styles.mainContent}>
          <h1 className={styles.mainTitle}>
            Search chemistry reaction datasets
          </h1>
          <div className={styles.searchContainer}>
            <div className={styles.searchInputWrapper}>
              <input
                type="text"
                className={styles.searchInput}
              />
              <button className={styles.searchButton}>
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.searchIcon}
                >
                  <path
                    d="M29.5 29.5L22.975 22.975M26.5 14.5C26.5 21.1274 21.1274 26.5 14.5 26.5C7.87258 26.5 2.5 21.1274 2.5 14.5C2.5 7.87258 7.87258 2.5 14.5 2.5C21.1274 2.5 26.5 7.87258 26.5 14.5Z"
                    stroke="#757575"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <button className={styles.drawButton}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={styles.drawIcon}
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M23.4551 7.94961C24.1809 7.23304 24.1817 6.06995 23.4569 5.35239L18.5945 0.5382C17.8705 -0.178696 16.6961 -0.179503 15.9711 0.5364L2.35582 13.9793C1.99158 14.3389 1.73522 14.7914 1.61525 15.2864L0.0528564 21.7339C-0.279376 23.105 1.00962 24.3195 2.37753 23.9243L8.61895 22.1212C9.06683 21.9917 9.47464 21.753 9.80492 21.4269L23.4551 7.94961ZM17.9669 10.7746L8.49406 20.1274C8.38403 20.2361 8.24806 20.3157 8.09876 20.3588L2.92688 21.853C2.45029 21.9906 2.00274 21.5621 2.11957 21.08L3.41978 15.7145C3.45977 15.5495 3.54522 15.3987 3.66664 15.2788L13.1031 5.96183L17.9669 10.7746ZM19.2804 9.47778L14.4166 4.66497L16.6325 2.47713C16.9924 2.12183 17.5711 2.12223 17.9305 2.47804L21.4809 5.99322C21.8461 6.35479 21.8456 6.94499 21.48 7.30604L19.2804 9.47778Z"
                  fill="#757575"
                />
              </svg>
            </button>
          </div>
        </main>

        {/* About Section */}
        <section className={styles.aboutSection}>
          <div className={styles.aboutContent}>
            <h2 className={styles.aboutTitle}>Open Reaction Database</h2>
            <p className={styles.aboutDescription}>
              The Open Reaction Database (ORD) is an open-access schema and
              infrastructure for structuring and sharing organic reaction data,
              including a centralized data repository. The ORD schema supports
              conventional and emerging technologies, from benchtop reactions to
              automated high-throughput experiments and flow chemistry. Our
              vision is that a consistent data representation and infrastructure
              to support data sharing will enable downstream applications that
              will greatly improve the state of the art with respect to
              computer-aided synthesis planning, reaction prediction, and other
              predictive chemistry tasks.
            </p>
          </div>
        </section>

        {/* Statistics Section */}
        <section className={styles.statisticsSection}>
          <div className={styles.statisticsContainer}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>314</div>
              <div className={styles.statLabel}>datasets</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>15926</div>
              <div className={styles.statLabel}>reactions</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>535</div>
              <div className={styles.statLabel}>contributors</div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
