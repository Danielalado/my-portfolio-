import EmsApp from "../../assets/ProjectImages/EmsApp.png"
import FoodApp from "../../assets/ProjectImages/FoodApp2.png"
import Date from "../../assets/ProjectImages/calendar.png"
import Arrow from "../../assets/HeaderImages/right-arrow.png"
import Coffee from "../../assets/ProjectImages/Coffee.png"
import EBooks from "../../assets/ProjectImages/EBook.png"
import Journey from "../../assets/ProjectImages/Journey.png"
import Gadget1 from "../../assets/ProjectImages/design1.jpg"
import Gadget2 from "../../assets/ProjectImages/design2.jpg"
import Gadget3 from "../../assets/ProjectImages/design3.jpg"
import Gadget4 from "../../assets/ProjectImages/design4.jpg"
import Gadget5 from "../../assets/ProjectImages/design5.jpg"
import Gadget6 from "../../assets/ProjectImages/design6.jpg"
import Gadget7 from "../../assets/ProjectImages/design7.jpg"
import Gadget8 from "../../assets/ProjectImages/design8.jpg"
import Gadget9 from "../../assets/ProjectImages/design9.jpg"
import Gadget10 from "../../assets/ProjectImages/design10.jpg"
import Gadget11 from "../../assets/ProjectImages/design11.png"
import Gadget12 from "../../assets/ProjectImages/design12.png"
import Gadget13 from "../../assets/ProjectImages/design13.jpg"
import Gadget14 from "../../assets/ProjectImages/design14.jpg"
import Gadget15 from "../../assets/ProjectImages/design15.jpg"
import Gadget16 from "../../assets/ProjectImages/design16.jpg"
import Gadget17 from "../../assets/ProjectImages/design17.jpg"


import "./Project.css"



export default function Project() {
    return(
        <div className="projects" id="projects">
            <h1 className="project-top">Featured</h1>
            <h1 className="project-bottom">Projects</h1>
            <p className="project-description">
                Success stories from clients who trusted my expertise to bring their vision to life.
            </p>

            <div className="project_buttons">
                <a href="#projects" className="project">
                  FRONTEND PROJECTS
                    {/* <img src={HeaderImage} alt="" /> */}
                </a>
                    
                <a href="#graphic_design" className="project">
                    GRAPHIC DESIGN WORKS
                </a>
            </div>


            <div className="project-cards"> 
                <div className="project-left">
                    <img src={EmsApp} alt="" />
                </div>

                <div className="project-right">
                    <div className="project-right-top">
                        <p className="date">
                            <img src={Date} alt="" />
                            <p>2026</p>
                        </p>
                        <p className="number">1</p>
                    </div>

                    <h2 className="project-name">EMS App</h2>
                    <p className="project-name-description">Finally all your electronics needs are solved with one app</p>
                    <p className="project-name-about">Ems App is an innovative app that helps solve all your electronics needs in one app with just a click that connect you to the best electronic gadgets need.</p>
                    <hr className="project-hr" />

                    <div className="project-right-bottom">
                        <div className="left">
                            <p className="left-top">FRONTEND DEVELOPMENT</p>
                            {/* <p className="left-bottom">WEB DESIGN</p> */}
                        </div>
                        <div className="right">
                            <a href="https://danielaladoemslandingpage.vercel.app/" target="_blank">
                            <p>EXPLORE</p>
                            </a>
                            <img src={Arrow} alt="" />
                        </div>
                    </div>

                </div>

            </div>

            <div className="project-cards"> 
                <div className="project-left">
                    <img src={FoodApp} alt="" />
                </div>

                <div className="project-right">
                    <div className="project-right-top">
                        <p className="date">
                            <img src={Date} alt="" />
                            <p>2026</p>
                        </p>
                        <p className="number">2</p>
                    </div>

                    <h2 className="project-name">Food App</h2>
                    <p className="project-name-description">Finally all your food needs are solved with one app</p>
                    <p className="project-name-about">Food App is an innovative app that helps solve all your food need in one app with just a click that connect you to the best food vendours near you</p>
                    <hr className="project-hr" />

                    <div className="project-right-bottom">
                        <div className="left">
                            <p className="left-top">FRONTEND DEVELOPMENT</p>
                            {/* <p className="left-bottom">WEB DESIGN</p> */}
                        </div>
                        <div className="right">
                            <a href="https://foodapp-eosin-ten.vercel.app/" target="_blank">
                            <p>EXPLORE</p>
                            </a>
                            <img src={Arrow} alt="" />
                        </div>
                    </div>

                </div>

            </div>

            <div className="project-cards">
                <div className="project-left">
                    <img src={EBooks} alt="" />
                </div>

                <div className="project-right">
                    <div className="project-right-top">
                        <p className="date">
                            <img src={Date} alt="" />
                            <p>2026</p>
                        </p>
                        <p className="number">3</p>
                    </div>

                    <h2 className="project-name">EBooks App</h2>
                    <p className="project-name-description">Finally all your EBooks needs are solved with one app</p>
                    <p className="project-name-about">EBook App is an innovative app that helps solve all your book needs in one app with just a click that connect you to a hub of soft copy of books at your confort.</p>
                    <hr className="project-hr" />

                    <div className="project-right-bottom">
                        <div className="left">
                            <p className="left-top">FRONTEND DEVELOPMENT</p>
                            {/* <p className="left-bottom">WEB DESIGN</p> */}
                        </div>
                        <div className="right">
                            <a href="https://danielalado.github.io/SupremEBook/" target="_blank">
                            <p>EXPLORE</p>
                            </a>
                            <img src={Arrow} alt="" />
                        </div>
                    </div>

                </div>

            </div>

            <div className="project-cards"> 
                <div className="project-left">
                    <img src={Coffee} alt="" />
                </div>

                <div className="project-right">
                    <div className="project-right-top">
                        <p className="date">
                            <img src={Date} alt="" />
                            <p>2025</p>
                        </p>
                        <p className="number">4</p>
                    </div>

                    <h2 className="project-name">Coffee Shop</h2>
                    <p className="project-name-description">Finally all your Coffee needs are solved with one shop</p>
                    <p className="project-name-about">Coffee Shop is an innovative shop that helps solve all your coffee needs in one app with just a click that connect you to the best coffee vendour near you</p>
                    <hr className="project-hr" />

                    <div className="project-right-bottom">
                        <div className="left">
                            <p className="left-top">FRONTEND DEVELOPMENT</p>
                            {/* <p className="left-bottom">WEB DESIGN</p> */}
                        </div>
                        <div className="right">
                            <a href="https://danielalado.github.io/coffe-shop/" target="_blank">
                            <p>EXPLORE</p>
                            </a>
                            <img src={Arrow} alt="" />
                        </div>
                    </div>

                </div>

            </div>

            <div className="project-cards">
                <div className="project-left">
                    <img src={Journey} alt="" />
                </div>

                <div className="project-right">
                    <div className="project-right-top">
                        <p className="date">
                            <img src={Date} alt="" />
                            <p>2025</p>
                        </p>
                        <p className="number">5</p>
                    </div>

                    <h2 className="project-name">Developement Journey</h2>
                    <p className="project-name-description">This is how I started my developement Journey</p>
                    <p className="project-name-about">I started my developement journey with NODE8, an innovative hub with the focus on assisting young youth in and arout Ho to acquired a hands-on skills</p>
                    <hr className="project-hr" />

                    <div className="project-right-bottom">
                        <div className="left">
                            <p className="left-top">FRONTEND DEVELOPMENT</p>
                            {/* <p className="left-bottom">WEB DESIGN</p> */}
                        </div>
                        <div className="right">
                            <a href="https://danielalado.github.io/DevJourney/" target="_blank">
                            <p>EXPLORE</p>
                            </a>
                            <img src={Arrow} alt="" />
                        </div>
                    </div>

                </div>

            </div>

{/* graphic section starts here */}

{ <section id="gadgets">
            <div className="gadgets-title" id="graphic_design">
                <h1 className="graphic-design-top">Graphic Design</h1>
                <h1 className="graphic-design-bottom">Works</h1>
                <p className="graphic-design-description">
                    Compelling and eye catchy designs crafted with passion for my customers.
                </p>
            </div>

            <div className="gadgets">
                <div className="gadget">
                    <img src={Gadget11} alt="" />
                    <h3 className="gadget-name">CERTIFICATE DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget12} alt="" />
                    <h3 className="gadget-name">CERTIFICATE DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget14} alt="" />
                    <h3 className="gadget-name">CITATION DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget13} alt="" />
                    <h3 className="gadget-name">CITATION DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget5} alt="" />
                    <h3 className="gadget-name">LOGO DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget6} alt="" />
                    <h3 className="gadget-name">LOGO DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget3} alt="" />
                    <h3 className="gadget-name">EVENT DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget4} alt="" />
                    <h3 className="gadget-name">EVENT DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>


                <div className="gadget">
                    <img src={Gadget8} alt="" />
                    <h3 className="gadget-name">STICKER DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget2} alt="" />
                    <h3 className="gadget-name">CHURCH DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget9} alt="" />
                    <h3 className="gadget-name">CHURCH DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget1} alt="" />
                    <h3 className="gadget-name">BUSINESS DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget16} alt="" />
                    <h3 className="gadget-name">BUSINESS DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget10} alt="" />
                    <h3 className="gadget-name">BIRTHDAY DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget15} alt="" />
                    <h3 className="gadget-name">BIRTHDAY DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget7} alt="" />
                    <h3 className="gadget-name">PRODUCT DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

                <div className="gadget">
                    <img src={Gadget17} alt="" />
                    <h3 className="gadget-name">PRODUCT DESIGNS</h3>
                    <a href=""><h5 className="add-cart">EPLORE MORE</h5></a>
                </div>

            </div>
        </section>}
{/* graphic section ends here */}
            

            { <div className="view-project">
                <p>VIEW ALL PROJECTS</p>
                <img src={Arrow} alt="" />
            </div> }

        </div>
    )
}