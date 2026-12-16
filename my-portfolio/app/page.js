"use client";

import { useState, useRef, useEffect, useCallback } from "react";

import styles from "./home.module.css";

import GridTail from "./components/GridTail";

import Navbar from "./components/Navbar";

import themeStyles from "./context/ThemeButton.module.css";

import {ThemeProvider,useTheme,} from "./context/ThemeContext";


export default function Home() {
  return (
    <ThemeProvider>
      <HomeContent />
    </ThemeProvider>
  );
}




function HomeContent() {
  const { darkmode, toggleTheme } = useTheme();

  // CERTIFICATE CAROUSEL
  const certificates = [
    { id: 1, src: "/sample images (1).jpg", alt: "Certificate 1" },
    { id: 2, src: "/sample images (1).jpg", alt: "Certificate 2" },
    { id: 3, src: "/sample images (1).jpg", alt: "Certificate 3" },
  ];

  const [active, setActive] = useState(0);
  const touchStartX = useRef(null);
  const total = certificates.length;
  const current = certificates[active];

  const rotateNext = useCallback(
    () => setActive((prev) => (prev + 1) % total),
    [total]
  );

  const rotatePrevious = useCallback(
    () => setActive((prev) => (prev - 1 + total) % total),
    [total]
  );

  // Shortest signed distance from the active card (wraps around)
  const getOffset = (index) => {
    const half = Math.floor(total / 2);
    return ((index - active + total + half) % total) - half;
  };

  const getPosition = (offset) => {
    if (offset === 0) return "center";
    if (offset === -1) return "left";
    if (offset === 1) return "right";
    return offset < 0 ? "hidden_left" : "hidden_right";
  };

  // Keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") rotateNext();
      if (e.key === "ArrowLeft") rotatePrevious();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rotateNext, rotatePrevious]);

  // Swipe support
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) diff < 0 ? rotateNext() : rotatePrevious();
    touchStartX.current = null;
  };
  return (
    <div
      className={`${styles.page} ${
        darkmode ? styles.dark : styles.light
      }`}
    >
      <Navbar />

      <main>

      <button
        className={themeStyles.themeButton}
        onClick={toggleTheme}

        // DISABLING KEYBOARD ON THEME CHANGER BUTTON {violet,13}
        onKeyDown={(e) => {
          // Completely disable Space and Enter key triggers on this button
          if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
            e.preventDefault();
          }
        }}

        onKeyUp={(e) => {
          // Completely disable Space and Enter key triggers on this button
          if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
            e.preventDefault();
          }
        }}
      >
        <img
          src={darkmode ? "/icon-sun.png" : "/icon-moon.png"}
          alt={darkmode ? "Light-Mode" : "Dark-Mode"}
          className={themeStyles.themeIcon}
        />
      </button>


        {/*PROFILE AND SHORT INTRO SECTION {violet,3}*/}
        {/* =============================  */}
        {/* PROFILE AND SHORT INTRODUCTION */}
        {/* =============================  */}

        <section className={styles.Profile_Preview}>
          <GridTail />

          <div className={`${styles.profile} ${darkmode ? styles.dark : styles.light}`}>
            <img src="/sample.jpg" alt="profile-image" className={styles.profile_image}></img>
            
            <div className={styles.profile_description}>
              <h1>JEM</h1>
              <p className={'PixelForParagraph'}>Full-stack Web Developer passionate about creating modern and interactive web experiences.</p>

              <div className={styles.social_media}>
                <a href="#" target="_blank" rel="noopener noreferrer"><img src="#" alt="facebook" className={styles.social_icon}></img></a>
                <a href="#" target="_blank" rel="noopener noreferrer"><img src="#" alt="instagram" className={styles.social_icon}></img></a>
                <a href="#" target="_blank" rel="noopener noreferrer"><img src="#" alt="telegram" className={styles.social_icon}></img></a>
              </div>
            </div>
          </div>
          
          <div className={`${styles.statistical_container} ${darkmode ? styles.dark : styles.light}`}>
              <div className={styles.stat}>
                <a href="Project"  rel="noopener noreferrer"><h2>15+</h2>
                <p>Project</p>
                </a>
              </div>

              <div className={styles.stat}>
                <a href="Skills"  rel="noopener noreferrer"><h2>10+</h2>
                <p>Skills</p>
                </a>
              </div>

              <div className={styles.stat}>
                <a href="Clients"  rel="noopener noreferrer"><h2>20+</h2>
                <p>Clients</p>
                </a>
              </div>
          </div>
        </section>


        {/*ABOUT/EXPERIENCE SECTION {violet,3}*/}
        {/* =========================  */}
        {/* ABOUT ME AND MY EXPERIENCE */}
        {/* =========================  */}
        
        <section className={styles.About_Preview}>

          <div className={styles.Experience_overview}>
            <h1 className={`font_style_title`}>EXPERIENCE</h1>
            <hr/>
            <h4 className={`font_style_header`}> Full-Stack Web Developer</h4>
            <h4 className={`font_style_header`}>UI/UX Designer</h4>
            <h4 className={`font_style_header`}>Graphic Designer</h4>
            <h4 className={`font_style_header`}>Game Developer</h4>
          </div>

          <br/>

          {/* ========================= */}
          {/* TECH STACK */}
          {/* ========================= */}
          <div className={styles.tech_stack_overview}>
            <legend><h1 className={`font_style_title`}>Tech Stack</h1></legend>

            <div className={styles.stack_container01}>

              <div className={styles.stack01}>
                <img src="#" alt=""></img>
                <span>Html</span>
              </div>

              <div className={styles.stack02}>
                <img src="#" alt=""></img>
                <span>Css</span>
              </div>

              <div className={styles.stack03}>
                <img src="#" alt=""></img>
                <span>Javascript</span>
              </div>

              <div className={styles.stack04}>
                <img src="#" alt=""></img>
                <span>Python</span>
              </div>

              <div className={styles.stack05}>
                <img src="#" alt=""></img>
                <span>React.Js</span>
              </div>

            </div>
          </div>
        </section>

        {/*PROJECT SECTION  {violet,3}*/}
        {/* ========================= */}
        {/* PROJECTS SECTION          */}
        {/* ========================= */}

        <section className={styles.Project_section} draggable="false">
          
          <h1 className={`font_style_title`}>PROJECTS</h1>
            
            <div className={styles.project_container}>
              

              {/* ----- Project 01: Adventure Games ----- */}
              <div className={styles.projectCard}>
                <div className={styles.project_Header}>
                  <span className={`${styles.project_Status} font_style_header`}>
                    <span className={styles.status_Dot}></span>
                    Live
                  </span>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.view_Link} font_style_header`}
                  >
                    View <span>→</span>
                  </a>
                </div>

                <div className={styles.image_Container}>
                  <img src="./sample images (1).jpg" alt="Project01" className={styles.project_Image} />
                </div>

                <div className={styles.project_Info}>
                  <h3 className={`font_style_header`}>Adventure Games</h3>
                  <p className={`font_style_header`}><i>Academic Project</i></p>
                </div>
              </div>

              {/* ----- Project 02: JRB Website ----- */}
              <div className={styles.projectCard}>
                <div className={styles.project_Header}>
                  <span className={`${styles.project_Status} font_style_header`}>
                    <span className={styles.status_Dot}></span>
                    Live
                  </span>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.view_Link} font_style_header`}
                  >
                    View <span>→</span>
                  </a>
                </div>

                <div className={styles.image_Container}>
                  <img src="./sample images (1).jpg" alt="Project02" className={styles.project_Image} />
                </div>

                <div className={styles.project_Info}>
                  <h3 className={`font_style_header`}>JRB Website</h3>
                  <p className={`font_style_header`}><i>Architecte Website</i></p>
                </div>
              </div>

              {/* ----- Project 03: Background Remover ----- */}
              <div className={styles.projectCard}>
                <div className={styles.project_Header}>
                  <span className={`${styles.project_Status} font_style_header`}>
                    <span className={styles.status_Dot}></span>
                    Live
                  </span>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.view_Link} font_style_header`}
                  >
                    View <span>→</span>
                  </a>
                </div>

                <div className={styles.image_Container}>
                  <img src="./sample images (1).jpg" alt="Project03" className={styles.project_Image} />
                </div>

                <div className={styles.project_Info}>
                  <h3 className={`font_style_header`}>Background Remover</h3>
                  <p className={`font_style_header`}><i>Background Image Remover</i></p>
                </div>
              </div>
            </div>
        </section>

        {/*DESIGN AND PHOTO MANIPULATION - SECTION     {violet,3}*/}
        {/* =================================  */}
        {/* GRAPHIC DESIGN AND PHOTO EDITING   */}
        {/* =================================  */}
        
        <section className={styles.design_section}>
          <div className={styles.design_container}>
            <h1 className={`font_style_title`}>GRAPHIC DESIGN</h1>

            <div className={styles.design_grid}>
              {/* Certificate Card 1 */}
              <div className={styles.card}>
                <img
                  src="./sample images (1).jpg"
                  alt="Social_Media_Design"
                  className={styles.design_Image}
                />
                <div className={styles.card__content}>
                  <h3 className={styles.card__title}>Social Media Design</h3>
                  <p className={styles.card__description}>
                    Certified in modern responsive design, HTML, CSS, and frontend framework architecture.
                  </p>
                </div>
              </div>

              {/* Certificate Card 2 */}
              <div className={styles.card}>
                <img
                  src="./sample images (1).jpg"
                  alt="Photo_Manipulation_Design"
                  className={styles.design_Image}
                />
                <div className={styles.card__content}>
                  <h3 className={styles.card__title}>Photo Manipulation & Editing</h3>
                  <p className={styles.card__description}>
                    Interactive interface engineering, usability testing, and visual design system mastery.
                  </p>
                </div>
              </div>

              {/* Certificate Card 3 */}
              <div className={styles.card}>
                <img
                  src="./sample images (1).jpg"
                  alt="Advertising_Design"
                  className={styles.design_Image}
                />
                <div className={styles.card__content}>
                  <h3 className={styles.card__title}>Advertising & Promotional Design</h3>
                  <p className={styles.card__description}>
                    Advanced proficiency in asynchronous programming, ES6+, and DOM manipulation.
                  </p>
                </div>
              </div>

              {/* Certificate Card 4 */}
              <div className={styles.card}>
                <img
                  src="./sample images (1).jpg"
                  alt="UI/UX_Design"
                  className={styles.design_Image}
                />
                <div className={styles.card__content}>
                  <h3 className={styles.card__title}>UI/UX & Web Design</h3>
                  <p className={styles.card__description}>
                    Building modular components, custom hooks, and scalable state management setups.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>


      {/*CERTIFICATION CARD - SECTION     {violet,3}*/}
      {/* =================================  */}
      {/* OVERALL CERTIFICATION              */}
      {/* =================================  */}
      <section className={styles.certificate_section}>
        <div className={styles.certificate_container}>
          <h1 className="font_style_title">ACHIEVEMENTS</h1>

          <div className={styles.certificate_carousel}>

            <div
              className={styles.certificate_cards}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {certificates.map((certificate, index) => {
                const offset = getOffset(index);
                const position = getPosition(offset);
                return (
                  <div
                    key={certificate.id}
                    className={`${styles.certificate_card} ${styles[position]}`}
                    onClick={() => {
                      if (offset === -1) rotatePrevious();
                      if (offset === 1) rotateNext();
                    }}
                    aria-hidden={offset !== 0}
                  >
                    <img
                      src={certificate.src}
                      alt={certificate.alt}
                      draggable="false"
                    />
                  </div>
                );
              })}
            </div>


          </div>

          {/* Centered caption – key re-triggers the fade animation */}
          <p key={current.id} className={styles.certificate_caption}>
            {current.title || current.alt}
          </p>

          <div className={styles.certificate_dots} role="tablist">
            {certificates.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to certificate ${i + 1}`}
                className={`${styles.dot} ${i === active ? styles.dot_active : ""}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </section>



      </main>
    </div>
  );
}