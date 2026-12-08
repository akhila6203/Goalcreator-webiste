import Icon from "../components/Icon";
import { contacts } from "../data/siteData";
export default function Contact() {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(20,27,51,.9),rgba(20,27,51,.35)),url(/images/production-machinery.jpg)",
        }}
      >
        <div className="wrap">
          <span className="eyebrow">WE'RE READY TO HELP</span>
          <h1>Contact Us</h1>
          <p>Tell us about your equipment and manufacturing requirements.</p>
          <div className="crumb">
            <a href="/">Home</a>
            <Icon name="chevron_right" />
            Contact Us
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-layout">
          <div className="section-copy">
            <span className="eyebrow orange">GET IN TOUCH</span>
            <h2>Let's discuss your project</h2>
            <p>
              Connect with our team to discuss product categories, equipment
              requirements and business enquiries.
            </p>
            <div className="contact-card">
              <Icon name="call" />
              <div>
                <b>Call India partner</b>
                <a href="tel:+918882203789">{contacts.indiaPhone}</a>
              </div>
            </div>
            <div className="contact-card">
              <Icon name="mail" />
              <div>
                <b>Email</b>
                <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
              </div>
            </div>
            <div className="contact-card">
              <Icon name="location_on" />
              <div>
                <b>India partner</b>
                <span>{contacts.indiaAddress}</span>
              </div>
            </div>
            <div className="contact-card">
              <Icon name="location_on" />
              <div>
                <b>China office</b>
                <span>{contacts.address}</span>
              </div>
            </div>
          </div>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `mailto:${contacts.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(`Name: ${e.target.name.value}\\nEmail: ${e.target.email.value}\\nPhone: ${e.target.phone.value}\\nMessage: ${e.target.message.value}`)}`;
            }}
          >
            <h3>Send an enquiry</h3>
            <label>
              Your name
              <input name="name" required placeholder="Enter your name" />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                required
                placeholder="Enter your email"
              />
            </label>
            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Tell us what you are looking for"
              />
            </label>
            <button className="btn btn-red" type="submit">
              Send enquiry <Icon name="send" />
            </button>
            <small>
              This form opens your email application with the enquiry details
              pre-filled.
            </small>
          </form>
        </div>
      </section>
    </>
  );
}
