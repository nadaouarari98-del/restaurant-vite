export default function Footer() {
    const year = new Date().getFullYear();
  
    return (
      <footer className="footer pt-5 pb-4">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="fw-bold fs-4 mb-2">BlueHarbor</div>
              <p className="mb-3" style={{ color: 'rgba(255,255,255,.72)' }}>
                Coastal-inspired dining with a modern blue-hour atmosphere.
                Come for the food, stay for the music.
              </p>
              <div className="d-flex gap-2">
                <a className="btn btn-sm btn-outline-light rounded-pill" href="#">
                  <i className="bi bi-instagram me-1" /> Instagram
                </a>
                <a className="btn btn-sm btn-outline-light rounded-pill" href="#">
                  <i className="bi bi-facebook me-1" /> Facebook
                </a>
              </div>
            </div>
  
            <div className="col-6 col-lg-2">
              <div className="fw-semibold mb-2">Explore</div>
              <div className="d-flex flex-column gap-1">
                <a href="#menu" className="text-decoration-none">Menu</a>
                <a href="#gallery" className="text-decoration-none">Gallery</a>
                <a href="#events" className="text-decoration-none">Events</a>
                <a href="#reviews" className="text-decoration-none">Reviews</a>
              </div>
            </div>
  
            <div className="col-6 col-lg-2">
              <div className="fw-semibold mb-2">Contact</div>
              <div className="d-flex flex-column gap-1" style={{ color: 'rgba(255,255,255,.72)' }}>
                <span><i className="bi bi-telephone me-1" /> (+212) 6 00 00 00 00</span>
                <span><i className="bi bi-envelope me-1" /> hello@blueharbor.com</span>
              </div>
            </div>
  
            <div className="col-lg-4">
              <div className="fw-semibold mb-2">Tonight’s vibe</div>
              <div className="p-3 rounded-4 border border-light border-opacity-10">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <div className="fw-semibold">Sunset Happy Hour</div>
                    <div style={{ color: 'rgba(255,255,255,.72)' }} className="small">
                      Mon–Thu 17:00–19:00
                    </div>
                  </div>
                  <span className="badge text-bg-light rounded-pill">-20%</span>
                </div>
              </div>
            </div>
          </div>
  
          <div className="divider my-4" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.25), transparent)' }} />
  
          <div className="d-flex flex-column flex-md-row justify-content-between gap-2 small" style={{ color: 'rgba(255,255,255,.72)' }}>
            <div>© {year} BlueHarbor. All rights reserved.</div>
            <div className="d-flex gap-3">
              <a className="text-decoration-none" href="#">Privacy</a>
              <a className="text-decoration-none" href="#">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    );
  }
  