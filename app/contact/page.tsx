import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowLeft, ArrowUpRight, Clock3, Code2, Mail, MessageCircle } from 'lucide-react'
import { Footer, Header } from '@/components/home-page'

export const metadata: Metadata = {
  title: 'Start a Project | Infinelix',
  description: 'Reach out to Infinelix to discuss your mobile app, web platform, or custom software project.',
}

export default function ContactPage() {
  return (
    <>
      <Header activePage="contact" />
      <main className="contact-page">
        <div className="contact-page-heading wrap">
          <span className="section-label">Start a project</span>
          <h1>Let&apos;s make your next idea <span>real.</span></h1>
          <p>Tell us what you have in mind. Reach out directly via email or WhatsApp and our team will help shape the right solution.</p>
        </div>

        <div className="contact-page-grid wrap">
          <aside className="contact-aside">
            <div className="aside-orb aside-orb-one" />
            <div className="aside-orb aside-orb-two" />
            <div className="aside-content">
              <span className="aside-overline">A simple first step</span>
              <h2>Good things start with a conversation.</h2>
              <p>Share the rough idea—even if it&apos;s still taking shape. We&apos;ll help you figure out the right next step.</p>

              <div className="contact-steps">
                <div className="contact-step"><span>01</span><p>Reach out via email or WhatsApp</p></div>
                <div className="contact-step"><span>02</span><p>We review your scope &amp; goals</p></div>
                <div className="contact-step"><span>03</span><p>Get a clear roadmap to launch</p></div>
              </div>

              <div className="aside-divider" />
              <a className="aside-contact-link" href="mailto:afnanwaxir5@gmail.com">
                <span className="aside-contact-icon"><Mail size={18} /></span>
                <span><small>Email us</small><strong>afnanwaxir5@gmail.com</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <a className="aside-contact-link" href="https://wa.me/923295287902" target="_blank" rel="noreferrer">
                <span className="aside-contact-icon"><MessageCircle size={18} /></span>
                <span><small>Direct phone / WhatsApp</small><strong>+92 329 5287902</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <div className="reply-note"><Clock3 size={15} /><span>We typically reply within 24 hours.</span></div>
            </div>
          </aside>

          <section className="contact-showcase" aria-label="Web and software engineering preview">
            <div className="contact-showcase-media">
              <Image
                src="/contact-coding.jpg"
                alt="Laptop surrounded by React TypeScript code editor, modern SaaS web UI, and API architecture diagram"
                width={1200}
                height={900}
                priority
                className="contact-showcase-image"
              />
            </div>

            <div className="contact-showcase-footer">
              <div className="contact-showcase-meta">
                <span className="contact-showcase-icon"><Code2 size={18} /></span>
                <div>
                  <strong>Web, Mobile &amp; API Engineering</strong>
                  <p>Clean code, thoughtful UI/UX, and scalable architecture built around your goals.</p>
                </div>
              </div>
              <a className="form-back-link showcase-back-link" href="/">
                <ArrowLeft size={14} /> Back to home
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
