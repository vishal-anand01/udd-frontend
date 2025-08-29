import { useState } from "react";
import { Helmet } from "react-helmet-async";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Government Officials Meeting",
      category: "meetings",
      description: "High-level meeting discussing urban development strategies"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Infrastructure Development",
      category: "infrastructure",
      description: "Modern infrastructure development project in progress"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Public Ceremony",
      category: "events",
      description: "Foundation stone laying ceremony for smart city project"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Construction Work",
      category: "infrastructure",
      description: "Construction of affordable housing under PMAY scheme"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Smart City Conference",
      category: "events",
      description: "Annual smart cities development conference"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Urban Planning Session",
      category: "meetings",
      description: "Urban planning workshop for municipal officials"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "State Overview",
      category: "infrastructure",
      description: "Aerial view of urban development across Uttarakhand"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Project Launch",
      category: "events",
      description: "Launch of new urban development initiative"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'events', label: 'Events' },
    { id: 'meetings', label: 'Meetings' },
    { id: 'infrastructure', label: 'Infrastructure' }
  ];

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <main className="pt-5">

       <Helmet>
        <title>Gallery | Urban Development Department</title>
      </Helmet>

      <section className="content-section">
        <div className="container-fluid">
          <h1 className="section-title">Photo Gallery</h1>
          
          <div className="row mb-4">
            <div className="col-12">
              <p className="lead">Explore our visual journey showcasing the progress of urban development initiatives across Uttarakhand. From infrastructure projects to government meetings and public events, these images capture the essence of our work towards creating sustainable urban environments.</p>
            </div>
          </div>

          {/* Filter Categories */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="d-flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`btn ${activeCategory === category.id ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid">
            {filteredImages.map((image) => (
              <div 
                key={image.id} 
                className="gallery-item"
                onClick={() => openModal(image)}
              >
                <img 
                  src={image.src} 
                  alt={image.title} 
                  className="gallery-image"
                />
                <div className="position-relative bottom-0 start-0 end-0 bg-dark bg-opacity-75 text-white p-3">
                  <h6 className="mb-1">{image.title}</h6>
                  <small>{image.description}</small>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="row mt-5">
            <div className="col-12">
              <div className="info-card">
                <h3>Gallery Statistics</h3>
                <div className="row text-center">
                  <div className="col-md-3">
                    <div className="display-6 text-primary">{galleryImages.length}</div>
                    <p>Total Photos</p>
                  </div>
                  <div className="col-md-3">
                    <div className="display-6 text-primary">{galleryImages.filter(img => img.category === 'events').length}</div>
                    <p>Event Photos</p>
                  </div>
                  <div className="col-md-3">
                    <div className="display-6 text-primary">{galleryImages.filter(img => img.category === 'infrastructure').length}</div>
                    <p>Infrastructure</p>
                  </div>
                  <div className="col-md-3">
                    <div className="display-6 text-primary">{galleryImages.filter(img => img.category === 'meetings').length}</div>
                    <p>Official Meetings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={closeModal}>
          <div className="text-center">
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title} 
              className="modal-image"
            />
            <div className="mt-3">
              <h4 className="text-white">{selectedImage.title}</h4>
              <p className="text-white-50">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gallery;
