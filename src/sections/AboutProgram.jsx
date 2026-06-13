import "./cssFiles/About.css"

function AboutProgram(){
    return (
        <section id="about">
            <div className="aboutCont">
                <div className="btnsBg">
                    <div className="styledBtns">
                    <div className="styleBtn1 styleBtn"></div>
                     <div className="styleBtn2 styleBtn"></div>
                      <div className="styleBtn3 styleBtn"></div>
                </div>
                </div>
                
               <div className="aboutText">
                 <h1>About program</h1>
                 <p>The main purpose of this workshop is to provide opportunities for young women in the tech field, help them build their portfolios, and make their learning journey easier. In this workshop, participants will build a project with the support of a mentor who will guide them throughout the development process. It is conducted online, and all you need is a laptop, internet access, and a willingness to learn. There are no age requirements, so anyone can join.</p>
                </div> 
            </div>
        </section>
    )
}
export default AboutProgram;