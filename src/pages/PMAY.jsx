
import React from 'react';
import { Helmet } from "react-helmet-async";

function PMAY() {
  return (
    <main className="pt-5">
        <Helmet>
        <title>PMAY | Urban Development Department</title>
      </Helmet>
      <section className="content-section">
        <div className="container-fluid">
          <h1 className="section-title">Pradhan Mantri Awas Yojana</h1>
          <div className="row">
            <div className="col-lg-8">
              <div className="info-card">
                <h3>About PMAY</h3>
                <p>Pradhan Mantri Awas Yojana is an initiative by Government of India to provide affordable housing to the urban and rural poor with a target to build 20 million affordable houses by 31 March 2022.</p>
              </div>
              <div className="info-card">
                <h3>Components</h3>
                <div className="row">
                  <div className="col-md-6">
                    <h5>Credit Linked Subsidy Scheme (CLSS)</h5>
                    <p>Interest subsidy on home loans for different income groups.</p>
                  </div>
                  <div className="col-md-6">
                    <h5>Affordable Housing in Partnership (AHP)</h5>
                    <p>Public-private partnership model for affordable housing.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="info-card">
                <h5>Eligibility Criteria</h5>
                <ul className="list-unstyled">
                  <li>✓ EWS: Up to ₹3 lakh annual income</li>
                  <li>✓ LIG: ₹3-6 lakh annual income</li>
                  <li>✓ MIG-I: ₹6-12 lakh annual income</li>
                  <li>✓ MIG-II: ₹12-18 lakh annual income</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PMAY;
