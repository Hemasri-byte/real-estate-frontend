import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">
        <h1>Contact Us</h1>

        <p>
          Have questions about a property? We'd love to help.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message Sent Successfully!");
          }}
          className="contact-form"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <textarea
            rows="6"
            placeholder="Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Contact;