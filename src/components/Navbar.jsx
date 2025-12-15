export default function Navbar() {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-brand sticky-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold letter-spacing-1" href="#top">
            BlueHarbor <span className="opacity-75 fw-normal">Restaurant</span>
          </a>
  
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMain"
            aria-controls="navMain"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
  
          <div className="collapse navbar-collapse" id="navMain">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-2">
              <li className="nav-item"><a className="nav-link" href="#menu">Menu</a></li>
              <li className="nav-item"><a className="nav-link" href="#gallery">Gallery</a></li>
              <li className="nav-item"><a className="nav-link" href="#events">Events</a></li>
              <li className="nav-item"><a className="nav-link" href="#reviews">Reviews</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
  
              <li className="nav-item ms-lg-2">
                <button
                  className="btn btn-light btn-sm rounded-pill fw-semibold"
                  data-bs-toggle="modal"
                  data-bs-target="#reservationModal"
                >
                  <i className="bi bi-calendar2-check me-1" />
                  Reserve
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }