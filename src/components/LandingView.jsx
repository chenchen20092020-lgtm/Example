import './LandingView.css'

/* Signature menu — editorial list, no icon grids */
const SIGNATURES = [
  { num: '01', name: 'Texas Brisket Plate', desc: 'Salt-and-pepper bark, 14 hours over post oak. Sliced to order, never before.', price: 'NT$320', tag: 'Pit classic' },
  { num: '02', name: 'BBQ Pulled Pork', desc: 'Shoulder smoked overnight, pulled by hand, stacked on a toasted brioche bun.', price: 'NT$200', tag: 'Best seller' },
  { num: '03', name: 'Classic Smash Burger', desc: 'Two thin patties seared hard on the flat-top. American cheese. Secret sauce.', price: 'NT$180', tag: null },
  { num: '04', name: 'Smoked Half Chicken', desc: 'Brined 24 hours, finished with Alabama white sauce. Falls off the bone.', price: 'NT$260', tag: null },
  { num: '05', name: 'Burnt End Loaded Fries', desc: 'Crispy fries buried under brisket burnt ends, cheese sauce, and pickled jalapeños.', price: 'NT$150', tag: 'Feeds two' },
]

function LandingView({ onOrder }) {
  return (
    <div className="landing">

      {/* ── Hero: asymmetric split — copy left, order-ticket mockup right ── */}
      <section className="lp-hero">
        <div className="lp-hero-copy">
          <span className="lp-eyebrow">Real pit BBQ · Est. 1987</span>
          <h2 className="lp-headline">
            Smoke is the<br />secret ingredient.
          </h2>
          <p className="lp-sub">
            We light the pit at 4 a.m. so your brisket is ready by noon.
            Order ahead, walk past the line, pay at the counter.
          </p>
          <div className="lp-cta-row">
            <button className="lp-btn-primary" onClick={onOrder}>
              Order for pickup
            </button>
            <a className="lp-btn-ghost" href="#signatures">
              See the menu
            </a>
          </div>
          <p className="lp-hero-note">No app. No account. Ready in ~15 minutes.</p>
        </div>

        {/* CSS mockup: a kitchen order ticket, not a stock photo */}
        <div className="lp-hero-visual" aria-hidden="true">
          <svg className="lp-smoke" viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M60 190 C 30 150, 90 130, 60 95 C 35 65, 80 50, 62 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
            <path d="M85 185 C 65 155, 110 135, 88 105 C 70 80, 105 60, 90 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.2" />
          </svg>
          <div className="lp-ticket">
            <div className="lp-ticket-head">
              <span className="lp-ticket-brand">ED&rsquo;S DINER</span>
              <span className="lp-ticket-sub">ORDER #47 · PICKUP</span>
            </div>
            <ul className="lp-ticket-lines">
              <li><span>Texas Brisket Plate</span><span>×1</span></li>
              <li><span>Burnt End Loaded Fries</span><span>×1</span></li>
              <li><span>Vanilla Milkshake</span><span>×2</span></li>
            </ul>
            <div className="lp-ticket-total">
              <span>TOTAL</span><span>NT$690</span>
            </div>
            <div className="lp-ticket-status">READY IN 15 MIN — LISA</div>
          </div>
        </div>
      </section>

      {/* ── Divider strip ── */}
      <div className="lp-strip" aria-hidden="true">
        <span>Oak &amp; hickory only</span><span>·</span>
        <span>Smoked daily, sold out nightly</span><span>·</span>
        <span>Pay at the counter</span><span>·</span>
        <span>Since 1987</span>
      </div>

      {/* ── Signatures: editorial price list ── */}
      <section className="lp-menu" id="signatures">
        <div className="lp-menu-head">
          <h3 className="lp-section-title">The Signatures</h3>
          <p className="lp-section-sub">Five things we&rsquo;ve spent thirty-nine years getting right.</p>
        </div>
        <ol className="lp-menu-list">
          {SIGNATURES.map(item => (
            <li key={item.num} className="lp-menu-row">
              <span className="lp-menu-num">{item.num}</span>
              <div className="lp-menu-body">
                <div className="lp-menu-titleline">
                  <span className="lp-menu-name">{item.name}</span>
                  {item.tag && <span className="lp-menu-tag">{item.tag}</span>}
                </div>
                <p className="lp-menu-desc">{item.desc}</p>
              </div>
              <span className="lp-menu-price">{item.price}</span>
            </li>
          ))}
        </ol>
        <div className="lp-menu-cta">
          <button className="lp-btn-primary" onClick={onOrder}>Start an order</button>
        </div>
      </section>

      {/* ── The Pit: asymmetric stats + story ── */}
      <section className="lp-pit">
        <div className="lp-pit-stats">
          <div className="lp-stat">
            <span className="lp-stat-num">14<em>hr</em></span>
            <span className="lp-stat-label">Brisket in the smoker</span>
          </div>
          <div className="lp-stat">
            <span className="lp-stat-num">4<em>am</em></span>
            <span className="lp-stat-label">The pit gets lit</span>
          </div>
          <div className="lp-stat">
            <span className="lp-stat-num">2</span>
            <span className="lp-stat-label">Woods. Oak &amp; hickory, nothing else</span>
          </div>
        </div>
        <div className="lp-pit-story">
          <h3 className="lp-section-title">No shortcuts in the pit</h3>
          <p>
            Ed built the first smoker out of a propane tank in 1987 and we still
            cook the same way: fire, wood, salt, pepper, and patience. No liquid
            smoke, no oven finish, no heat lamps.
          </p>
          <p>
            When the brisket runs out, the board says sold out — and we start
            again at 4 a.m. tomorrow.
          </p>
        </div>
      </section>

      {/* ── Visit / final CTA ── */}
      <section className="lp-visit">
        <div className="lp-visit-info">
          <h3 className="lp-section-title">Come hungry</h3>
          <dl className="lp-hours">
            <div><dt>Tue – Fri</dt><dd>11:00 – 20:30</dd></div>
            <div><dt>Sat – Sun</dt><dd>10:00 – 21:00</dd></div>
            <div><dt>Monday</dt><dd>Pit rest day — closed</dd></div>
          </dl>
          <p className="lp-address">88 Gongyi Road, West District, Taichung</p>
        </div>
        <div className="lp-visit-cta">
          <p className="lp-visit-line">Skip the line. The smoker doesn&rsquo;t wait.</p>
          <button className="lp-btn-primary lp-btn-big" onClick={onOrder}>
            Order for pickup
          </button>
        </div>
      </section>

    </div>
  )
}

export default LandingView
