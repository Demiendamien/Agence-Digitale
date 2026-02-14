import React, { useEffect, useState } from 'react';
import hero from '../assets/hero.jpg';
import overlayImg from '../assets/overlay.png';

function Home() {
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowOverlay(true), 100); // déclenche après 0.1s
  }, []);

  return (
    <div>
      <section
        className="position-relative d-flex align-items-center justify-content-center text-start text-white"
        style={{
          backgroundImage: `url(${hero})`,
          minHeight: '100vh', // évite les coupures sur mobile
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Overlay animé */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            backgroundImage: `url(${overlayImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: showOverlay ? 1 : 0,
            transition: 'opacity 5s ease-in-out'
          }}
        ></div>

        {/* Contenu */}
        <div className="position-relative col-11 col-md-8">
          <p className="text-warning">Située à Cocody 8ème tranche</p>

          {/* Titre responsive avec clamp */}
          <h1
            className="text-uppercase fw-bold"
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)', // s’adapte à l’écran
              fontFamily: 'Abril Fatface',
              lineHeight: 1.2
            }}
          >
            Nous sommes une agence <br /> digitale moderne
          </h1>

          {/* Paragraphe principal */}
          <p className="text-warning fw-light my-4 mt-5 fs-6 fs-md-5">
            Nous sommes une agence digitale moderne spécialisée dans la création de
            sites web, le développement d'applications mobiles et les solutions de
            marketing numérique. Notre équipe passionnée et expérimentée est dédiée à
            aider les entreprises à réussir dans l'environnement numérique en constante
            évolution. Nos solutions sont conçues pour stimuler la croissance, améliorer
            la visibilité en ligne et offrir une expérience utilisateur exceptionnelle.
          </p>

          {/* Indication de scroll */}
          <p
            className="text-warning fw-bold fs-6"
            style={{ fontFamily: 'monospace' }}
          >
            Défilez en bas pour découvrir plus
            <br />
            <span style={{ fontSize: '2rem' }}>&#x2193; &#x2193; &#x2193;</span>
          </p>
        </div>
      </section>

      <section className="mt-5 container">
        <div className="row g-4 align-items-start">

          {/* Colonne gauche */}
          <div className="col-12 col-md-4 text-center align-self-center text-md-start text-uppercase" style={{ fontFamily: 'monospace' }}>
            <h2 className="fw-bold fs-4 fs-md-3">Nous Sommes Créatifs</h2>
          </div>

          {/* Colonne droite */}
          <div className="col-12 col-md-8">
            <h1 className="fw-bold" style={{ fontFamily: 'Abril Fatface', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Ce que nous faisons
            </h1>
            <p className="fs-6 fs-md-5">
              Le Lorem Ipsum est un texte de remplissage utilisé dans le secteur de l'imprimerie et de la composition.
              Depuis le XVIe siècle, il sert de texte factice standard, lorsqu'un imprimeur anonyme a mélangé des
              caractères pour créer un livre d'exemples typographiques. Il a traversé les siècles, s'adaptant même à
              la composition électronique, sans subir de modifications majeures.
            </p>
          </div>

          {/* Séparateur */}
          <div className="w-100"></div>

          {/* Cartes responsives */}
          <div className="row g-4">
            <div className="col-12 col-md-4">
              <img src={require('../assets/about_branding.jpg')} alt="about-branding" className="img-fluid rounded" />
              <h3 className="mt-3 fw-bold" style={{ fontFamily: 'Abril Fatface' }}>Image de marque</h3>
              <p className="fs-6">Le Lorem Ipsum est un texte de remplissage utilisé dans le secteur de l'imprimerie.</p>
            </div>

            <div className="col-12 col-md-4">
              <img src={require('../assets/about_websites.jpg')} alt="about-websites" className="img-fluid rounded" />
              <h3 className="mt-3 fw-bold" style={{ fontFamily: 'Abril Fatface' }}>Site Web</h3>
              <p className="fs-6">Le Lorem Ipsum est un texte de remplissage utilisé dans le secteur de l'imprimerie.</p>
            </div>

            <div className="col-12 col-md-4">
              <img src={require('../assets/about_strategy.jpg')} alt="about-strategy" className="img-fluid rounded" />
              <h3 className="mt-3 fw-bold" style={{ fontFamily: 'Abril Fatface' }}>Stratégie</h3>
              <p className="fs-6">Le Lorem Ipsum est un texte de remplissage utilisé dans le secteur de l'imprimerie.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5 container-fluid text-white p-5 rounded" style={{ backgroundColor: '#FF0000' }}>
        <div className="row g-4 justify-content-center">

          {/* Colonne gauche */}
          <div className="col-12 col-md-4 text-center align-self-center text-md-start text-uppercase" style={{ fontFamily: 'monospace' }}>
            <h2 className="fw-bold fs-4 fs-md-3">Nous Travaillons Dur pour un résultat de Qualité</h2>
          </div>

          {/* Colonne droite */}
          <div className="col-12 col-md-8">
            <h1 className="fw-bold" style={{ fontFamily: 'Abril Fatface', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Nos Travaux
            </h1>
            <p className="fs-6 fs-md-5">
              Le Lorem Ipsum est un texte de remplissage utilisé dans le secteur de l'imprimerie et de la composition.
              Depuis le XVIe siècle, il sert de texte factice standard, lorsqu'un imprimeur anonyme a mélangé des
              caractères pour créer un livre d'exemples typographiques. Il a traversé les siècles, s'adaptant même à
              la composition électronique, sans subir de modifications majeures.
            </p>
          </div>

          {/* Séparateur */}
          <div className="w-100"></div>

          {/* Cartes responsives */}
          <div className="row g-4">
            {[
              { src: require('../assets/work_nike.jpg'), alt: 'Nike', title: 'Nike' },
              { src: require('../assets/work_burgy.jpg'), alt: 'Burgy', title: 'Burgy' },
              { src: require('../assets/work_milky.jpg'), alt: 'Milky', title: 'Milky' },
              { src: require('../assets/work_porsche.jpg'), alt: 'Porsche', title: 'Porsche' }
            ].map((work, index) => (
              <div key={index} className="col-12 col-sm-6 col-lg-3">
                <div className="card text-white position-relative border-0">
                  <img src={work.src} alt={work.alt} className="card-img-top img-fluid rounded" />
                  <div className="card-img-overlay d-flex align-items-center justify-content-center">
                    <h3
                      className="fw-bold text-center"
                      style={{
                        fontFamily: 'Abril Fatface',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        padding: '0.5rem 1rem',
                        borderRadius: '5px'
                      }}
                    >
                      {work.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



    </div>



  );
}

export default Home;