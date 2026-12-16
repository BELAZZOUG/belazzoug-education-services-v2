const services = [
  {
    number: "01",
    title: "Langues étrangères",
    description: "Français, anglais, allemand, russe et italien : cours de langues et ateliers de conversation.",
    tags: "A1 – C2 · Enfants & adultes",
  },
  {
    number: "02",
    title: "Préparation aux examens",
    description: "Préparation structurée au TCF Canada, TCF DAP, IELTS et Goethe.",
    tags: "Évaluation · Entraînement · Suivi",
  },
  {
    number: "03",
    title: "Formations professionnelles",
    description: "AutoCAD, informatique, bureautique, programmation et compétences techniques.",
    tags: "Débutant · Intermédiaire · Avancé",
  },
  {
    number: "04",
    title: "Accompagnement international",
    description: "Orientation pour les études à l’étranger, dossiers académiques et préparation de CV.",
    tags: "Conseil · Préparation de dossier",
  },
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="#" aria-label="École Belazzoug accueil">
          <span className="brandMark">B</span>
          <span>
            <strong>ÉCOLE BELAZZOUG</strong>
            <small>EDUCATION & SERVICES</small>
          </span>
        </a>
        <nav className="nav">
          <a href="#services">Nos services</a>
          <a href="#about">À propos</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="headerCta" href="#contact">Nous contacter</a>
      </header>

      <section className="hero">
        <div className="heroGlow" />
        <div className="heroContent">
          <p className="eyebrow"><span /> APPRENDRE · ÉVOLUER · RÉUSSIR</p>
          <h1>Ouvrez la porte à<br /><em>de nouvelles possibilités.</em></h1>
          <p className="heroText">
            Des formations en langues, des compétences professionnelles et un
            accompagnement pour construire votre avenir.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#services">Découvrir nos formations <span>↗</span></a>
            <a className="textButton" href="#contact">Parler à un conseiller</a>
          </div>
          <div className="heroMeta">
            <span><b>01</b> Formation de qualité</span>
            <span><b>02</b> Encadrement spécialisé</span>
            <span><b>03</b> Parcours adaptés</span>
          </div>
        </div>
        <div className="heroCard">
          <div className="cardTop"><span>ÉCOLE BELAZZOUG</span><span>EST. BBA</span></div>
          <div className="orbit orbitOne" />
          <div className="orbit orbitTwo" />
          <div className="heroMonogram">B.</div>
          <div className="cardBottom"><strong>Votre prochain chapitre commence ici.</strong><small>LANGUAGES · EDUCATION · CAREER</small></div>
        </div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow darkEyebrow">BIENVENUE À L’ÉCOLE BELAZZOUG</p>
        <div className="introGrid">
          <h2>Le savoir ouvre<br />tous les horizons.</h2>
          <p>
            Nous accompagnons enfants, étudiants et adultes avec des formations
            adaptées à leurs objectifs : progresser en langues, réussir un examen,
            développer une compétence ou préparer un projet international.
          </p>
        </div>
      </section>

      <section className="services" id="services">
        <div className="sectionHeading">
          <div>
            <p className="eyebrow darkEyebrow">CE QUE NOUS PROPOSONS</p>
            <h2>Des formations pour<br />aller plus loin.</h2>
          </div>
          <p>Un accompagnement clair, des objectifs concrets et des parcours adaptés à chaque apprenant.</p>
        </div>
        <div className="serviceGrid">
          {services.map((service) => (
            <article className="serviceCard" key={service.number}>
              <span className="serviceNumber">{service.number}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <small>{service.tags}</small>
              </div>
              <span className="serviceArrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div>
          <p className="eyebrow">VOTRE PROJET COMMENCE ICI</p>
          <h2>Prêt à faire<br /><em>le prochain pas ?</em></h2>
          <p>Contactez notre équipe pour connaître les formations disponibles et choisir le parcours qui vous correspond.</p>
        </div>
        <div className="contactPanel">
          <span className="contactLabel">ÉCOLE BELAZZOUG</span>
          <h3>Parlons de vos objectifs.</h3>
          <p>Bordj Bou Arréridj, Algérie</p>
          <a href="tel:+213553946442">+213 553 94 64 42</a>
          <a className="contactButton" href="https://wa.me/213553946442" target="_blank" rel="noreferrer">Contacter sur WhatsApp ↗</a>
        </div>
      </section>

      <footer>
        <a className="footerBrand" href="#">ÉCOLE BELAZZOUG</a>
        <span>© {new Date().getFullYear()} École Belazzoug. Tous droits réservés.</span>
        <span>Education · Languages · Services</span>
      </footer>
    </main>
  );
}
