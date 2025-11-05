import React from "react";
import './project.css'
import Project_data from './assets/pro-data';
import arrow_icon from './assets/arrr.jpg';

const Project = () =>{
    return(
        <section id="project">
        <div className="project">
            <div className="project-title">
                <h1>my project</h1>
               </div>
            <div className="project-container">
                {Project_data. map((project,index) =>{
                    return <div key={index} className="project-card">
                        <h1>{project.p_no}</h1>
                        <h2>{project.p_name}</h2>
                        <img src={project.p_img} alt="" />
                    </div>
     
                   
                  



                    
                }
            )}

           
                
                </div>  
            <div className="project-showmore">
                <p>show more</p>
                <img src={arrow_icon} alt="" style={{width:"50px" ,height:"20px"}} />
            </div>
        </div>
        </section>
    )
}
export default Project