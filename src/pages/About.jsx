import { Helmet } from "react-helmet-async";

function About() {
  return (
    <main className="pt-5">
      <Helmet>
        <title>About Us | Urban Development Dept.</title>
      </Helmet>

      <section className="content-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <h1 className="section-title">About Urban Development Department</h1>

              <div className="row mt-4">
                <div className="col-lg-8">
                  <div className="info-card">
                    <h3>Our Mission</h3>
                    <p>The Urban Development Department of Uttarakhand is committed to creating sustainable, livable, and economically vibrant urban areas. We strive to improve the quality of life for urban residents through comprehensive planning, infrastructure development, and innovative governance solutions.</p>
                  </div>

                  <div className="info-card">
                    <h3>Our Vision</h3>
                    <p>To transform Uttarakhand's urban areas into models of sustainable development that provide equitable access to basic services, economic opportunities, and a high quality of life for all citizens.</p>
                  </div>

                  <div className="info-card">
                    <h3>Key Responsibilities</h3>
                    <ul>
                      <li>Urban planning and development policy formulation</li>
                      <li>Implementation of central and state government schemes</li>
                      <li>Coordination with urban local bodies</li>
                      <li>Infrastructure development and maintenance</li>
                      <li>Housing and slum development programs</li>
                      <li>Smart city initiatives and technology integration</li>
                    </ul>
                  </div>

                  <div className="info-card">
                    <h3>Organizational Structure</h3>
                    <p>The department operates under the guidance of the Secretary, Urban Development, and comprises various divisions including Planning, Housing, Infrastructure, and Urban Local Bodies. Each division works in coordination to ensure effective implementation of urban development programs.</p>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="info-card">
                    <h4><i className="fas fa-users card-icon"></i>Department Statistics</h4>
                    <ul className="list-unstyled">
                      <li><strong>Urban Local Bodies:</strong> 107</li>
                      <li><strong>Nagar Nigams:</strong> 11</li>
                      <li><strong>Nagar Palika Parishads:</strong> 45</li>
                      <li><strong>Nagar Panchayats:</strong> 51</li>
                      <li><strong>Urban Population:</strong> 30.69%</li>
                    </ul>
                  </div>

                  <div className="info-card">
                    <h4><i className="fas fa-map card-icon"></i>Coverage Area</h4>
                    <p>The department covers an urban area of 2013.85 Sq Km, which represents 4.4% of the total state area, serving over 30 lakh urban residents across Uttarakhand.</p>
                  </div>

                  <div className="info-card">
                    <h4><i className="fas fa-phone card-icon"></i>Contact Information</h4>
                    <p><strong>Address:</strong><br />
                      31/62, Rajpur Rd, Indra Market,<br />
                      Dehradun, Uttarakhand 248001, India<br /></p>
                    <p><strong>Phone:</strong>+91 836 009 4285<br />
                      <strong>Email:</strong> udd-team@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
