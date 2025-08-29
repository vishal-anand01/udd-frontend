import { Helmet } from "react-helmet-async";

function Schemes() {
  const schemes = [
    {
      id: 1,
      title: "Pradhan Mantri Awas Yojana (PMAY)",
      description: "A flagship housing scheme aimed at providing affordable housing to the urban poor and middle-income groups.",
      features: [
        "Interest subsidy on home loans",
        "Direct financial assistance",
        "Credit-linked subsidy scheme",
        "Affordable housing in partnership"
      ],
      eligibility: "Families with annual income up to ₹18 lakh",
      icon: "fas fa-home"
    },
    {
      id: 2,
      title: "Atal Mission for Rejuvenation and Urban Transformation (AMRUT)",
      description: "Focused on infrastructure development to improve quality of life in urban areas.",
      features: [
        "Water supply systems",
        "Sewerage and septage management",
        "Storm water drainage",
        "Urban transport infrastructure"
      ],
      eligibility: "All cities with population above 1 lakh",
      icon: "fas fa-water"
    },
    {
      id: 3,
      title: "Smart Cities Mission",
      description: "Technology-driven urban development program to create sustainable and citizen-friendly cities.",
      features: [
        "Digital infrastructure",
        "E-governance solutions",
        "Smart utilities management",
        "Integrated command and control centers"
      ],
      eligibility: "Selected cities based on competition",
      icon: "fas fa-city"
    },
    {
      id: 4,
      title: "Swachh Bharat Mission (Urban)",
      description: "Aims to eliminate open defecation and improve solid waste management in urban areas.",
      features: [
        "Construction of toilets",
        "Waste segregation at source",
        "Waste processing facilities",
        "Behavior change communication"
      ],
      eligibility: "All urban local bodies",
      icon: "fas fa-recycle"
    },
    {
      id: 5,
      title: "Digital India Land Records Modernization",
      description: "Digitization of land records and property registration processes.",
      features: [
        "Online property registration",
        "Digital land records",
        "Transparent processes",
        "Reduced processing time"
      ],
      eligibility: "All property owners and buyers",
      icon: "fas fa-file-digital"
    },
    {
      id: 6,
      title: "Urban Transport Scheme",
      description: "Development of sustainable urban transport systems including metro, bus rapid transit, and non-motorized transport.",
      features: [
        "Metro rail projects",
        "Bus rapid transit systems",
        "Cycling and walking infrastructure",
        "Integrated transport hubs"
      ],
      eligibility: "Cities with population above 10 lakh",
      icon: "fas fa-bus"
    }
  ];

  return (
    <main className="pt-5">
      <Helmet>
        <title>Schemes | Urban Development Department</title>
      </Helmet>


      <section className="content-section">
        <div className="container-fluid">
          <h1 className="section-title">Government Schemes & Initiatives</h1>

          <div className="row">
            {schemes.map((scheme) => (
              <div key={scheme.id} className="col-lg-6 col-md-12 mb-4">
                <div className="info-card h-100">
                  <div className="d-flex align-items-start mb-3">
                    <i className={`${scheme.icon} card-icon me-3 fs-2`}></i>
                    <div>
                      <h3 className="mb-2">{scheme.title}</h3>
                      <p className="text-muted">{scheme.description}</p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <h5>Key Features:</h5>
                    <ul>
                      {scheme.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-3">
                    <h6><strong>Eligibility:</strong> {scheme.eligibility}</h6>
                  </div>

                  <div className="mt-auto">
                    <button className="btn btn-primary me-2">Apply Now</button>
                    <button className="btn btn-outline-primary">Learn More</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row mt-5">
            <div className="col-12">
              <div className="info-card">
                <h3>How to Apply</h3>
                <div className="row">
                  <div className="col-md-3 text-center mb-3">
                    <i className="fas fa-user-plus fs-1 text-primary mb-2"></i>
                    <h5>Step 1</h5>
                    <p>Register on the official portal</p>
                  </div>
                  <div className="col-md-3 text-center mb-3">
                    <i className="fas fa-file-alt fs-1 text-primary mb-2"></i>
                    <h5>Step 2</h5>
                    <p>Fill application form with required details</p>
                  </div>
                  <div className="col-md-3 text-center mb-3">
                    <i className="fas fa-upload fs-1 text-primary mb-2"></i>
                    <h5>Step 3</h5>
                    <p>Upload necessary documents</p>
                  </div>
                  <div className="col-md-3 text-center mb-3">
                    <i className="fas fa-check-circle fs-1 text-primary mb-2"></i>
                    <h5>Step 4</h5>
                    <p>Submit and track your application</p>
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

export default Schemes;
