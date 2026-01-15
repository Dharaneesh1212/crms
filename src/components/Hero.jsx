import "../styles/hero.css";
import hero from "../../public/images/hero.png";

const Hero = () => {
  return (
    <main className="hero_component mb-5">
      <div className="hero_content">
        <h2 className="main_heading hero_heading">
          Manage Your Business with{" "}
          <span className="hero_head">Intelligent CRM</span>
        </h2>
        <br />
        <p className="para">
          Streamline your customer relationships, automate workflows, and gain
          actionable insights with our powerful admin dashboard. Built for
          modern teams.
        </p>
        <br />
        <div className="hero_buttons">
          <button className="button_primary">Start Free Trial</button>
          <button className="button_secondary">Request Demo</button>
        </div>
        <br />
        <div className="hero_key_points">
          <p className="sub_para">Free 14-day trial</p>
          <p className="sub_para">Secure Data storage</p>
          <p className="sub_para">Cancel anytime</p>
        </div>
      </div>
      <div className="hero_image">
        <img src={hero} alt="hero" className="hero_img" />
      </div>
    </main>
  );
};

export default Hero;
