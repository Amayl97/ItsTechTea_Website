import "./cssFiles/Apply.css"
import iconHeart from "../../public/heartIcon.jpg";

function ApplyForProgram(){
    const openForm = () => {
        window.open(
            "https://docs.google.com/forms/d/e/1FAIpQLSdGXxLTPJAVDaatflKdG0FGzGa6g8HZP6RDR6iQIDteTypcBg/viewform?usp=publish-editor",
            "_blank"
        );
    };
    return (
        <section id="apply">
           <div className="applyCont">
               <div className="cohort">
                   <h3>Web Dev Workshop I</h3>
                   <p>In this workshop we:<ul>
                         <li>✅will build a web app, using html, css and JS</li>
                         <li>📌will deploy the project</li>
                         <li>☑️will Set-up the github profile</li>
                    </ul></p>
                   <p className="metaData">Applications date: 14 June, 2026 - 30 June, 2026</p>
                   <p  className="metaData">1st July, 2026 - 5 July, 2026</p>
                   <p  className="metaData">3:00 PM to 5:00 PM</p>
                   <div className="btn">
                           <button id="joinWorkshopBtn" onClick={openForm}>Join the workshop</button>
                           <img src={iconHeart} alt="" className="icon"/>
                   </div>
               </div>
           </div>
        </section>
    )
}

export default ApplyForProgram;