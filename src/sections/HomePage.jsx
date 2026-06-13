
import "./cssFiles/Home.css"
import iconHeart from "../../public/heartIcon.jpg";




function HomePage() {
  const openInstaChannel = () => {
    window.open(
      "https://docs.google.com/forms/d/e/1FAIpQLSdGXxLTPJAVDaatflKdG0FGzGa6g8HZP6RDR6iQIDteTypcBg/viewform?usp=publish-editor",
      "_blank"
    )
  }
  
  return (
    <section className="HomePage" id="home">
      <nav className="nav">
        
        <ul className="navList">
          <li><a href="#home" className="list">Home</a></li>
          <li><a href="#about"  className="list">About Program</a></li>
          <li><a href="#apply"  className="list">Join the Program</a></li>
          {/* <li><a href="#contact"  className="list">Contact Us</a></li> */}
          <li><a href="#jointheclub"  className="list">Join the Club</a></li>
          <li><a href="#faq"  className="list">FAQ</a></li>
        </ul>
      </nav>
    
      <div className="homeCont">
        <h1 className="child1 ">the community</h1>
        <h1 className="child2">for women in</h1>
        <h1 className="child3 ">tech</h1>
      </div>
      <div className="subText">
        <p>Where women build</p>
         <p>and move forward together</p>
      </div>
      <div className="btn">
        <button id="joinWorkshopBtn" onClick={openInstaChannel}>Join the community</button>
        <img src={iconHeart} alt="button icon" className="icon"/>
      </div>
    </section>
  );
}

export default HomePage;