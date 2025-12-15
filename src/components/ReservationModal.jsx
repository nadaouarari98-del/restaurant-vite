// eslint-disable-next-line no-unused-vars
const bootstrap = window.bootstrap;

export default function ReservationModal() {
    return (
      <div
        className="modal fade"
        id="reservationModal"
        tabIndex="-1"
        aria-labelledby="reservationModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content rounded-4 overflow-hidden">
            <div className="modal-header">
              <h5 className="modal-title fw-bold" id="reservationModalLabel">
                Reserve a table
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
  
            <div className="modal-body p-0">
              <div className="row g-0">
                <div className="col-lg-5 d-none d-lg-block">
                  <img
                    src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1200&q=80"
                    alt="Restaurant ambience"
                    className="img-fluid h-100"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
  
                <div className="col-lg-7">
                  <div className="p-4">
                    <p className="text-muted mb-4">
                      Fill this form and we’ll confirm by phone/email. (Demo form — not connected to backend yet.)
                    </p>
  
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        alert('Reservation request sent! We will confirm soon.');
                        // Close modal programmatically (Bootstrap JS)
                        const modalEl = document.getElementById('reservationModal');
                        const modal = window.bootstrap?.Modal.getInstance(modalEl) || new window.bootstrap.Modal(modalEl);
                        modal.hide();
                      }}
                    >
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label">Full name</label>
                          <input className="form-control" placeholder="Your name" required />
                        </div>
  
                        <div className="col-md-6">
                          <label className="form-label">Phone</label>
                          <input className="form-control" placeholder="+212..." required />
                        </div>
  
                        <div className="col-md-6">
                          <label className="form-label">Date</label>
                          <input type="date" className="form-control" required />
                        </div>
  
                        <div className="col-md-6">
                          <label className="form-label">Time</label>
                          <input type="time" className="form-control" required />
                        </div>
  
                        <div className="col-md-6">
                          <label className="form-label">Guests</label>
                          <select className="form-select" required defaultValue="2">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                          </select>
                        </div>
  
                        <div className="col-md-6">
                          <label className="form-label">Occasion</label>
                          <select className="form-select" defaultValue="none">
                            <option value="none">None</option>
                            <option value="birthday">Birthday</option>
                            <option value="date">Date night</option>
                            <option value="business">Business dinner</option>
                          </select>
                        </div>
  
                        <div className="col-12">
                          <label className="form-label">Notes</label>
                          <textarea className="form-control" rows="3" placeholder="Allergies, preferences..." />
                        </div>
  
                        <div className="col-12 d-grid mt-2">
                          <button className="btn btn-brand btn-lg rounded-pill" type="submit">
                            <i className="bi bi-calendar2-check me-1" />
                            Send reservation request
                          </button>
                        </div>
  
                        <div className="col-12">
                          <div className="text-muted small">
                            Tip: For same-day reservations, call us directly for the fastest confirmation.
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
                {/* end form */}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  