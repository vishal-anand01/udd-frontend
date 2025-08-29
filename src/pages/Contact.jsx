import { Helmet } from "react-helmet-async";

function Contact() {
  return (
    <main className="">
      <Helmet>
        <title>Contact Us | Urban Development Department</title>
      </Helmet>
      <section className="content-section contact-us-page">
        <div className="container">
          <h1 className="section-title mb-4">Contact Us</h1>

          <div className="row">
            {/* Contact Info */}
            <div className="col-lg-5 mb-4">
              <div className="info-card">
                <h4><i className="fas fa-map-marker-alt card-icon me-2"></i> Office Address</h4>
                <p>
                  31/62, Rajpur Rd, Indra Market, <br />Dehradun, Uttarakhand 248001, India<br />
                </p>
              </div>

              <div className="info-card">
                <h4><i className="fas fa-phone card-icon me-2"></i> Phone</h4>
                <p>+91 836 009 4285<br />+91 836 009 4285</p>
              </div>

              <div className="info-card">
                <h4><i className="fas fa-envelope card-icon me-2"></i> Email</h4>
                <p>contact@udd.uk.gov.in<br />udd-team@gmail.com</p>


              </div>

              <div className="info-card">
                <h4><i className="fas fa-clock card-icon me-2"></i> Working Hours</h4>
                <p>Monday to Saturday: 10:00 AM – 5:00 PM<br />Saturday & Sunday: Closed</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7 mb-4">
              <div className="info-card">
                <h4><i className="fas fa-paper-plane card-icon me-2"></i> Send Us a Message</h4>
                <form>
                  <div className="mb-3">
                    <label className="form-label">Your Name</label>
                    <input type="text" className="form-control" placeholder="Enter your full name" required />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input type="text" className="form-control" placeholder="Enter your phone number" required />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-control" placeholder="you@example.com" required />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Subject</label>
                    <input type="text" className="form-control" placeholder="Subject of your message" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Your Message</label>
                    <textarea className="form-control" rows="5" placeholder="Write your message here..." required></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary">Send Message</button>
                </form>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="row mt-4">
            <div className="col-12">
              <div className="info-card p-0 overflow-hidden">
                <iframe
                  title="Department Location"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6887.178797188727!2d78.053907!3d30.334195!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929cff8cf8887%3A0x280e7a22ce3dca16!2sUrban%20Development%20Directorate%2C%20Dehradun!5e0!3m2!1sen!2sus!4v1749996866124!5m2!1sen!2sus"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
