import React from "react";
import './skill.css'
import Education_data from './assets/education-data'
import arrow_icon from './assets/arrr.jpg'
const Education = () => {
    return(
        <section id="skill">
        <div className="education">
            <div className="education-title">
                <h1>my education</h1>
                
            </div>
            <div className="education-container">
                {Education_data.map((education,index)=>{
                    return <div key={index} className="education-format">
                        <h3>{education.e_no}</h3>
                        <h2>{education.e_name}</h2>
                        <p>{education.e_desc}</p>
                        <div className="education-readmore">
                            <p>readmore</p>
                            
                            <img src={arrow_icon} alt="" style={{width:"50px",height:"40px"}}/>
                        </div>
                    </div>
                }
                    
                )}
            </div>

        </div>
        </section>
    )
}
export default Education