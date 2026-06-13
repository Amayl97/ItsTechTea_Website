import "./cssFiles/Socials.css"
import insta from "../../public/insta.jpg"
import gmail from "../../public/gmail.jpg"
import linkedin from "../../public/linkedin.jpg"
import github from "../../public/github.jpg"

function JoinTheClub(){
    return (
        <section id="jointheclub">
            <h2>Follow us on and join the club</h2>
            <div className="socials">
                
                <div className="insta ">
                   
                  <a href="https://www.instagram.com/itstechtea?igsh=bGU5MGZhdHRkeW10" target="_blank"> <img src={insta} alt="" className="logo"/></a>
                </div>
                <div className="linkenIn">
                  <a href="https://www.linkedin.com/in/amayl-tariq-b533b52a" target="_blank"><img src={linkedin} alt="" className="logo"/></a>
                </div>
                <div className="github">
                    <a href="https://github.com/Amayl97" target="_blank"><img src={github} alt="" className="logo"/></a>
                </div>
                <div className="gmail">
                   <a href="mailto:itstechtea@gmail.com" target="_blank"><img src={gmail} alt="" className="logo"/></a>
                </div>
            </div>
        </section>
    )
}

export default JoinTheClub;