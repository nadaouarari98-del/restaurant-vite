export default function Hero() {
    return (
      <section id="top" className="hero-wrap">
        <div className="hero-bg" aria-hidden="true" />
  
        <div className="container hero-content py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge badge-soft rounded-pill px-3 py-2 mb-3">
                Coastal cuisine • Craft cocktails • Live jazz Fridays
              </span>
  
              <h1 className="display-4 fw-bold lh-1 mb-3">
                A refined dining experience with a <span className="text-white">blue‑hour</span> vibe.
              </h1>
  
              <p className="lead mb-4 opacity-90">
                Fresh seafood, seasonal plates, and a skyline view. Perfect for date nights, celebrations,
                and private dinners.
              </p>
  
              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn btn-brand btn-lg rounded-pill px-4"
                  data-bs-toggle="modal"
                  data-bs-target="#reservationModal"
                >
                  Reserve a table
                </button>
  
                <a className="btn btn-outline-light btn-lg rounded-pill px-4" href="#menu">
                  Explore menu
                </a>
              </div>
  
              <div className="mt-4 d-flex flex-wrap gap-3 text-white-50">
                <div><i className="bi bi-geo-alt me-1" /> Downtown Waterfront</div>
                <div><i className="bi bi-star-fill me-1" /> 4.8 rating (1,200+)</div>
                <div><i className="bi bi-clock me-1" /> Open 12:00–23:30</div>
              </div>
            </div>
  
            <div className="col-lg-5">
              <div className="card card-elevate card-hover rounded-4 overflow-hidden">
              <img
  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80"
  alt="Signature dish"
  className="img-fluid"
  style={{ height: 360, objectFit: 'cover' }}
/>

                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-bold">Chef’s Special</div>
                      <div className="text-muted">Seared tuna • citrus glaze</div>
                    </div>
                    <span className="badge text-bg-primary rounded-pill px-3 py-2">$26</span>
                  </div>
                </div>
              </div>
  
              <div className="divider my-4" />
  
              <div className="row g-3">
                <div className="col-6">
                  <div className="p-3 rounded-4 bg-white bg-opacity-10 border border-white border-opacity-10">
                    <div className="fw-semibold"><i className="bi bi-wine me-1" /> Pairings</div>
                    <div className="small text-white-50">Sommelier picks</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 rounded-4 bg-white bg-opacity-10 border border-white border-opacity-10">
                    <div className="fw-semibold"><i className="bi bi-music-note-beamed me-1" /> Jazz</div>
                    <div className="small text-white-50">Fri & Sat nights</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }