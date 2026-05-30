import Link from "next/link";
import styles from "./page.module.css";
import StatsRow from "./components/StatsRow";
import FeatureCards from "./components/FeatureCards";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar />

      {/* Main content */}
      <main className={styles.main}>
        {/* Background gradient */}
        <div className={styles.bgGradient} />

        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            {/* Badge */}
            <div className={styles.heroBadgeWrapper}>
              <div className={styles.heroBadge}>
                <svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 15L3.75 9.75H0L6.75 0H8.25L7.5 6H12L4.5 15H3V15" fill="#ADC6FF" />
                </svg>
                <span className={styles.badgeText}>V2.0 NEURAL ENGINE LIVE</span>
              </div>
            </div>

            {/* Heading */}
            <div className={styles.heroHeadingWrapper}>
              <h1 className={styles.heroHeading}>
                Ace Your Next{"\n"}Interview with AI
              </h1>
            </div>

            {/* Description */}
            <p className={styles.heroDescription}>
              Practice with enterprise-grade AI, get real-time feedback on your technical and behavioral skills, and land your dream job at top-tier tech firms.
            </p>

            {/* CTA Buttons */}
            <div className={styles.heroButtons}>
              <Link href="/interview" className={styles.primaryBtn}>
                <span>Start Free Interview</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.175 9H0V7H12.175L6.575 1.4L8 0L16 8L8 16L6.575 14.6L12.175 9V9" fill="#002E6A" />
                </svg>
              </Link>
              <Link href="/upload" className={styles.secondaryBtn}>
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17H9V12.825L10.6 14.425L12 13L8 9L4 13L5.425 14.4L7 12.825V17V17M2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H10L16 6V18C16 18.55 15.8042 19.0208 15.4125 19.4125C15.0208 19.8042 14.55 20 14 20H2V20M9 7V2H2V2V2V18V18V18H14V18V18V7H9V7M2 2V2V7V7V2V7V7V18V18V18V18V18V18V2V2V2V2" fill="#DEE1F7" />
                </svg>
                <span>Upload Your CV</span>
              </Link>
            </div>

            {/* Stats */}
            <StatsRow />
          </div>

          {/* Score Card */}
          <div className={styles.scoreCardArea}>
            <div className={styles.scoreCardContainer}>
              {/* Glow effects */}
              <div className={styles.glowBlue} />
              <div className={styles.glowPurple} />

              {/* Card */}
              <div className={styles.scoreCard}>
                {/* Header */}
                <div className={styles.cardHeader}>
                  <div className={styles.cardHeaderLeft}>
                    <span className={styles.cardLabel}>Interview Performance</span>
                    <span className={styles.cardTitle}>Senior Systems</span>
                  </div>
                  <div className={styles.aiChip}>
                    <div className={styles.aiChipIcon}>
                      <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.33333 10.6667C0.966667 10.6667 0.652778 10.5361 0.391667 10.275C0.130556 10.0139 0 9.7 0 9.33333V1.33333C0 0.966667 0.130556 0.652778 0.391667 0.391667C0.652778 0.130556 0.966667 0 1.33333 0H9.33333C9.7 0 10.0139 0.130556 10.275 0.391667C10.5361 0.652778 10.6667 0.966667 10.6667 1.33333V4.33333L13.3333 1.66667V9L10.6667 6.33333V9.33333C10.6667 9.7 10.5361 10.0139 10.275 10.275C10.0139 10.5361 9.7 10.6667 9.33333 10.6667H1.33333V10.6667M1.33333 9.33333H9.33333V1.33333H1.33333V9.33333Z" fill="white" />
                      </svg>
                    </div>
                    <span className={styles.aiChipText}>AI Analysis Live</span>
                  </div>
                </div>

                {/* Circular Score */}
                <div className={styles.circleScoreWrapper}>
                  <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.circleScoreSvg}>
                    <g clipPath="url(#clip0_score)">
                      <path d="M80 150C118.634 150 150 118.634 150 80C150 41.3659 118.634 10 80 10C41.3659 10 10 41.3659 10 80C10 118.634 41.3659 150 80 150V150" stroke="#25293A" strokeWidth="12" />
                      <g filter="url(#filter0_score)">
                        <path d="M80 150C118.634 150 150 118.634 150 80C150 41.3659 118.634 10 80 10C41.3659 10 10 41.3659 10 80C10 118.634 41.3659 150 80 150V150" stroke="#4AE176" strokeWidth="12" strokeLinecap="round" shapeRendering="crispEdges" />
                      </g>
                    </g>
                    <defs>
                      <filter id="filter0_score" x="-6" y="-6" width="172" height="172" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset />
                        <feGaussianBlur stdDeviation="5" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0.290196 0 0 0 0 0.882353 0 0 0 0 0.462745 0 0 0 1 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
                      </filter>
                      <clipPath id="clip0_score">
                        <rect width="160" height="160" fill="white" transform="matrix(0 -1 1 0 0 160)" />
                      </clipPath>
                    </defs>
                  </svg>
                  <div className={styles.circleScoreLabel}>
                    <span className={styles.circleScoreValue}>8.5</span>
                    <span className={styles.circleScoreMax}>/ 10.0</span>
                  </div>
                </div>

                {/* Score badges */}
                <div className={styles.scoreBadges}>
                  <div className={styles.scoreBadge}>
                    <div className={styles.badgeCheckIcon}>
                      <svg width="38" height="37" viewBox="0 0 38 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="38" height="37" rx="8" fill="#4AE176" fillOpacity="0.1" />
                        <path d="M15.6 29L13.7 25.8L10.1 25L10.45 21.3L8 18.5L10.45 15.7L10.1 12L13.7 11.2L15.6 8L19 9.45L22.4 8L24.3 11.2L27.9 12L27.55 15.7L30 18.5L27.55 21.3L27.9 25L24.3 25.8L22.4 29L19 27.55L15.6 29V29M17.95 22.05L23.6 16.4L22.2 14.95L17.95 19.2L15.8 17.1L14.4 18.5L17.95 22.05V22.05" fill="#4AE176" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Score metrics */}
                <div className={styles.scoreMetrics}>
                  <div className={styles.metricBox}>
                    <span className={styles.metricLabel}>Technical Score</span>
                    <span className={styles.metricValue}>92%</span>
                  </div>
                  <div className={styles.metricBox}>
                    <span className={styles.metricLabel}>Communication</span>
                    <span className={styles.metricValue}>78%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.featuresSection}>
          <div className={styles.featuresSectionInner}>
            <div className={styles.featuresHeadingBlock}>
              <h2 className={styles.featuresHeading}>Precision Engineering for Career Success</h2>
              <p className={styles.featuresSubheading}>
                We use state-of-the-art Large Language Models and biometric voice analysis to provide a clinical assessment of your interview readiness.
              </p>
            </div>

            <FeatureCards />
          </div>
        </section>

        {/* CTA Banner */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaBanner}>
            <div className={styles.ctaBannerBg} />
            <h2 className={styles.ctaHeading}>Ready to break into big tech?</h2>
            <p className={styles.ctaSubheading}>
              Join thousands of engineers who used PRECIZE AI to secure positions at Google, Netflix, and Amazon.
            </p>
            <div className={styles.ctaButtons}>
              <Link href="/interview" className={styles.ctaPrimaryBtn}>Get Started For Free</Link>
              <button className={styles.ctaSecondaryBtn}>View Sample Report</button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          {/* Brand column */}
          <div className={styles.footerBrandCol}>
            <span className={styles.footerBrandName}>PRECIZE AI</span>
            <p className={styles.footerTagline}>© 2024 PRECIZE AI. Cinematic technical career advancement.</p>
            <div className={styles.footerSocialLinks}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.65 20C1.75 20 1.08333 19.8167 0.65 19.45C0.216667 19.0833 0 18.5333 0 17.8C0 16.8333 0.408333 16.2167 1.225 15.95C2.04167 15.6833 3.00833 15.55 4.125 15.55H4.65V14.15C4.65 13.5833 4.64167 13.1208 4.625 12.7625C4.60833 12.4042 4.55833 12.1083 4.475 11.875C4.39167 11.6417 4.29583 11.4792 4.1875 11.3875C4.07917 11.2958 3.93333 11.25 3.75 11.25C3.6 11.25 3.4625 11.275 3.3375 11.325C3.2125 11.375 3.10833 11.4417 3.025 11.525C2.95833 11.6083 2.91667 11.6958 2.9 11.7875C2.88333 11.8792 2.89167 11.975 2.925 12.075C3.025 12.2583 3.14167 12.4375 3.275 12.6125C3.40833 12.7875 3.475 12.9917 3.475 13.225C3.475 13.6417 3.32917 13.9958 3.0375 14.2875C2.74583 14.5792 2.39167 14.725 1.975 14.725C1.55833 14.725 1.20417 14.5792 0.9125 14.2875C0.620833 13.9958 0.475 13.6417 0.475 13.225C0.475 12.775 0.575 12.4083 0.775 12.125C0.975 11.8417 1.24583 11.6167 1.5875 11.45C1.92917 11.2833 2.325 11.1667 2.775 11.1C3.225 11.0333 3.70833 11 4.225 11C5.64167 11 6.625 11.2542 7.175 11.7625C7.725 12.2708 8 13.1667 8 14.45V18.125C8 18.4417 8.0375 18.675 8.1125 18.825C8.1875 18.975 8.31667 19.05 8.5 19.05C8.7 19.05 8.8625 18.9 8.9875 18.6C9.1125 18.3 9.19167 17.8333 9.225 17.2H9.5C9.45 18.2333 9.25417 18.9583 8.9125 19.375C8.57083 19.7917 8 20 7.2 20C6.48333 20 5.92083 19.8875 5.5125 19.6625C5.10417 19.4375 4.84167 19.1 4.725 18.65C4.55833 19.1333 4.3125 19.4792 3.9875 19.6875C3.6625 19.8958 3.21667 20 2.65 20ZM11.975 20C11.6417 20 11.3708 19.8625 11.1625 19.5875C10.9542 19.3125 10.9167 19.0167 11.05 18.7L13.6 11.975C13.7167 11.6917 13.9 11.4583 14.15 11.275C14.4 11.0917 14.6833 11 15 11C15.3167 11 15.6 11.0917 15.85 11.275C16.1 11.4583 16.2833 11.6917 16.4 11.975L18.95 18.7C19.0833 19.0167 19.0458 19.3125 18.8375 19.5875C18.6292 19.8625 18.3583 20 18.025 20C17.825 20 17.6417 19.9417 17.475 19.825C17.3083 19.7083 17.1833 19.55 17.1 19.35L16.6 17.9H13.4L12.9 19.35C12.8333 19.5333 12.7167 19.6875 12.55 19.8125C12.3833 19.9375 12.1917 20 11.975 20ZM3.875 19.275C4.09167 19.275 4.275 19.1042 4.425 18.7625C4.575 18.4208 4.65 18.0083 4.65 17.525V15.85C4.21667 15.85 3.9 15.9792 3.7 16.2375C3.5 16.4958 3.4 16.9167 3.4 17.5V17.775C3.4 18.375 3.43333 18.775 3.5 18.975C3.56667 19.175 3.69167 19.275 3.875 19.275ZM14.05 16.15H15.975L15 13.3L14.05 16.15Z" fill="#C2C6D6" />
              </svg>
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 20C14.1667 20 13.4583 19.7083 12.875 19.125C12.2917 18.5417 12 17.8333 12 17C12 16.9 12.025 16.6667 12.075 16.3L5.05 12.2C4.78333 12.45 4.475 12.6458 4.125 12.7875C3.775 12.9292 3.4 13 3 13C2.16667 13 1.45833 12.7083 0.875 12.125C0.291667 11.5417 0 10.8333 0 10C0 9.16667 0.291667 8.45833 0.875 7.875C1.45833 7.29167 2.16667 7 3 7C3.4 7 3.775 7.07083 4.125 7.2125C4.475 7.35417 4.78333 7.55 5.05 7.8L12.075 3.7C12.0417 3.58333 12.0208 3.47083 12.0125 3.3625C12.0042 3.25417 12 3.13333 12 3C12 2.16667 12.2917 1.45833 12.875 0.875C13.4583 0.291667 14.1667 0 15 0C15.8333 0 16.5417 0.291667 17.125 0.875C17.7083 1.45833 18 2.16667 18 3C18 3.83333 17.7083 4.54167 17.125 5.125C16.5417 5.70833 15.8333 6 15 6C14.6 6 14.225 5.92917 13.875 5.7875C13.525 5.64583 13.2167 5.45 12.95 5.2L5.925 9.3C5.95833 9.41667 5.97917 9.52917 5.9875 9.6375C5.99583 9.74583 6 9.86667 6 10C6 10.1333 5.99583 10.2542 5.9875 10.3625C5.97917 10.4708 5.95833 10.5833 5.925 10.7L12.95 14.8C13.2167 14.55 13.525 14.3542 13.875 14.2125C14.225 14.0708 14.6 14 15 14C15.8333 14 16.5417 14.2917 17.125 14.875C17.7083 15.4583 18 16.1667 18 17C18 17.8333 17.7083 18.5417 17.125 19.125C16.5417 19.7083 15.8333 20 15 20Z" fill="#C2C6D6" />
              </svg>
            </div>
          </div>

          {/* Product column */}
          <div className={styles.footerCol}>
            <span className={styles.footerColHeading}>PRODUCT</span>
            <ul className={styles.footerList}>
              <li><span className={styles.footerLink}>Features</span></li>
              <li><span className={styles.footerLink}>Pricing</span></li>
              <li><span className={styles.footerLink}>Success Stories</span></li>
            </ul>
          </div>

          {/* Company column */}
          <div className={styles.footerCol}>
            <span className={styles.footerColHeading}>COMPANY</span>
            <ul className={styles.footerList}>
              <li><span className={styles.footerLink}>About Us</span></li>
              <li><span className={styles.footerLink}>Career</span></li>
              <li><span className={styles.footerLink}>Twitter</span></li>
              <li><span className={styles.footerLink}>LinkedIn</span></li>
            </ul>
          </div>

          {/* Legal column */}
          <div className={styles.footerCol}>
            <span className={styles.footerColHeading}>LEGAL</span>
            <ul className={styles.footerList}>
              <li><span className={styles.footerLink}>Privacy</span></li>
              <li><span className={styles.footerLink}>Terms</span></li>
              <li><span className={styles.footerLink}>Cookie Policy</span></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
