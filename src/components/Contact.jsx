export default function Contact() {
    return (
      <section id="contact" className="section-pad bg-light">
        <div className="container">
          <div className="row align-items-end mb-4 g-3">
            <div className="col-lg-7">
              <h2 className="fw-bold mb-1">Contact & location</h2>
              <p className="text-muted mb-0">Questions, private dining, or special requests.</p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <button
                className="btn btn-brand rounded-pill"
                data-bs-toggle="modal"
                data-bs-target="#reservationModal"
              >
                <i className="bi bi-calendar2-check me-1" />
                Reserve now
              </button>
            </div>
          </div>
  
          <div className="row g-4">
            {/* Left: contact card + form */}
            <div className="col-lg-5">
              <div className="card card-elevate rounded-4 h-100">
                <div className="card-body p-4">
                  <div className="d-flex gap-3 mb-3">
                    <div className="text-brand fs-4">
                      <i className="bi bi-geo-alt" />
                    </div>
                    <div>
                      <div className="fw-semibold">Address</div>
                      <div className="text-muted">123 Waterfront Ave, Downtown</div>
                    </div>
                  </div>
  
                  <div className="d-flex gap-3 mb-3">
                    <div className="text-brand fs-4">
                      <i className="bi bi-telephone" />
                    </div>
                    <div>
                      <div className="fw-semibold">Phone</div>
                      <div className="text-muted">(+212) 6 00 00 00 00</div>
                    </div>
                  </div>
  
                  <div className="d-flex gap-3 mb-3">
                    <div className="text-brand fs-4">
                      <i className="bi bi-clock" />
                    </div>
                    <div>
                      <div className="fw-semibold">Hours</div>
                      <div className="text-muted">
                        Mon–Thu: 12:00–23:00<br />
                        Fri–Sat: 12:00–00:00<br />
                        Sun: 12:00–22:00
                      </div>
                    </div>
                  </div>
  
                  <div className="divider my-4" />
  
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      alert('Thanks! We received your message.');
                    }}
                  >
                    <div className="mb-3">
                      <label className="form-label">Your name</label>
                      <input className="form-control" placeholder="Name" required />
                    </div>
  
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="name@email.com"
                        required
                      />
                    </div>
  
                    <div className="mb-3">
                      <label className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        rows="4"
                        placeholder="How can we help?"
                        required
                      />
                    </div>
  
                    <button className="btn btn-brand w-100 rounded-pill" type="submit">
                      <i className="bi bi-send me-1" />
                      Send message
                    </button>
                  </form>
                </div>
              </div>
            </div>
  
            {/* Right: embedded map + newsletter */}
            <div className="col-lg-7">
              <div className="card card-elevate rounded-4 overflow-hidden mb-4">
                <div className="ratio ratio-16x9">
                  {/* Replace with your real Google Maps embed if you want */}
                  <iframe
                    title="Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-0.140%2C51.505%2C-0.11%2C51.52&layer=mapnik"
                    style={{ border: 0 }}
                    loading="lazy"
                  />
                </div>
              </div>
  
              <div className="card card-elevate rounded-4">
                <div className="card-body p-4">
                  <div className="d-flex align-items-start justify-content-between flex-wrap gap-3">
                    <div>
                      <h5 className="fw-bold mb-1">Get updates</h5>
                      <p className="text-muted mb-0">
                        Seasonal menu drops, events, and special offers (no spam).
                      </p>
                    </div>
                    <span className="badge badge-soft rounded-pill px-3 py-2">
                      <i className="bi bi-envelope-paper me-1" />
                      Newsletter
                    </span>
                  </div>
  
                  <form
                    className="row g-2 mt-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      alert('Subscribed! See you soon.');
                    }}
                  >
                    <div className="col-md-8">
                      <input
                        className="form-control form-control-lg"
                        type="email"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <div className="col-md-4 d-grid">
                      <button className="btn btn-brand btn-lg rounded-pill" type="submit">
                        Subscribe
                      </button>
                    </div>
                    <div className="col-12">
                      <div className="text-muted small mt-1">
                        By subscribing, you agree to receive emails from BlueHarbor.
                      </div>
                    </div>
                  </form>
  
                  <div className="divider my-4" />
  
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <div className="p-3 rounded-4 bg-primary bg-opacity-10">
                        <div className="fw-semibold">
                          <i className="bi bi-truck me-1 text-brand" />
                          Delivery partners
                        </div>
                        <div className="text-muted small">Available in selected zones</div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="p-3 rounded-4 bg-primary bg-opacity-10">
                        <div className="fw-semibold">
                          <i className="bi bi-people me-1 text-brand" />
                          Group bookings
                        </div>
                        <div className="text-muted small">Menus for 8+ guests</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* end right */}
          </div>
        </div>
      </section>
    );
  }
  