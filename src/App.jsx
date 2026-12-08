import React, { useEffect, useRef } from "react";

const frameModules = import.meta.glob("/bg-animation/ezgif-frame-*.jpg", {
  eager: true,
  import: "default",
  query: "?url",
});
const brownieFrames = Object.entries(frameModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);
const whatsappNumber = "919655259625";

function getWhatsAppOrderLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function ScrollProgress() {
  useEffect(() => {
    const bar = document.querySelector(".scroll-progress i");
    function updateProgress() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? window.scrollY / total : 0;
      if (bar) bar.style.transform = `scaleX(${progress})`;
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><i /></div>;
}

function AmbientCursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    const cursor = document.querySelector(".ambient-cursor");
    let frame;
    let x = -100;
    let y = -100;
    function move(event) {
      x = event.clientX;
      y = event.clientY;
      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          if (cursor) cursor.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0)`;
          frame = null;
        });
      }
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div className="ambient-cursor" aria-hidden="true" />;
}

const flavours = [
  {
    name: "Dark Chocolate",
    englishDescription: "Deep cocoa, a fudgy centre, and generous chocolate chips.",
    tag: "THE CLASSIC",
    className: "flavour-dark",
    image: "/images/flavours/dark.jpeg",
    imageAlt: "Dark chocolate brownie topped with chocolate chips",
  },
  {
    name: "Milk Chocolate",
    englishDescription: "A mellow chocolate brownie finished with a nutty crunch.",
    tag: "CROWD FAVOURITE",
    className: "flavour-milk",
    image: "/images/flavours/milk.jpeg",
    imageAlt: "Milk chocolate brownie topped with nuts",
  },
  {
    name: "White Chocolate",
    englishDescription: "Creamy white-chocolate pieces over rich, dark brownie.",
    tag: "SWEET & CREAMY",
    className: "flavour-white",
    image: "/images/flavours/white.jpeg",
    imageAlt: "White chocolate brownie topped with almonds",
  },
  {
    name: "Pista",
    englishDescription: "Pistachio cream, brownie richness, and a delicate crunch.",
    tag: "PISTACHIO DREAM",
    className: "flavour-pista",
    image: "/images/flavours/pista.jpeg",
    imageAlt: "Pistachio brownie with pistachio cream",
  },
  {
    name: "Hazelnut Nutella",
    englishDescription: "Silky Nutella swirls with roasted hazelnut pieces.",
    tag: "NUTELLA LOVE",
    className: "flavour-hazelnut",
    image: "/images/flavours/hazelnut.jpeg",
    imageAlt: "Hazelnut Nutella brownie topped with nuts",
  },
  {
    name: "Biscoff",
    englishDescription: "Caramelised Biscoff spread, biscuit, and brownie bliss.",
    tag: "CARAMEL CRUNCH",
    className: "flavour-biscoff",
    image: "/images/flavours/biscoff.jpeg",
    imageAlt: "Biscoff brownie topped with biscuit crumbs",
  },
];

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="AK Bakers home">
        <span className="brand-mark">AK</span>
        <span className="brand-name">
          AK BAKERS<span>KUMBAKONAM · EST. WITH LOVE</span>
        </span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#flavours">Flavours</a>
        <a href="#our-story">Our Story</a>
        <a href="#visit">Explore</a>
      </nav>
      <a
        className="header-order"
        href={getWhatsAppOrderLink("வணக்கம் AK Bakers! Brownie order செய்ய விரும்புகிறேன்.")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="whatsapp-dot" aria-hidden="true" />
        WhatsApp Order <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

function ScrollHero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(null);
  const chapterRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { alpha: false });
    const images = brownieFrames.map(() => new Image());
    let currentFrame = 0;
    let drawQueued = false;

    function drawFrame() {
      const image = images[currentFrame];
      if (!image?.complete || !image.naturalWidth) return;

      const { width, height } = stage.getBoundingClientRect();
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      context.drawImage(
        image,
        (width - drawWidth) / 2,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );
    }

    function resizeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = stage.getBoundingClientRect();
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drawFrame();
    }

    function updateScroll() {
      const bounds = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -bounds.top / distance));
      currentFrame = Math.round(progress * (images.length - 1));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.max(progress, 0.015)})`;
      }
      if (chapterRef.current) {
        chapterRef.current.textContent = `${String(currentFrame + 1).padStart(2, "0")} / ${String(
          images.length,
        ).padStart(2, "0")}`;
      }
      if (!drawQueued) {
        drawQueued = true;
        window.requestAnimationFrame(() => {
          drawFrame();
          drawQueued = false;
        });
      }
    }

    images.forEach((image, index) => {
      image.onload = () => {
        if (index === currentFrame) drawFrame();
      };
      image.src = brownieFrames[index];
    });

    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    resizeCanvas();
    updateScroll();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", updateScroll);
      images.forEach((image) => {
        image.onload = null;
        image.src = "";
      });
    };
  }, []);

  return (
    <section className="hero-scroll" id="home" ref={sectionRef}>
      <div className="hero-stage" ref={stageRef}>
        <canvas
          className="hero-canvas"
          aria-label="சாக்லேட் brownie உருவாகும் காட்சி · Brownie crafted in chocolate"
          ref={canvasRef}
        />
        <div className="hero-shade" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-spark spark-one" aria-hidden="true" />
        <div className="hero-spark spark-two" aria-hidden="true" />
        <div className="hero-spark spark-three" aria-hidden="true" />

        <div className="hero-copy">
          <p className="eyebrow">
            <span />
            KUMBAKONAM · BAKED WITH LOVE
          </p>
          <h1>
            AK BAKERS
            <br />
            <em>Brownie Atelier</em>
          </h1>
          <p className="hero-tamil-title">கும்பகோணத்தின் பிரீமியம் பிரௌனி அனுபவம்</p>
          <p className="hero-description">
            அடர்ந்த சாக்லேட். மென்மையான நடுப்பகுதி. ஆறு தனித்துவமான சுவைகள்.
            <br />
            Small-batch brownies, made for your sweetest moments.
          </p>
          <a className="round-link" href="#flavours">
            Explore our six flavours <span aria-hidden="true">↘</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO MELT · ஸ்க்ரோல் செய்து ரசியுங்கள்</span>
          <div className="scroll-track">
            <i ref={progressRef} />
          </div>
          <span ref={chapterRef}>01 / 50</span>
        </div>
        <a
          className="hero-location"
          href="https://maps.google.com/?q=Mahamaham+Tank,+Kumbakonam"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="location-dot" />
          NEAR MAHAMAHAM TANK · KUMBAKONAM ↗
        </a>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="intro section-pad" id="our-story">
      <div className="section-kicker reveal">
        <span>02</span> KUMBAKONAM · AK BAKERS
      </div>
      <div className="intro-content reveal">
        <p className="intro-overline">FROM TEMPLE TOWN, WITH CHOCOLATE</p>
        <h2>
          ஒரு brownie.
          <br />
          ஒரு இனிய <em>நினைவு.</em>
        </h2>
        <div className="intro-bottom">
          <p>
            கும்பகோணத்தின் கோயில் நகரச் சூழலில், சாக்லேட்டின் செழுமையையும்
            brownie-யின் மென்மையையும் ஒன்றாக்கும் சிறிய bakery. உங்களுக்குப்
            பிடித்த ஆறு சுவைகளில் ஒன்றைத் தேர்ந்தெடுத்து, உங்கள் நாளை இனிமையாக்குங்கள்.
          </p>
          <span className="hand-note">Small-batch joy · Made in Kumbakonam</span>
        </div>
      </div>
      <div className="intro-stamp" aria-hidden="true">
        BAKED
        <br />
        WITH
        <br />
        LOVE
      </div>
    </section>
  );
}

