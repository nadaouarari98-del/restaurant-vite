export default function Gallery() {
    const images = [
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1525268771113-32d9e9021a97?auto=format&fit=crop&w=1400&q=80',
    ];
  
    return (
      <section id="gallery" className="section-pad">
        <div className="container">
          <div className="row align-items-end mb-4 g-3">
            <div className="col-lg-7">
              <h2 className="fw-bold mb-1">Gallery</h2>
              <p className="text-muted mb-0">A glimpse of the room, the bar, and our plates.</p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <span className="badge badge-soft rounded-pill px-3 py-2">
                <i className="bi bi-camera me-1" />
                #BlueHarborNights
              </span>
            </div>
          </div>
  
          <div className="row g-3">
            {images.map((src, idx) => (
              <div className="col-12 col-md-6 col-lg-4" key={src}>
                <img className="gallery-img card-hover" src={src} alt={`Gallery ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }