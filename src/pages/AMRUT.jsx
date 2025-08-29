
import React from 'react';
import { Helmet } from "react-helmet-async";

function AMRUT() {
  return (
    <main className="pt-5">
        <Helmet>
        <title>Amrut | Urban Development Department</title>
      </Helmet>

      <section className="content-section">
        <div className="container-fluid">
          <h1 className="section-title">Atal Mission for Rejuvenation and Urban Transformation</h1>
          <div className="row">
            <div className="col-lg-8">
              <div className="info-card">
                <h3>About AMRUT</h3>
                <p>AMRUT mission focuses on infrastructure creation that could ensure adequate robust sewage networks and water supply for urban transformation.</p>
              </div>
              <div className="info-card">
                <h3>Mission Components</h3>
                <div className="row">
                  <div className="col-md-6">
                    <h5>Water Supply</h5>
                    <p>Universal coverage of water supply to all households</p>
                  </div>
                  <div className="col-md-6">
                    <h5>Sewerage & Septage Management</h5>
                    <p>Coverage of sewerage and septage management</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="info-card">
                <h5>Key Objectives</h5>
                <ul className="list-unstyled">
                  <li>✓ Water Supply Coverage</li>
                  <li>✓ Sewerage Coverage</li>
                  <li>✓ Storm Water Drainage</li>
                  <li>✓ Urban Transport</li>
                  <li>✓ Green Spaces & Parks</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AMRUT;