function HeritageSection() {
  return (
    <section className="heritage reveal" aria-labelledby="heritage-title">
      <img
        className="heritage-image"
        src="/images/temples/mahamaham.jpg"
        alt="மாலை நேரத்தில் மகாமகக் குளத்தைச் சுற்றியுள்ள கோயில்களும் கும்பகோணம் நகரமும்"
        loading="lazy"
      />
      <div className="heritage-shade" />
      <div className="heritage-copy reveal">
        <p className="heritage-kicker">A SACRED TOWN · AN EVERYDAY DELIGHT</p>
        <h2 id="heritage-title">
          குளக்கரை அமைதி.
          <br />
          <em>சாக்லேட் இனிமை.</em>
        </h2>
        <p>
          மகாமகக் குளத்தைச் சுற்றி ஒரு நடை.
          <br />
          AK Bakers-ல் உங்களுக்குப் பிடித்த brownie.
        </p>
        <a
          className="heritage-link"
          href="https://maps.google.com/?q=Mahamaham+Tank,+Kumbakonam"
          target="_blank"
          rel="noopener noreferrer"
        >
          Find us near Mahamaham Tank <span aria-hidden="true">↗</span>
        </a>
      </div>
      <a
        className="heritage-credit"
        href="https://commons.wikimedia.org/wiki/File:Mahamaham_tank_panorama_(3).jpg"
        target="_blank"
        rel="noopener noreferrer"
      >
        Photo: Ssriram mt · CC BY-SA 4.0
      </a>
    </section>
  );
}

