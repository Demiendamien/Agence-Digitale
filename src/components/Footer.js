import React from 'react'

function Footer() {
    return (
        <div>
            <section className='container-fluid text-white p-5 rounded d-flex align-items-center' style={{ backgroundColor: '#000000' }}>
                <div className="row g-3 justify-content-center">
                    <div className="col d-flex align-items-center justify-content-center text-center text-uppercase" style={{ fontFamily: 'monospace' }}>
                        Créons ensembles des solutions digitales innovantes                    </div>
                    <div className="col row gap-3">
                        <h1 style={{ fontFamily: 'Abril Fatface', fontSize: '3rem', }}>Contactez Nous</h1>
                        <p>Le Lorem Ipsum est un texte de remplissage utilisé dans le secteur de l'imprimerie et de la composition. Depuis le XVIe siècle, il sert de texte factice standard, lorsqu'un imprimeur anonyme a mélangé des caractères pour créer un livre d'exemples typographiques. Il a traversé les siècles, s'adaptant même à la composition électronique, sans subir de modifications majeures. Sa popularité a explosé dans les années 1960 avec la commercialisation des feuilles Letraset contenant des extraits de Lorem Ipsum, puis plus récemment avec les logiciels de PAO comme Aldus PageMaker, qui intègrent des versions de ce texte.</p>
                        <button className='btn col-2 text-uppercase text-white p-2 m-2' style={{ fontFamily: 'monospace', width: '160px', backgroundColor: '#FF0000' }}>Contactez Nous</button>

                    </div>

                </div>

            </section>
        </div>
    )
}

export default Footer
