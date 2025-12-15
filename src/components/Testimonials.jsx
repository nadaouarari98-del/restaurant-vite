export default function Testimonials() {
    const reviews = [
      {
        name: 'Sarah M.',
        text: 'Everything felt premium — the service, the plating, the music. The Blue Hour Spritz is a must.',
        rating: 5,
      },
      {
        name: 'Nadia K.',
        text: 'Best salmon I’ve had in a long time. Great ambience for a date night.',
        rating: 5,
      },
      {
        name: 'David P.',
        text: 'We hosted a private dinner for 18 guests — flawless organization and amazing food.',
        rating: 5,
      },
    ];
  
    return (
      <section id="reviews" className="section-pad">
        <div className="container">
          <div className="row align-items-end mb-4 g-3">
            <div className="col-lg-7">
              <h2 className="fw-bold mb-1">Guests reviews</h2>
              <p className="text-muted mb-0">Real words from real diners.</p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <span className="badge badge-soft rounded-pill px-3 py-2">
                <i className="bi bi-star-fill me-1" />
                4.8 average rating
              </span>
            </div>
          </div>
  
          <div className="row g-4">
            {reviews.map((r) => (
              <div className="col-md-6 col-lg-4" key={r.name}>
                <div className="card card-elevate card-hover rounded-4 h-100">
                  <div className="card-body">
                    <div className="mb-2">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <i key={i} className="bi bi-star-fill text-warning me-1" />
                      ))}
                    </div>
                    <p className="text-muted mb-3">“{r.text}”</p>
                    <div className="fw-semibold">{r.name}</div>
                    <div className="text-muted small">Local Guide</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
  
          <div className="mt-5 text-center">
            <a className="btn btn-outline-brand rounded-pill" href="#contact">
              <i className="bi bi-geo-alt me-1" />
              Visit us tonight
            </a>
          </div>
        </div>
      </section>
    );
  }