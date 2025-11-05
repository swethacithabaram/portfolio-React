import React from "react";
import './contact.css'
import mail_icon from './assets/email.png'
import location_icon from './assets/locc.jpg'
import call_icon from './assets/phn.jpg'
const Contect = () =>{
    return(
        <section id="contact">
        <div className="contect">
            <div className="contect-title">
                <h1>Get in touch</h1>

            </div>
            <div className="contect-section">
                <div className="contect-left">
                    <h1>Let`s start</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor blanditiis laboriosam soluta sint ducimus magni, quis officia! Inventore sint impedit ipsam corporis deleniti numquam qui nemo aliquam culpa pariatur! Voluptatem.</p>
                    <div className="contect-details">
                        <div className="contect-detail">
                            <img src={mail_icon} alt="" style={{width:"50px", height:"50px", borderradius:"50px"}} /><p>gmail.com</p>
                        </div>

                         <div className="contect-detail">
                            <img src={call_icon} alt="" style={{width:"50px", height:"50px", borderradius:"50px"}}/><p>24444590</p>
                        </div>

                         <div className="contect-detail">
                            <img src={location_icon } alt="" style={{width:"50px", height:"50px"}}/><p>locate</p>
                        </div>
                    </div>
                </div>
                <form className="contect-right">
                    <label htmlFor="">your name</label>
                    <input type="text" placeholder="enter ypur name" name="name"/>
                    <label htmlFor="">email</label>
                    <input type="text" placeholder="enter email" name="email"/>
                    <label htmlFor="">write your msg here</label>
                    <textarea name="mesage" id=""rows="8"placeholder="enter msg" ></textarea>
                    <button type="submit" className="contect-submit">submit</button>
                </form>
            </div>

        </div>
        </section>
    )
}
export default Contect