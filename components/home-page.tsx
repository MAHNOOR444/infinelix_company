import Image from 'next/image'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Database,
  Gem,
  Layers3,
  Mail,
  MessageCircle,
  Monitor,
  Rocket,
  Smartphone,
  UsersRound,
} from 'lucide-react'

const phone = '923295287902'
const message = encodeURIComponent('Hi Infinelix! I would like to discuss a project.')
const whatsapp = `https://wa.me/${phone}?text=${message}`

const services = [
  { icon: Smartphone, title: 'Mobile App Development', text: 'High-quality, user-friendly apps for iOS and Android.' },
  { icon: Monitor, title: 'Web Development', text: 'Modern, responsive and high-performance websites.' },
  { icon: Gem, title: 'UI/UX Design', text: 'Intuitive and engaging experiences that users love.' },
  { icon: Database, title: 'Backend Development', text: 'Secure, scalable and robust backend solutions.' },
  { icon: Braces, title: 'API Integration', text: 'Seamless integration with third-party services and systems.' },
  { icon: Layers3, title: 'Custom Software', text: 'Tailored digital solutions to meet your unique business needs.' },
]

const projects = [
  { mark: 'L', title: 'Lé Inspa', category: 'Wellness · Booking', text: 'A premium wellness and beauty platform for booking spa and self-care services.', tone: 'rose', screen: 'Book a little time for you', detail: 'Spa · Skin · Massage' },
  { mark: 'M', title: 'Mokafati', category: 'Rewards · Loyalty', text: 'A loyalty and rewards application that helps businesses engage and retain customers.', tone: 'violet', screen: 'A little more rewarding', detail: 'Your points, your perks' },
  { mark: 'O', title: 'Online', category: 'Messaging · Saudi Arabia', text: 'A real-time chat and calling app built like WhatsApp for seamless messaging in Saudi Arabia.', tone: 'emerald', screen: 'Chat & call without limits', detail: 'Chats · Voice · Media' },
  { mark: 'N', title: 'Nova Slots', category: 'Gaming · Arcade', text: 'An engaging mobile gaming app packed with interactive slot games, challenges, and daily rewards.', tone: 'amber', screen: 'Play, spin & win rewards', detail: 'Games · Bonus · Spin' },
  { mark: 'S', title: 'Soundwave', category: 'Music · Streaming', text: 'A modern audio streaming app like Spotify for discovering tracks, playlists, and podcasts.', tone: 'cyan', screen: 'Your music, non-stop', detail: 'Mixes · Radio · Audio' },
  { mark: 'T', title: 'Tradingbot', category: 'AI · Trading Bot', text: 'A trained automated trading bot that analyzes market trends and executes smart trades 24/7.', tone: 'indigo', screen: 'Smart automated trading', detail: 'Signals · AI · Markets' },
]

function Brand() {
  return <a href="/" className="brand" aria-label="Infinelix home"><span className="brand-mark" aria-hidden="true">∞</span><span>Infinelix</span></a>
}

export function Header({ activePage = 'home' }: { activePage?: 'home' | 'contact' }) {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a className={activePage === 'home' ? 'nav-active' : undefined} href="/#top">Home</a><a href="/#services">Services</a><a href="/#work">Work</a><a href="/#about">About</a><a className={activePage === 'contact' ? 'nav-active' : undefined} href="/contact">Contact</a>
        </nav>
        <a className="phone-link" href={whatsapp} target="_blank" rel="noreferrer"><span className="wa-icon" aria-hidden="true"><MessageCircle size={18} /></span><span>+92 329 5287902</span></a>
        <a className="button button-primary nav-cta" href="/contact">Start a project <ArrowUpRight size={16} /></a>
        <a className="mobile-menu" href="/contact" aria-label="Start a project"><MessageCircle size={22} /></a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow-pill"><span className="pulse-dot" />Software Development Company</div>
        <h1>Infinite ideas.<br />Exceptional digital<br /><span>solutions.</span></h1>
        <p className="hero-description">We design, develop and launch high-quality mobile apps, web platforms and custom software that create real business value.</p>
        <div className="hero-actions"><a className="button button-primary" href="/contact">Start a project <ArrowUpRight size={17} /></a><a className="button button-outline" href="#work">Explore our work <ArrowDownRight size={17} /></a></div>
        <div className="trust-row" id="about"><div><span className="trust-icon"><Rocket size={17} /></span>Product-focused</div><div><span className="trust-icon"><Layers3 size={17} /></span>Scalable &amp; reliable</div><div><span className="trust-icon"><UsersRound size={17} /></span>Client-first</div></div>
      </div>
      <div className="hero-art"><div className="hero-orb" /><Image src="/infinelix-hero.png" alt="Laptop and smartphone displaying a purple digital product interface" width={960} height={720} priority className="hero-image" /><div className="floating-note"><span className="note-check"><Check size={15} /></span><span><strong>Ideas, meet impact</strong><small>Digital products built to grow</small></span></div><div className="art-caption"><span className="caption-line" />Thoughtfully built for what&apos;s next</div></div>
    </section>
  )
}

