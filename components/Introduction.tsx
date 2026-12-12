import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/Container";
import { capabilities } from "@/lib/studio-content";
import { siteConfig } from "@/lib/site-config";

export function Introduction() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="section-shell studio-section">
      <Container>
        <div className="section-grid">
          <div className="section-aside"><p className="eyebrow">01 / THE STUDIO</p><ArrowDownRight size={42} strokeWidth={1} aria-hidden="true" /></div>
          <div>
            <h2 id="about-heading" className="section-title">A small studio for<br />useful software.</h2>
            <div className="studio-copy">
              <p>{siteConfig.name} brings product design and software engineering together. We build our own products and work with founders and teams who want to get a better tool into people’s hands.</p>
              <p>We start with who needs the product, what gets in their way today, and what a good first version needs to do. Then we build it and put it in front of people.</p>
            </div>
          </div>
        </div>
        <div className="capability-grid">
          {capabilities.map((item, index) => <div key={item.title} className="capability"><span className="capability-number" aria-hidden="true">0{index + 1}</span><h3 className="eyebrow">{item.title}</h3><p>{item.description}</p></div>)}
        </div>
      </Container>
    </section>
  );
}