function FlavourCard({ flavour, index }) {
  function handleTilt(event) {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
  }
  function resetTilt(event) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }
  return (
    <article
      className={`flavour-card ${flavour.className} reveal`}
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
    >
      <div className="flavour-visual">
        <img src={flavour.image} alt={flavour.imageAlt} loading="lazy" decoding="async" />
        <span className="flavour-number">{String(index + 1).padStart(2, "0")} / 06</span>
        <span className="flavour-tag">{flavour.tag}</span>
      </div>
      <div className="flavour-info">
        <div>
          <h3>{flavour.name}</h3>
          <p className="flavour-english">{flavour.englishDescription}</p>
        </div>
        <a
          className="flavour-order"
          href={getWhatsAppOrderLink(
            `வணக்கம் AK Bakers! ${flavour.name} brownie order செய்ய விரும்புகிறேன்.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${flavour.name} on WhatsApp`}
        >
          Order this flavour <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function FlavoursSection() {
  return (
    <section className="flavours section-pad" id="flavours">
      <div className="flavours-heading">
        <div className="section-kicker reveal">
          <span>01</span> ஆறு சுவைகள் · ஒரே brownie காதல்
        </div>
        <div className="flavours-title reveal">
          <p className="english-label">THE AK BAKERS BROWNIE COLLECTION</p>
          <h2>
            ஆறு சுவைகள்.
            <br />
            <em>உங்கள் தேர்வு.</em>
          </h2>
          <p>
            ஒவ்வொரு துண்டிலும் புதிதாகச் சுட்ட brownie-யின் மென்மை.
            <br />
            Six signature flavours. One unforgettable bite.
          </p>
        </div>
      </div>
      <div className="flavour-grid">
        {flavours.map((flavour, index) => (
          <FlavourCard key={flavour.name} flavour={flavour} index={index} />
        ))}
      </div>
      <p className="flavour-footnote reveal">
        கும்பகோணப் பயணத்தில், மறக்க முடியாத ஒரு இனிய இடைவேளை. · A sweet pause in temple town.
      </p>
    </section>
  );
}

function VisitSection() {
  return (
    <section className="visit section-pad" id="visit">
      <div className="visit-ornament" aria-hidden="true">
        ✳
      </div>
      <div className="visit-copy reveal">
        <div className="section-kicker">
          <span>03</span> கோயில் நகரத்தில் எங்களைத் தேடி வாருங்கள்
        </div>
        <p className="visit-overline">YOUR SWEET STOP IN TEMPLE TOWN</p>
        <h2>
          மகாமகக் குளம் அருகே
          <br />
          <em>சந்திப்போம்.</em>
        </h2>
        <p className="visit-description">
          கோயில்களின் நகரைச் சுற்றிப் பார்த்துவிட்டு, ஒரு brownie இடைவேளை.
          <br />
          Come by for a little something sweet.
        </p>
        <div className="visit-actions">
          <a
            className="visit-button"
            href="https://maps.google.com/?q=Mahamaham+Tank,+Kumbakonam"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <span>↗</span>
          </a>
          <a
            className="visit-whatsapp"
            href={getWhatsAppOrderLink("வணக்கம் AK Bakers! Brownie order செய்ய விரும்புகிறேன்.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Order on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="visit-card reveal">
        <img
          src="/images/temples/ramaswamy.jpg"
          alt="கும்பகோணம் ராமசுவாமி கோயிலின் வண்ணமயமான கோபுரம்"
          loading="lazy"
        />
        <div className="visit-card-shade" />
        <div className="visit-card-copy">
          <span className="visit-card-label">FIND AK BAKERS</span>
          <span className="visit-card-place">
            Kumbakonam
            <br />
            <em>Temple Town, Tamil Nadu</em>
          </span>
          <span className="visit-card-rule" />
          <span className="visit-card-address">
            Near Mahamaham Tank
            <br />
            Kumbakonam, Tamil Nadu
          </span>
          <span className="visit-card-coordinates">10°57&apos; N&nbsp; · &nbsp;79°23&apos; E</span>
        </div>
        <a
          className="visit-card-credit"
          href="https://commons.wikimedia.org/wiki/File:Kumbakonam_Ramaswamy_Temple.jpg"
          target="_blank"
          rel="noopener noreferrer"
        >
          Photo: Shanze1 · CC BY-SA 4.0
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home">
        <span className="brand-mark">AK</span>
        <span className="brand-name">
          AK BAKERS<span>KUMBAKONAM · EST. WITH LOVE</span>
        </span>
      </a>
      <p>கும்பகோணத்தில் அன்புடன் சுடப்பட்டது. · A little sweetness from temple town.</p>
      <a href="#home" className="footer-top">
        Back to top ↑
      </a>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgress />
      <AmbientCursor />
      <Header />
      <main>
        <ScrollHero />
        <FlavoursSection />
        <StorySection />
        <HeritageSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
