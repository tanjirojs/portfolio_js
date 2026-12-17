import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:jayjeetsarkarofficially@gmail.com" data-cursor="disable">
                jayjeetsarkarofficially@gmail.com
              </a>
            </p>
            <h4>Phone & Location</h4>
            <p>+34 637142663 | Barcelona, Spain</p>
            <h4>Education</h4>
            <p>B.Tech in ECE — Jalpaiguri Govt. Engg. College (DGPA: 7.44)</p>
          </div>
          <div className="contact-box">
            <h4>Social & Code</h4>
            <a
              href="https://linkedin.com/in/jayjeetsarkaroffically"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://github.com/tanjirojs"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
              style={{ marginTop: "8px", display: "inline-flex" }}
            >
              GitHub <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Jayjeet Sarkar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
