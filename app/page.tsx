import { CaptionStory } from "./caption-story";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const process = [
  ["01", "Notice the friction", "Start with the bit of someone’s day that keeps getting in the way. Watch how they work around it before deciding what to build."],
  ["02", "Find out who needs it", "Put the idea in front of people who run into the problem. Find out what they already use and what would make them switch."],
  ["03", "Build and put it to work", "Ship the smallest version that genuinely helps. Keep improving it based on how people use it."],
] as const;

export default function Home() {
  return (
    <>
      <header className="site-header shell" id="top">
        <a className="wordmark" href="#top" aria-label="Ro & Co home">RO<span>&amp;</span>CO<span className="mark-period">.</span></a>
        <nav aria-label="Main navigation">
          <a href="#products">Products</a><a href="#studio">Studio</a>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> Independent digital product studio</p>
            <h1 id="hero-title">Software for the<br className="hero-break" /> way you <em>work.</em></h1>
            <p className="hero-intro">We build and sell our own apps and business tools. Each one starts with a problem we’ve seen people work around.</p>
            <a className="primary" href="#products">Meet our first product <ArrowDownRight size={18} aria-hidden="true" /></a>
          </div>
          <div className="lens" aria-hidden="true">
            <div className="lens-grid" />
            <span className="lens-top">FIG. 01 <b /> THE LIVE SIGNAL</span>
            <div className="lens-ring outer" /><div className="lens-ring inner" /><div className="lens-ring core" />
            <svg className="signal" viewBox="0 0 456 130" fill="none" focusable="false"><path className="signal-halo" d="M0 66h76l12-15 15 30 14-15h39l16-21 18 48 19-78 18 105 18-84 18 56 14-26h53l14-13 13 26 12-13h87"/><path className="signal-line" d="M0 66h76l12-15 15 30 14-15h39l16-21 18 48 19-78 18 105 18-84 18 56 14-26h53l14-13 13 26 12-13h87"/></svg>
            <span className="lens-caption">01 / ROLU</span><span className="lens-status"><i /> CAPTIONS IN MOTION</span>
          </div>
          <div className="hero-index"><span>BUILT BY RO &amp; CO</span><span>APPS FOR PEOPLE <i> / </i> TOOLS FOR BUSINESSES</span></div>
        </section>
        <section id="products" className="feature">
          <div className="shell">
            <div className="chapter"><span>01 / FIRST PRODUCT</span><span>PRODUCT STORY</span></div>
            <div className="feature-head">
              <div><span className="badge"><span className="dot" /> Launching soon · Windows &amp; Mac</span><h2>ROLU<span>.</span></h2></div>
              <div className="feature-copy"><p>Follow the meeting.<br />Skip the copying.</p><p>ROLU runs on Windows and Mac and stores information locally. Its companion extension puts live meeting captions into the text field you choose in Chrome or Edge. You decide what to send.</p></div>
            </div>
            <CaptionStory />
          </div>
        </section>
        <section id="studio" className="studio shell">
          <div className="chapter"><span>02 / THE STUDIO</span><span>HOW WE BUILD</span></div>
          <div className="studio-lead">
            <h2>Start with the person.<br /><em>Then build the tool.</em></h2>
            <p>Some ideas become apps for everyday life. Others become tools for running a business. We build and sell the ones that solve a problem people actually have.</p>
          </div>
          <ol className="process">{process.map(([n, title, detail]) => <li key={n}><span>{n} /</span><h3>{title}</h3><p>{detail}</p></li>)}</ol>
        </section>
      </main>
      <footer className="footer shell">
        <a className="wordmark" href="#top" aria-label="Ro & Co home">RO<span>&amp;</span>CO<span className="mark-period">.</span></a>
        <p>Independent digital product studio.</p>
        <a className="footer-contact" href={siteConfig.contactUrl}>Say hello <ArrowUpRight size={15} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
