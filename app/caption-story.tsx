"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const scenes = [
  { title: "The meeting moves on", note: "You’re listening, and the line you need has already gone by.", labels: ["Let’s pick this up on Thursday.", "Can you share the revised draft before then?"] },
  { title: "Pick where it goes", note: "Choose the text field where you want your captions to appear.", labels: ["Let’s pick this up on Thursday.", "Can you share the revised draft before then?"] },
  { title: "Your words, your call", note: "The text appears in your chosen field. Nothing is sent for you.", labels: ["Let’s pick this up on Thursday.", "Can you share the revised draft before then?"] },
] as const;

export function CaptionStory() {
  const [step, setStep] = useState(0);
  const scene = scenes[step];
  return (
    <div className="story" aria-label="ROLU concept demo">
      <div className="story-top"><span><i /> INTERACTIVE PRODUCT STUDY</span><span>ILLUSTRATIVE UI</span></div>
      <div className="story-stage" data-step={step} key={step}>
        <div className="story-window captions">
          <div className="window-bar"><span><i /> LIVE CAPTIONS</span><span>LIVE</span></div>
          <div className="caption-line first-line">{scene.labels[0]}</div>
          <div className="caption-line second-line">{scene.labels[1]}</div>
        </div>
        <div className="story-connector" aria-hidden="true"><ArrowRight size={22} /></div>
        <div className="story-window destination">
          <div className="window-bar"><span><i /> CHOSEN TEXT FIELD</span><span>{step === 0 ? "—" : "SELECTED"}</span></div>
          <div className="input-demo">{step === 2 ? scene.labels[1] : step === 1 ? "Waiting for caption…" : "No field selected"}{step !== 0 && <i />}</div>
          <span className="mock-send">Send <ArrowUpRight size={12} aria-hidden="true" /></span>
        </div>
      </div>
      <div className="story-controls" role="group" aria-label="Choose a scene">
        {scenes.map((item, index) => <button key={item.title} type="button" aria-pressed={step === index} onClick={() => setStep(index)}><span>0{index + 1}</span>{item.title}</button>)}
      </div>
      <p className="story-note" aria-live="polite">{scene.note}</p>
    </div>
  );
}
