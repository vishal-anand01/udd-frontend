
import React from 'react';
import { Helmet } from "react-helmet-async";

function SBM() {
  return (
    <main className="pt-5">

      <Helmet>
        <title>SBM | Urban Development Department</title>
      </Helmet>
      
      <section className="content-section">
        <div className="container-fluid">
          <h1 className="section-title">Swachh Bharat Mission</h1>
          <div className="row">
            <div className="col-lg-8">
              <div className="info-card">
                <h3>About Swachh Bharat Mission</h3>
                <p>Swachh Bharat Mission is a nationwide campaign launched by the Government of India to eliminate open defecation and improve solid waste management.</p>
              </div>
              <div className="info-card">
                <h3>Objectives</h3>
                <ul>
                  <li>Elimination of open defecation</li>
                  <li>Eradication of manual scavenging</li>
                  <li>Modern and scientific municipal solid waste management</li>
                  <li>Bring about behavioral change regarding healthy sanitation practices</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="info-card">
                <h5>Key Features</h5>
                <ul className="list-unstyled">
                  <li>✓ Individual Household Latrines</li>
                  <li>✓ Community/Public Toilets</li>
                  <li>✓ Solid Waste Management</li>
                  <li>✓ IEC & Public Awareness</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SBM;
