import { Helmet } from "react-helmet-async";
function NagarSeva() {
  return (
    <main className="pt-5">

        <Helmet>
        <title>Nagar Seva | Urban Development Department</title>
      </Helmet>
      <section className="content-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <h1 className="section-title">About NagarSeva</h1>

              <div className="row mt-4">
                <div className="col-lg-8">
                  <div className="info-card">
                    <h3>Our Mission</h3>
                    <p>NagarSeva aims to provide seamless, transparent, and citizen-centric municipal services through digital platforms, empowering Urban Local Bodies (ULBs) to enhance service delivery and promote participatory urban governance.</p>
                  </div>

                  <div className="info-card">
                    <h3>Objectives</h3>
                    <ul>
                      <li>To digitize and simplify access to essential municipal services</li>
                      <li>To improve transparency, accountability, and citizen engagement</li>
                      <li>To reduce delays and improve efficiency in service delivery</li>
                      <li>To integrate municipal services under a unified digital platform</li>
                    </ul>
                  </div>

                  <div className="info-card">
                    <h3>Services Offered</h3>
                    <ul>
                      <li>Online Birth & Death Certificate Issuance</li>
                      <li>Property Tax Payment and Assessment</li>
                      <li>Trade License Applications</li>
                      <li>Building Plan Approvals</li>
                      <li>Grievance Redressal System</li>
                      <li>Water & Sewerage Connections</li>
                      <li>Solid Waste Management Tracking</li>
                    </ul>
                  </div>

                  <div className="info-card">
                    <h3>Key Initiatives</h3>
                    <p>Under NagarSeva, the Urban Development Department has launched a unified citizen service portal, mobile applications for on-the-go services, integration with UIDAI for identity verification, and geotagged monitoring systems for infrastructure projects.</p>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="info-card">
                    <h4><i className="fas fa-chart-bar card-icon"></i> Beneficiary Statistics</h4>
                    <ul className="list-unstyled">
                      <li><strong>Registered Users:</strong> 5,00,000+</li>
                      <li><strong>Services Offered:</strong> 20+</li>
                      <li><strong>ULBs Integrated:</strong> 100+</li>
                      <li><strong>Daily Requests Processed:</strong> 12,000+</li>
                    </ul>
                  </div>

                  <div className="info-card">
                    <h4><i className="fas fa-globe card-icon"></i> Coverage</h4>
                    <p>NagarSeva covers all Urban Local Bodies across Uttarakhand including Nagar Nigams, Nagar Palikas, and Nagar Panchayats, bringing essential services closer to over 30 lakh citizens.</p>
                  </div>

                  <div className="info-card">
                    <h4><i className="fas fa-envelope card-icon"></i>Contact Information</h4>
                    <p><strong>Support Address:</strong><br />
                      NagarSeva Helpdesk,<br />
                      Directorate of Urban Development,<br />
                      Dehradun, Uttarakhand</p>
                    <p><strong>Phone:</strong> +91-135-XXXXXXX<br />
                      <strong>Email:</strong> nagarseva-support@udd.uk.gov.in</p>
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

export default NagarSeva;
