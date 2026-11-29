import React from 'react';
import { useState } from 'react';
import { NavLink, Route, Routes, Link, useLocation } from 'react-router-dom';

const destinations = [
  { name: 'Bali, Indonesia', country: 'INDONESIA', price: '₹28,999', days: '5 days', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85', tag: 'Tropical escape', description: 'Rice terraces, peaceful temples and sunsets by the sea.' },
  { name: 'Swiss Alps', country: 'SWITZERLAND', price: '₹64,999', days: '7 days', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=85', tag: 'Mountain magic', description: 'Alpine villages, scenic train rides and crisp mountain air.' },
  { name: 'Santorini, Greece', country: 'GREECE', price: '₹52,499', days: '6 days', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85', tag: 'Coastal charm', description: 'Whitewashed streets, blue domes and beautiful sea views.' },
  { name: 'Kyoto, Japan', country: 'JAPAN', price: '₹48,999', days: '6 days', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85', tag: 'Culture & calm', description: 'Ancient shrines, quiet gardens and unforgettable food.' },
  { name: 'Munnar, India', country: 'KERALA, INDIA', price: '₹12,499', days: '3 days', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85', tag: 'Green getaway', description: 'Rolling tea gardens, misty hills and slow mornings.' },
  { name: 'Dubai, UAE', country: 'UNITED ARAB EMIRATES', price: '₹34,999', days: '4 days', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85', tag: 'City adventure', description: 'Skyline views, desert experiences and vibrant city life.' }
];

const packages = [
  { title: 'Island Slowdown', place: 'Bali, Indonesia', duration: '5 Days / 4 Nights', price: '₹28,999', image: destinations[0].image, details: ['Stay in a boutique hotel', 'Daily breakfast', 'Ubud day trip', 'Airport transfers'] },
  { title: 'Alpine Dream', place: 'Switzerland', duration: '7 Days / 6 Nights', price: '₹64,999', image: destinations[1].image, details: ['Mountain-view stay', 'Scenic train experience', 'Daily breakfast', 'Guided village walk'] },
  { title: 'Blue & Beautiful', place: 'Santorini, Greece', duration: '6 Days / 5 Nights', price: '₹52,499', image: destinations[2].image, details: ['Sea-view accommodation', 'Island sunset cruise', 'Breakfast included', 'Local walking tour'] }
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const close = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" onClick={close}><span className="brand-mark">✳</span> roamie<span className="brand-dot">.</span></Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/destinations" onClick={close}>Destinations</NavLink>
          <NavLink to="/packages" onClick={close}>Packages</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/contact" onClick={close} className="nav-contact">Let's Talk <span>↗</span></NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return <footer className="footer">
    <div className="footer-inner">
      <div><Link className="brand footer-brand" to="/"><span className="brand-mark">✳</span> Roamie<span className="brand-dot">.</span></Link><p>Collect moments, not things.<br/>Your next story starts here.</p></div>
      <div className="footer-links"><Link to="/destinations">Destinations</Link><Link to="/packages">Packages</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link></div>
      <div className="footer-note">Made for curious travellers <span>✦</span><br/>© 2026 Roamie Travel</div>
    </div>
  </footer>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function DestinationCard({ item }) {
  return <article className="destination-card">
    <div className="destination-image"><img src={item.image} alt={item.name}/><span className="image-tag">{item.tag}</span></div>
    <div className="destination-info"><div><span className="country">{item.country}</span><h3>{item.name}</h3></div><span className="arrow-circle">↗</span></div>
    <div className="destination-meta"><span>◷ {item.days}</span><strong>From {item.price}</strong></div>
    <p className="destination-desc">{item.description}</p>
  </article>;
}

function Home() {
  const [destination, setDestination] = useState('Anywhere');
  const [month, setMonth] = useState('Anytime');
  const [travellers, setTravellers] = useState('2 travellers');
  const submitSearch = (e) => { e.preventDefault(); window.location.href = '/destinations'; };
  return <>
    <section className="hero">
      <img className="hero-bg" src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2200&q=90" alt="Beautiful lake surrounded by mountains"/>
      <div className="hero-shade"></div>
      <div className="hero-content">
        <span className="hero-kicker"><span></span> YOUR JOURNEY, YOUR WAY</span>
        <h1>Go where<br/>you <em>feel alive.</em></h1>
        <p>Find the places that stay with you long after<br className="desktop-break"/> the journey ends.</p>
        <Link to="/destinations" className="button button-light">Explore destinations <span>↗</span></Link>
      </div>
      <div className="hero-bottom"><span>01 — 06 / FIND YOUR ESCAPE</span><span>SCROLL TO EXPLORE ↓</span></div>
      <div className="hero-stamp"><span>✳</span><small>MAKE<br/>MEMORIES</small></div>
    </section>

    <section className="search-section">
      <form className="search-panel" onSubmit={submitSearch}>
        <label><span>✦ WHERE TO?</span><select value={destination} onChange={e => setDestination(e.target.value)}><option>Anywhere</option><option>Asia</option><option>Europe</option><option>India</option></select></label>
        <label><span>◷ WHEN?</span><select value={month} onChange={e => setMonth(e.target.value)}><option>Anytime</option><option>January – March</option><option>April – June</option><option>July – September</option><option>October – December</option></select></label>
        <label><span>♧ WHO'S GOING?</span><select value={travellers} onChange={e => setTravellers(e.target.value)}><option>1 traveller</option><option>2 travellers</option><option>3 travellers</option><option>4+ travellers</option></select></label>
        <button className="button button-dark" type="submit">Find a trip <span>↗</span></button>
      </form>
    </section>

    <section className="section container">
      <div className="section-top"><SectionHeading eyebrow="THE WORLD IS WAITING" title={<>Places worth<br/><em>getting lost in.</em></>} text="A little inspiration for your next big adventure. Pick a place that speaks to you."/><Link className="text-link" to="/destinations">View all destinations ↗</Link></div>
      <div className="destination-grid home-grid">{destinations.slice(0,3).map(item => <DestinationCard key={item.name} item={item}/>)}</div>
    </section>

    <section className="quote-band"><div className="quote-inner"><span className="quote-mark">“</span><blockquote>We travel not to escape life,<br/>but for life not to escape us.</blockquote><span className="quote-caption">A REMINDER TO KEEP EXPLORING</span></div><div className="quote-image"><img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85" alt="Mountain lake landscape"/></div></section>

    <section className="section container why-section">
      <SectionHeading eyebrow="THE ROAMIE WAY" title={<>More than a trip.<br/><em>A feeling.</em></>} text="Thoughtful travel planning, with room for the unexpected."/>
      <div className="features-grid"><div className="feature"><span>01</span><div className="feature-icon">✳</div><h3>Made for you</h3><p>Trips shaped around your pace, your interests and your kind of adventure.</p></div><div className="feature"><span>02</span><div className="feature-icon">⌁</div><h3>Local at heart</h3><p>Discover meaningful places and experiences beyond the usual checklist.</p></div><div className="feature"><span>03</span><div className="feature-icon">♡</div><h3>Travel with ease</h3><p>Clear packages and helpful support, from the first idea to the journey home.</p></div></div>
    </section>
    <Callout/>
  </>;
}

function Destinations() {
  const [filter, setFilter] = useState('All');
  const filtered = destinations.filter(d => filter === 'All' || (filter === 'Asia' && ['INDONESIA','JAPAN','KERALA, INDIA','UNITED ARAB EMIRATES'].includes(d.country)) || (filter === 'Europe' && ['SWITZERLAND','GREECE'].includes(d.country)));
  return <main className="inner-page container">
    <SectionHeading eyebrow="FIND YOUR SOMEWHERE" title={<>The world is<br/><em>your playground.</em></>} text="From slow island days to mountain air, your next favourite place is waiting."/>
    <div className="filter-row"><span>EXPLORE BY REGION</span><div>{['All','Asia','Europe'].map(f => <button key={f} className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)}>{f}</button>)}</div></div>
    <div className="destination-grid">{filtered.map(item => <DestinationCard key={item.name} item={item}/>)}</div>
    <Callout/>
  </main>;
}

function Packages() {
  return <main className="inner-page container">
    <SectionHeading eyebrow="A LITTLE LESS PLANNING" title={<>Good trips.<br/><em>All figured out.</em></>} text="Handpicked getaways with the essentials taken care of. Choose your kind of escape."/>
    <div className="package-grid">{packages.map((p, i) => <article className="package-card" key={p.title}><img src={p.image} alt={p.place}/><div className="package-content"><span className="eyebrow">0{i+1} / ROAMIE PICK</span><h3>{p.title}</h3><p className="package-place">{p.place} · {p.duration}</p><ul>{p.details.map(d => <li key={d}>✓ {d}</li>)}</ul><div className="package-bottom"><strong>{p.price}<small> / person</small></strong><Link to="/contact" className="button button-dark">Enquire ↗</Link></div></div></article>)}</div>
    <p className="disclaimer">* Prices are sample estimates for this academic project and may vary based on travel dates and availability.</p>
  </main>;
}

function About() {
  return <main className="inner-page container about-page">
    <SectionHeading eyebrow="A NOTE FROM US" title={<>We believe the best<br/><em>stories happen out there.</em></>} text="Roamie is built around one simple idea: travel should feel personal, meaningful and full of possibility."/>
    <div className="about-layout"><img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85" alt="Mountain range under a clear sky"/><div className="about-copy"><span className="eyebrow">OUR LITTLE PHILOSOPHY</span><h3>Take the scenic route.</h3><p>We created Roamie for the curious ones — the people who want to wander through a new city, taste something unfamiliar, meet people along the way and come home with stories.</p><p>Our sample travel collections bring together inspiring destinations, thoughtful itineraries and simple trip ideas to help you imagine your next escape.</p><Link className="text-link" to="/destinations">Find your next somewhere ↗</Link></div></div>
    <div className="stats-row"><div><strong>20+</strong><span>TRAVEL IDEAS</span></div><div><strong>12</strong><span>COUNTRIES TO DREAM ABOUT</span></div><div><strong>∞</strong><span>WAYS TO EXPLORE</span></div></div>
  </main>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', interest: 'A holiday getaway', message: '' });
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSent(true); };
  return <main className="inner-page container contact-page">
    <SectionHeading eyebrow="LET'S MAKE IT HAPPEN" title={<>Your next story<br/><em>starts with hello.</em></>} text="Tell us what kind of trip you're dreaming about. We'd love to hear from you."/>
    <div className="contact-layout"><div className="contact-aside"><span className="contact-symbol">✳</span><h3>Have a place<br/>in mind?</h3><p>Share your travel idea, ask a question or just say hello.</p><div className="contact-detail"><span>EMAIL</span><a href="mailto:hello@roamie.example">hello@roamie.example</a></div><div className="contact-detail"><span>FOLLOW THE JOURNEY</span><p>@roamie.travel</p></div></div>
      <form className="contact-form" onSubmit={submit}><h3>Send us a note</h3><div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan" required/></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div><label>What are you thinking?<select name="interest" value={form.interest} onChange={update}><option>A holiday getaway</option><option>A group trip</option><option>A solo adventure</option><option>Something else</option></select></label><label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little about your dream trip..." rows="4" required/></label><button className="button button-dark" type="submit">Send message ↗</button>{sent && <p className="success-message">Thanks, {form.name}! Your message has been noted in this demo.</p>}<p className="form-note">Demo form for the ReactJS practical project. No message is sent to a server.</p></form>
    </div>
  </main>;
}

function Callout() {
  return <section className="callout"><div><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>Somewhere new<br/><em>is calling.</em></h2></div><Link to="/contact" className="button button-light">Let's plan a trip <span>↗</span></Link></section>;
}

function NotFound() {
  return <main className="not-found container"><span className="eyebrow">OFF THE MAP</span><h1>Looks like you've<br/><em>wandered off.</em></h1><Link to="/" className="button button-dark">Back to home ↗</Link></main>;
}

export default function App() {
  return <><Header/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/destinations" element={<Destinations/>}/>
    <Route path="/packages" element={<Packages/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes><Footer/></>;
}
