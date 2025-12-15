export default function Menu() {
    const categories = [
      {
        name: 'Starters',
        note: 'Light bites to begin',
        items: [
          { title: 'BlueHarbor oysters', desc: 'Lemon, mignonette, herb oil', price: '$18' },
          { title: 'Crispy calamari', desc: 'Smoked paprika aioli, lime', price: '$14' },
          { title: 'Burrata & tomatoes', desc: 'Basil, olive oil, sea salt', price: '$15' },
        ],
      },
      {
        name: 'Mains',
        note: 'The signature plates',
        items: [
          { title: 'Miso glazed salmon', desc: 'Charred broccolini, citrus', price: '$28' },
          { title: 'Steak & pepper butter', desc: 'Roasted potatoes, greens', price: '$34' },
          { title: 'Truffle mushroom risotto', desc: 'Parmesan, herbs', price: '$24' },
        ],
      },
      {
        name: 'Desserts',
        note: 'Sweet endings',
        items: [
          { title: 'Blueberry cheesecake', desc: 'Vanilla bean, berry coulis', price: '$12' },
          { title: 'Warm chocolate lava', desc: 'Salted caramel gelato', price: '$13' },
          { title: 'Citrus tart', desc: 'Whipped cream, zest', price: '$11' },
        ],
      },
      {
        name: 'Drinks',
        note: 'Cocktails & zero-proof',
        items: [
          { title: 'Blue Hour Spritz', desc: 'Citrus, sparkling, mint', price: '$12' },
          { title: 'Smoked Old Fashioned', desc: 'Bourbon, bitters, orange', price: '$15' },
          { title: 'Sea Breeze (0%)', desc: 'Cranberry, lime, tonic', price: '$9' },
        ],
      },
    ];
  
    return (
      <section id="menu" className="section-pad bg-light">
        <div className="container">
          <div className="row align-items-end mb-4 g-3">
            <div className="col-lg-7">
              <h2 className="fw-bold mb-1">Menu highlights</h2>
              <p className="text-muted mb-0">
                A seasonal selection. Ask our team for today’s chef specials.
              </p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <button
                className="btn btn-brand rounded-pill"
                data-bs-toggle="modal"
                data-bs-target="#reservationModal"
              >
                <i className="bi bi-calendar2-check me-1" />
                Book dinner tonight
              </button>
            </div>
          </div>
  
          <div className="row g-4">
            {categories.map((cat) => (
              <div className="col-md-6 col-lg-3" key={cat.name}>
                <div className="card card-elevate card-hover rounded-4 h-100">
                  <div className="card-body">
                    <div className="d-flex align-items-start justify-content-between mb-2">
                      <div>
                        <h5 className="fw-semibold mb-1">{cat.name}</h5>
                        <div className="text-muted small">{cat.note}</div>
                      </div>
                      <span className="badge badge-soft rounded-pill">Popular</span>
                    </div>
  
                    <div className="mt-3">
                      {cat.items.map((item) => (
                        <div key={item.title} className="py-2">
                          <div className="d-flex justify-content-between gap-3">
                            <div className="fw-semibold">{item.title}</div>
                            <div className="text-brand fw-bold">{item.price}</div>
                          </div>
                          <div className="text-muted small">{item.desc}</div>
                        </div>
                      ))}
                    </div>
  
                    <div className="divider my-3" />
  
                    <div className="d-flex align-items-center justify-content-between">
                      <span className="text-muted small">
                        <i className="bi bi-info-circle me-1" />
                        Ask about allergies
                      </span>
                      <a href="#contact" className="btn btn-sm btn-outline-brand rounded-pill">
                        Contact
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
  
          <div className="mt-5 p-4 p-lg-5 rounded-4 card-elevate bg-white">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <h4 className="fw-bold mb-2">Chef tasting (limited seats)</h4>
                <p className="text-muted mb-0">
                  6-course experience curated daily. Great for anniversaries and celebrations.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <button
                  className="btn btn-brand btn-lg rounded-pill px-4"
                  data-bs-toggle="modal"
                  data-bs-target="#reservationModal"
                >
                  Reserve tasting
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }