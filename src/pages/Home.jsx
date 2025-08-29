import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import NewsTicker from "../components/NewsTicker";
import { newsData, statisticsData, schemesData, eventsData, linksData, galleryData } from "../data/mockData";
import TabsWithLinks from "../components/TabsWithLinks";
import MultiItemCarousel from "../components/MultiItemCarousel";
import { Helmet } from "react-helmet-async";

function Home() {
  const quickAccessItems = [
    { icon: "fas fa-file-alt", text: "Application Forms" },
    { icon: "fas fa-calendar", text: "Citizen Services" },
    { icon: "fas fa-book", text: "Guidelines" },
    { icon: "fas fa-chart-bar", text: "Reports" },
    { icon: "fas fa-users", text: "Beneficiary Lists" },
    { icon: "fas fa-map", text: "Office Locations" },
    { icon: "fas fa-info-circle", text: "Help & Support" }
  ];

  return (
    <main>
      <Helmet>
        <title>Urban Development Department</title>
      </Helmet>

      <HeroSection />
      <NewsTicker />

      {/* About Us Section */}
      <section className="content-section" id="about">
        <div className="container-fluid px-5">
          <div className="row">
            <div className="col-lg-7">
              <h2 className="section-title">About Us</h2>
              <div className="about-text">
                <p>The Urban Development Department of Uttarakhand is responsible for planning, implementing, and monitoring urban development programs across the state. With a vision to create sustainable and livable cities, we work towards improving infrastructure, housing, and basic amenities for urban populations.</p>

                <p>Our department focuses on various schemes including PMAY (Pradhan Mantri Awas Yojana), AMRUT (Atal Mission for Rejuvenation and Urban Transformation), and Smart Cities Mission. We are committed to ensuring transparent governance and citizen-centric services.</p>

                <div className="mt-3">
                  <Link to="/about" className="btn btn-primary">Read More</Link>
                </div>
              </div>
            </div>


            <div className="col-lg-5 d-flex justify-content-center align-items-center">
              <div className="row w-100 justify-content-center align-items-center text-center">
                <div className="col-6">
                  <div className="about-image">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoUlAlcj-4JpYeowIVmt1jWh5S-mopBPqqVA&s"
                      alt="Pushkar Singh Dhami - Chief Minister of Uttarakhand"
                      className="official-image"
                    />
                    <div className="mt-2">
                      <h6>Pushkar Singh Dhami</h6>
                      <p className="text-muted small">Chief Minister</p>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="about-image">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzE858MpC55GC9jRgmTDkJ9cgew1zeJojAgF2OoBkzc6-5caRTjFRk2IqyHJtIvlaOScI&usqp=CAU"
                      alt="Secretary Urban Development"
                      className="official-image"
                    />
                    <div className="mt-2">
                      <h6>Dr. R. Rajesh Kumar</h6>
                      <p className="text-muted small">Secretary UDD</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>


        </div>
      </section>



      {/* Location Map Section */}
      <section className="location-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6">
              <TabsWithLinks />
            </div>
            <div className="col-lg-6 mt-2">
              <div className="map-container">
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


      {/* Schemes Section moved below About Us */}
      <section className="content-section" id="about">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="section-title">Schemes/Initiatives</h3>
                <Link to="/schemes" className="btn btn-primary">View All</Link>
              </div>
              <div className="row">
                {schemesData.map((scheme) => (
                  <div key={scheme.id} className="col-lg-4 col-md-6 mb-4">
                    <div className="info-card h-100">
                      <i className={`${scheme.icon} card-icon`}></i>
                      <h5>{scheme.name}</h5>
                      <p className="small text-muted mb-1">{scheme.fullName}</p>
                      <p>{scheme.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="content-section events-section" id="events">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="section-title">Events</h2>
            <Link to="/events" className="btn btn-primary">View All</Link>

          </div>
          <div className="row">
            {eventsData.map((event) => (
              <div key={event.id} className="col-lg-4 col-md-6 mb-4">
                <div className="event-card">
                  <img src={event.image} alt={event.title} className="event-image" />
                  <div className="event-content">
                    <div className="event-date">{event.date}</div>
                    <h5>{event.title}</h5>
                    <p>{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Links, Documents and Quick Access */}
      <section className="content-section">
        <div className="container-fluid">
          <div className="row g-4">
            <div className="col-lg-4 px-4">
              <h3 className="section-title">Important Links</h3>
              <ul className="links-list">
                {linksData.important.map((link, index) => (
                  <li key={index}>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="fas fa-external-link-alt"></i>{link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-4 px-4">
              <h3 className="section-title">Documents</h3>
              <ul className="links-list">
                {linksData.documents.map((doc, index) => (
                  <li key={index}>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className="fas fa-file-pdf"></i>{doc}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-4 px-4">
              <h3 className="section-title">Quick Access</h3>
              <ul className="links-list">
                {quickAccessItems.map((item, index) => (
                  <li key={index}>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <i className={`${item.icon}`}></i>{item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="content-section bg-white">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="section-title">Photo Gallery</h2>
            <Link to="/gallery" className="btn btn-primary">View All</Link>
          </div>
          <div className="gallery-grid">
            {galleryData.map((image) => (
              <div key={image.id} className="gallery-item">
                <img src={image.src} alt={image.alt} className="gallery-image" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Controlled Carousel */}
      <MultiItemCarousel />

    </main>
  );
}

export default Home;