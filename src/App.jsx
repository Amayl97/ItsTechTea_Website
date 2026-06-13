

import HomePage from "./sections/HomePage";
import AboutProgram from "./sections/AboutProgram";
import ApplyForProgram from "./sections/ApplyForProgram";
// import ContactUs from "./sections/ContactUs";
import JoinClub from "./sections/JoinClub";
import Faq from "./sections/FAQ";
import Moto from "./sections/Moto"
import Footer from "./sections/Footer";


function App() {
  return (
    <>
    <HomePage/>
    <Moto/>
    <AboutProgram/>
    <ApplyForProgram/>
    {/* <ContactUs/> */}
    <JoinClub/>
    <Faq/>
    <Footer/>
    </>
  );
}

export default App;