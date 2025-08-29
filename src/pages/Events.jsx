import { Helmet } from "react-helmet-async";

function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Smart Cities Development Conference 2025",
      date: "January 15, 2025",
      time: "10:00 AM - 5:00 PM",
      venue: "Convention Center, Dehradun",
      description: "Annual conference on smart city initiatives and technology integration in urban planning. Industry experts will discuss latest trends and innovations.",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      status: "registration-open"
    },
    {
      id: 2,
      title: "PMAY Beneficiary Information Session",
      date: "January 20, 2025",
      time: "2:00 PM - 4:00 PM",
      venue: "District Collectorate, Haridwar",
      description: "Information session for new PMAY beneficiaries covering application process, eligibility criteria, and documentation requirements.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      status: "registration-open"
    },
    {
      id: 3,
      title: "Urban Planning Workshop for Municipal Officials",
      date: "February 10, 2025",
      time: "9:00 AM - 6:00 PM",
      venue: "Training Institute, Rishikesh",
      description: "Comprehensive workshop on modern urban planning techniques, GIS mapping, and sustainable development practices.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      status: "upcoming"
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Annual Urban Development Review Meeting",
      date: "December 15, 2024",
      venue: "Secretariat, Dehradun",
      description: "Review of urban development projects and planning for upcoming fiscal year.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    },
    {
      id: 5,
      title: "Swachh Bharat Mission Progress Assessment",
      date: "November 28, 2024",
      venue: "Multiple Cities",
      description: "Assessment of cleanliness initiatives and waste management systems across urban areas.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    },
    {
      id: 6,
      title: "Digital India Initiative Launch",
      date: "October 20, 2024",
      venue: "IT Park, Dehradun",
      description: "Launch of digital services portal for urban development department services.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200"
    }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'registration-open':
        return <span className="badge bg-success">Registration Open</span>;
      case 'upcoming':
        return <span className="badge bg-primary">Upcoming</span>;
      default:
        return null;
    }
  };

  return (
    <main className="pt-5">

      <Helmet>
        <title>Events | Urban Development Department</title>
      </Helmet>

      <section className="content-section">
        <div className="container-fluid">
          <h1 className="section-title">Events & Programs</h1>

          {/* Upcoming Events */}
          <div className="mb-5">
            <h2 className="h3 mb-4">Upcoming Events</h2>
            <div className="row">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="col-lg-4 col-md-6 mb-4">
                  <div className="event-card h-100">
                    <img src={event.image} alt={event.title} className="event-image" />
                    <div className="event-content">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div className="event-date">{event.date}</div>
                        {getStatusBadge(event.status)}
                      </div>
                      <h5 className="mb-2">{event.title}</h5>
                      <p className="text-muted small mb-2">
                        <i className="fas fa-clock me-1"></i>{event.time}<br />
                        <i className="fas fa-map-marker-alt me-1"></i>{event.venue}
                      </p>
                      <p className="mb-3">{event.description}</p>
                      <div className="mt-auto">
                        {event.status === 'registration-open' && (
                          <button className="btn btn-primary btn-sm me-2">Register Now</button>
                        )}
                        <button className="btn btn-outline-primary btn-sm">Learn More</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Past Events */}
          <div className="mb-5">
            <h2 className="h3 mb-4">Past Events</h2>
            <div className="row">
              {pastEvents.map((event) => (
                <div key={event.id} className="col-lg-4 col-md-6 mb-4">
                  <div className="event-card h-100">
                    <img src={event.image} alt={event.title} className="event-image" />
                    <div className="event-content">
                      <div className="event-date">{event.date}</div>
                      <h5 className="mb-2">{event.title}</h5>
                      <p className="text-muted small mb-2">
                        <i className="fas fa-map-marker-alt me-1"></i>{event.venue}
                      </p>
                      <p className="mb-3">{event.description}</p>
                      <div className="mt-auto">
                        <button className="btn btn-outline-primary btn-sm">View Gallery</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Event Calendar */}
          <div className="info-card">
            <h3><i className="fas fa-calendar card-icon"></i>Event Calendar</h3>
            <div className="row">
              <div className="col-md-8">
                <p>Stay updated with all upcoming events, workshops, and training programs organized by the Urban Development Department. Our events are designed to promote knowledge sharing, capacity building, and stakeholder engagement.</p>

                <h5>Types of Events:</h5>
                <ul>
                  <li><strong>Conferences:</strong> Large-scale events featuring industry experts and policy makers</li>
                  <li><strong>Workshops:</strong> Hands-on training sessions for municipal officials and stakeholders</li>
                  <li><strong>Information Sessions:</strong> Citizen awareness programs about government schemes</li>
                  <li><strong>Review Meetings:</strong> Progress assessment and planning sessions</li>
                </ul>
              </div>
              <div className="col-md-4">
                <div className="text-center">
                  <i className="fas fa-calendar-alt display-4 text-primary mb-3"></i>
                  <h5>Subscribe to Updates</h5>
                  <p className="small text-muted">Get notified about upcoming events and registration deadlines</p>
                  <button className="btn btn-primary">Subscribe</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Events;
