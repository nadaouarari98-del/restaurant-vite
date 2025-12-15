export default function Highlights() {
    const items = [
      { icon: 'bi-award', title: 'Chef-led kitchen', text: 'Seasonal menu inspired by coastal flavors.' },
      { icon: 'bi-droplet', title: 'Fresh ingredients', text: 'Local produce + daily seafood delivery.' },
      { icon: 'bi-door-open', title: 'Private dining', text: 'Birthdays, proposals, corporate dinners.' },
      { icon: 'bi-cup-straw', title: 'Craft bar', text: 'Signature cocktails, zero-proof options.' },
    ];
  
    return (
      <section className="section-pad">
        <div className="container">
          <div className="row align-items-end mb-4 g-3">
            <div className="col-lg-7">
              <h2 className="fw-bold mb-1">Why guests love BlueHarbor</h2>
              <p className="text-muted mb-0">
                Premium service, warm ambience, and food that looks as good as it tastes.
              </p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <a className="btn btn-outline-brand rounded-pill" href="#contact">
                <i className="bi bi-chat-dots me-1" /> Plan a private dinner
              </a>
            </div>
          </div>
  
          <div className="row g-4">
            {items.map((x) => (
              <div className="col-md-6 col-lg-3" key={x.title}>
                <div className="card card-elevate card-hover rounded-4 h-100">
                  <div className="card-body">
                    <div className="d-inline-flex align-items-center justify-content-center rounded-4 bg-primary bg-opacity-10 text-brand"
                         style={{ width: 48, height: 48 }}>
                      <i className={`bi ${x.icon} fs-4`} />
                    </div>
                    <h5 className="mt-3 fw-semibold">{x.title}</h5>
                    <p className="text-muted mb-0">{x.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
  
          <div className="divider my-5" />
  
          <div className="row g-4 text-center">
            <div className="col-6 col-lg-3">
              <div className="fw-bold display-6 mb-0 text-brand">12+</div>
              <div className="text-muted">Signature plates</div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="fw-bold display-6 mb-0 text-brand">4.8</div>
              <div className="text-muted">Average rating</div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="fw-bold display-6 mb-0 text-brand">30–60</div>
              <div className="text-muted">Min. table time</div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="fw-bold display-6 mb-0 text-brand">7/7</div>
              <div className="text-muted">Open weekly</div>
            </div>
          </div>
        </div>
      </section>
    );
  }