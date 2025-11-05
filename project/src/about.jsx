import React from "react";
import './about.css'
// import lan_icon from './assets/language.jpeg'



const About = () =>{
return(
    <div>
        <section id="about">
        <div className="about">
            <div className="about-title">
                <h1>About me</h1>
              <div className="about-section">
                <div className="about-left">

                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>I’m Swetha, a fresher full-stack developer passionate about creating efficient, responsive, and visually appealing web solutions. I love learning new technologies and look forward to starting my career in a dynamic development environment.</p>
                    </div>
                    <h1>skills</h1>
                     <div className="skill">
                   {/* <div className="skills-image">
                   <img src={lan_icon} alt="skills" /> */}
                     
                    <div className="about-skills">
                <div className="about-skill"><p>Python</p><hr style={{width:"60%"}}/>
                
                  </div>
                 <div className="about-skill"><p>HTML&CSS</p><hr style={{width:"60%"}}/></div>
                  <div className="about-skill"><p>Javascript</p><hr style={{width:"65%"}}/></div>
                   <div className="about-skill"><p>React</p><hr style={{width:"60%"}}/></div>
                    <div className="about-skill"><p>SQL</p><hr style={{width:"60%"}}/></div>
                     <div className="about-skill"><p>Django</p><hr style={{width:"60%"}}/></div>

 </div>
                    {/* </div> */}
                    </div> 



                </div>
              </div>
            </div>
        </div>
        </section>
    </div>

)}
export default About;