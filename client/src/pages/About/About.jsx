import "./About.css";
import { assets } from "../../assets_frontend/assets";

export default function About() {
  return (
    <div className="about">
      <h2>
        ABOUT <span>US</span>
      </h2>

      <div className="about-content">
        <img src={assets.about_image} alt="" />
        <div className="about-text">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor cum
            assumenda tempore dolorem amet eum eligendi mollitia nisi
            repudiandae veritatis recusandae labore quasi odit, sapiente
            voluptatem. Illo, facilis laborum. Dolore!
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim dolore
            veniam nisi consequatur voluptate saepe earum quasi itaque?
            Voluptatum aliquam reprehenderit quaerat suscipit quibusdam
            consequatur doloribus veritatis quae sint blanditiis?
          </p>
          <>
          <b>Our Values</b>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Incidunt
            quia similique possimus saepe quasi in sed eius porro quaerat
            molestiae, dolorum dicta doloribus hic cum fugiat, animi nemo sint
            dolorem!
          </p>
          </>
          
        </div>

      </div>

      <h2>WHY <span>CHOOSE US</span></h2>

      <div className="about-cards">

        <div className="about-card">
            <b>Efficiency</b>
            <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
        </div>
        <div className="about-card">
            <b>Convenience</b>
            <p>Access to a network of trusted healthcare professionals in your area.</p>
        </div>
        <div className="about-card">
            <b>Personalization</b>
            <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
        </div>
      </div>
    </div>
  );
}
