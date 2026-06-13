import "./cssFiles/Footer.css";

function Footer() {
  return (
    <section id="footer">
      <div className="footerContainer">

        <div className="footerBrand">
          <h2>ItsTechTea Workshop</h2>
          <p>
            Learn. Build. Launch.
          </p>
        </div>

        <div className="footerLinks">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#apply">Apply</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footerSocial">
          <h3>Connect</h3>
          <a href="https://www.instagram.com/itstechtea?igsh=bGU5MGZhdHRkeW10" target="_blank">Instagram</a>
          <a href="https://www.linkedin.com/in/amayl-tariq-b533b52a" target="_blank">Github</a>
          <a href="https://github.com/Amayl97" target="_blank">LinkedIn</a>
          <a href="mailto:itstechtea@gmail.com" target="_blank">itstechtea@gmail.com</a>

        </div>

      </div>

      <div className="footerBottom">
        © 2026 ItsTechTea Workshop. All Rights Reserved.
      </div>
    </section>
  );
}

export default Footer;