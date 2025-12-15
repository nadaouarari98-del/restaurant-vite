export default function Events() {
    const events = [
      {
        title: 'Live Jazz Fridays',
        meta: 'Every Friday • 20:00',
        text: 'Smooth jazz trio + late-night bites.',
        icon: 'bi-music-note-beamed',
      },
      {
        title: 'Sunset Happy Hour',
        meta: 'Mon–Thu • 17:00–19:00',
        text: 'Cocktail specials + small plates.',
        icon: 'bi-cup-straw',
      },
      {
        title: 'Private Dining',
        meta: 'Groups 8–40',
        text: 'Customized menu, dedicated staff, AV options.',
        icon: 'bi-door-open',
      },
    ];
  
    return (
      <section id="events" className="section-pad bg-light">
        <div className="container">
          <div className="row align-items-end mb-4 g-3">
            <div className="col-lg-7">
              <h2 className="fw-bold mb-1">Events & experiences</h2>
              <p className="text-muted mb-0">
                More than dinner — make it a night out.
              </p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <a className="btn btn-outline-brand rounded-pill" href="#contact">
                <i className="bi bi-envelope me-1" />
                Ask about availability
              </a>
            </div>
          </div>
  
          <div className="row g-4">
            {events.map((e) => (
              <div className="col-md-6 col-lg-4" key={e.title}>
                <div className="card card-elevate card-hover rounded-4 h-100">
                  <div className="card-body">
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-4 bg-primary bg-opacity-10 text-brand"
                      style={{ width: 52, height: 52 }}
                    >
                      <i className={`bi ${e.icon} fs-4`} />
                    </div>
                    <h5 className="mt-3 fw-semibold mb-1">{e.title}</h5>
                    <div className="text-muted small mb-2">{e.meta}</div>
                    <p className="text-muted mb-0">{e.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
  
          <div className="mt-5 p-4 p-lg-5 rounded-4 card-elevate bg-white">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <h4 className="fw-bold mb-2">Planning a celebration?</h4>
                <p className="text-muted mb-0">
                  Tell us your date, guests, and style — we’ll design a perfect experience.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <button
                  className="btn btn-brand btn-lg rounded-pill px-4"
                  data-bs-toggle="modal"
                  data-bs-target="#reservationModal"
                >
                  Start booking
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }