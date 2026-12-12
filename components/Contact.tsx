import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { contactHref } from "@/lib/site-config";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="section-shell contact-section">
      <Container>
        <div className="contact-topline"><p className="eyebrow">06 / START A CONVERSATION</p><ArrowUpRight size={64} strokeWidth={.8} aria-hidden="true" /></div>
        <h2 id="contact-heading" className="contact-title">What are you<br /><span>trying to build?</span></h2>
        <div className="contact-bottom"><p>Tell us who it’s for, what you want to make easier and what you’ve tried so far.</p><div className="contact-actions"><a className="button-primary button-light" href={contactHref}>Email us <ArrowUpRight size={18} aria-hidden="true" /></a><p className="contact-hint">A few lines are enough to start.</p></div></div>
      </Container>
    </section>
  );
}
