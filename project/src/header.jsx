import React from "react";
import './header.css'
import  profile from './assets//pro.jpeg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';




const Head = () => {
    return(
        <section id="header">
        <div className="head">
           <div className="head-left">
            <h1><span>I`am swetha </span>fullstack developer</h1>
            <p>A self-motivated fresher with a strong interest in full-stack development. Skilled in front-end and back-end technologies, I aim to create efficient, user-friendly, and visually appealing websites that make an impact.
            </p>
           
            <div className="head-action">
                <div className="head-connect">
                    {/* <a
  href="/Swetha_Resume.pdf"
  download="Swetha_Resume.pdf"

>
  Download Resume
</a> */}
<a href="/Swetha_resume.pdf" target="_blank" rel="noopener noreferrer">
  View Resume
</a>
</div>
             <div className="social-links">
  <a
    href="https://github.com/swethacithabaram"
    target="_blank"
    rel="noopener noreferrer"
    className="icon-circle github"
  >
    <FontAwesomeIcon icon={faGithub} />
  </a>

  <a
    href="https://www.linkedin.com/in/swetha-cithabaram-543a83296"
    target="_blank"
    rel="noopener noreferrer"
    className="icon-circle linkedin"
  >
    <FontAwesomeIcon icon={faLinkedin} />
  </a>

  <a href="mailto:swetha.pythondevp@gmail.com" className="icon-circle email">
    <FontAwesomeIcon icon={faEnvelope} />
  </a>
</div>


            </div>
             </div>
            

             <div className="head-right">
                <div className="img-box">
                    <div className="img-item">
            <img src={profile}alt="" />
            </div>
            </div>
            </div>
        </div>
</section>



    )
}
export default Head