function SectionHeading({ label, title, text, centered = false }: { label: string; title: string; text: string; centered?: boolean }) {
  return <div className={`section-heading${centered ? ' centered' : ''}`}><span className="section-label">{label}</span><h2>{title}</h2><p>{text}</p></div>
}

function Services() {
  return <section className="services-section wrap" id="services"><SectionHeading label="What we do" title="Built around your next big idea." text="End-to-end digital solutions to bring your vision to life." centered /><div className="service-grid">{services.map(({ icon: Icon, title, text }, i) => <a href={`/contact?type=${encodeURIComponent(title)}`} className="service-card" key={title}><span className="service-icon"><Icon size={22} strokeWidth={1.8} /></span><div className="service-content"><h3>{title}</h3><p>{text}</p></div><span className="card-arrow"><ArrowUpRight size={19} /></span><span className="service-number">0{i + 1}</span></a>)}</div></section>
}

function ProjectCard({ project }: { project: typeof projects[number] }) {
  return <article className={`project-card ${project.tone}`}><div className="project-info"><div className="project-brand"><span className="project-mark">{project.mark}</span><h3>{project.title}</h3></div><p>{project.text}</p><span className="project-tag">{project.category}</span><a className="project-link" href="/contact" aria-label={`Ask us about ${project.title}`}><ArrowRight size={19} /></a></div><div className="device-stage" aria-hidden="true"><div className="phone-mockup"><div className="phone-notch" /><div className="phone-logo">{project.mark}</div><div className="phone-copy">{project.screen}</div><div className="phone-wave wave-one" /><div className="phone-wave wave-two" /></div><div className="mini-phone"><div className="mini-top" /><div className="mini-welcome">{project.detail}</div><div className="mini-card"><span /><span /><span /></div><div className="mini-button" /></div></div></article>
}

function Work() {
  return <section className="work-section wrap" id="work"><div className="work-top"><SectionHeading label="Selected work" title="A few things we&apos;ve made." text="A look at the products we&apos;ve built." /><a className="button button-outline view-all" href="/contact">Let&apos;s build yours <ArrowUpRight size={16} /></a></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.title} project={project} />)}</div></section>
}

function Contact() {
  return <section className="contact-section wrap" id="contact"><div className="contact-glow glow-a" /><div className="contact-glow glow-b" /><div className="contact-inner"><span className="contact-kicker">Your next chapter starts here</span><h2>Have a project in mind?<br /><span>Let&apos;s build it together.</span></h2><p>From idea to launch, Infinelix is your trusted technology partner.</p><div className="contact-actions"><a className="contact-chip" href="mailto:afnanwaxir5@gmail.com"><Mail size={19} />afnanwaxir5@gmail.com</a><span className="contact-divider" /><a className="contact-chip" href={whatsapp} target="_blank" rel="noreferrer"><span className="wa-icon" aria-hidden="true"><MessageCircle size={18} /></span>+92 329 5287902</a><a className="contact-white" href="/contact">Get in touch <ArrowUpRight size={17} /></a></div></div><div className="contact-decoration" aria-hidden="true">∞</div></section>
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Mobile apps, web platforms &amp; custom software.</p>
          </div>

          <div className="footer-contact-inline">
            <a className="footer-contact-item" href="mailto:afnanwaxir5@gmail.com">
              <Mail size={14} />
              <span>afnanwaxir5@gmail.com</span>
            </a>
            <a className="footer-contact-item" href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={14} />
              <span>+92 329 5287902</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Infinelix. All rights reserved.</span>
          <a className="footer-top-link" href="/#top">
            Back to top <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function HomePage() {
  return <><Header /><main><Hero /><Services /><Work /><Contact /></main><Footer /></>
}
