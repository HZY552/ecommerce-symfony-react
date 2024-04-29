import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

const HomeComponent: React.FC = () => {
    return (
        <main>
            <div>
                <Carousel data-bs-theme="dark">
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://neone.fr/banner/1680094237.jpg"
                            alt="First slide"
                        />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://neone.fr/banner/1687336534.jpg"
                            alt="Second slide"
                        />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://neone.fr/banner/1688722243.jpg"
                            alt="Third slide"
                        />
                    </Carousel.Item>
                </Carousel>
            </div>
            <div className="w-100 bg-black p-5">
                <h1 className="text-center text-white p-3">T-WEB-600-PAR_7, VOTRE EXPERT INFORMATIQUE, HIGH TECH!</h1>
                <h1 className="text-center text-white p-3">NOS CATÉGORIES</h1>
                <div className="d-flex flex-row flex-wrap justify-content-around align-items-center">
                    <a href="/pc-gamer">
                        <img src="https://neone.fr/images/Pc_Gamer.png" style={{maxWidth: '300px'}} alt="pa gamer"/>
                        <p className="text-white text-center h3">PC GAMER</p>
                    </a>
                    <a href="/composants">
                        <img src="https://neone.fr/images/composent.png" style={{maxWidth: '300px'}} alt="composants"/>
                        <p className="text-white text-center h3">Composants</p>
                    </a>
                    <a href="/pc-portable">
                        <img src="https://neone.fr/images/PC_Portable.png" style={{maxWidth: '300px'}} alt="pc portable"/>
                        <p className="text-white text-center h3">PC Portable</p>
                    </a>
                    <a href="/peripherique">
                        <img src="https://neone.fr/images/PeRIPHeRIQUES.png" style={{maxWidth: '300px'}} alt="peripherique"/>
                        <p className="text-white text-center h3">Périphériques</p>
                    </a>
                </div>
            </div>
            <div className="bg-white p-5" style={{margin: '0 auto', width: '80%'}}>
                <h1 className="text-center p-3">Pour les passionnés de jeux, T-WEB-600-PAR_7 est votre escale incontournable pour les PC Gamer et accessoires adaptés.</h1>
                <p className="text-center p-3">Explorez notre plateforme pour trouver le PC Gamer idéal qui transformera votre expérience ludique. Que vous recherchiez une configuration sur mesure, un modèle haut de gamme, une option abordable, ou une machine signée par des marques de renom telles que MSI, votre quête s'achèvera ici.</p>
                <div className="video-carousel">
                    <video className="w-100" autoPlay={true} playsInline={true} muted>
                        <source src="https://neone.fr/video/msi.mp4" type="video/mp4"/>
                    </video>
                </div>
            </div>
            <div className="w-100 d-flex flex-column justify-content-center align-items-center">
                <h1>Nos Composants</h1>
                <div>
                    get Composants
                </div>
            </div>
        </main>
    )
        ;
};

export default HomeComponent;
