"use client";
import { useState } from "react";
import Facilities from "@/components/Facilities";
import Trainers from "@/components/Trainers";
import Testimonials from "@/components/Testimonials";
import TransformationGallery from "@/components/TransformationGallery";
import ProgressStats from "@/components/ProgressStats";
import TrustBar from "@/components/TrustBar";
import FloatingCTA from "@/components/FloatingCTA";
import MarqueeBanner from "@/components/MarqueeBanner";
import Branches from "@/components/Branches";
import { ArrowRight, Menu, X, Dumbbell, Activity, HeartPulse, Flame, Check, Instagram, Facebook, Youtube, MapPin, Phone, Clock, ChevronDown } from "lucide-react";

const programs = [
  { icon: Dumbbell, title: "Strength Training", text: "Build real strength with progressive workouts, expert form guidance and a plan that evolves with you.", tag: "BUILD POWER" },
  { icon: Flame, title: "HIIT & Conditioning", text: "High-energy sessions designed to improve stamina, burn calories and push your limits.", tag: "PUSH LIMITS" },
  { icon: Activity, title: "Personal Training", text: "One-to-one coaching with a structured plan tailored to your goals, pace and experience.", tag: "YOUR PLAN" },
  { icon: HeartPulse, title: "Functional Fitness", text: "Move better in everyday life with mobility, balance, core strength and athletic movement.", tag: "MOVE BETTER" },
];
const plans = [
  { name: "Monthly", price: "₹1,499", term: "/ month", items: ["Gym floor access", "Locker facilities", "Fitness assessment"], featured: false },
  { name: "Quarterly", price: "₹3,999", term: "/ 3 months", items: ["Everything in Monthly", "Personalised workout plan", "Progress check-ins", "Group classes"], featured: true },
  { name: "Annual", price: "₹11,999", term: "/ year", items: ["Everything in Quarterly", "Priority trainer support", "Monthly body assessment", "Guest pass"], featured: false },
];
const faqs = [
  ["Do I need experience to join?", "Not at all. Our coaches help beginners learn the basics safely and build confidence at their own pace."],
  ["Can I book a trial session?", "Yes. Send an enquiry using the form and our team will contact you to arrange a suitable trial visit."],
  ["What should I bring for my first visit?", "Bring comfortable workout clothes, clean training shoes, a water bottle and a positive mindset."],
  ["Are personal training sessions available?", "Yes. Personal coaching is available based on trainer schedules and your fitness goals."],
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [faq, setFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", goal: "General fitness" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(`Hi Ragnor Fitness! I would like to enquire about membership. Name: ${form.name}; Phone: ${form.phone}; Goal: ${form.goal}`);
    window.open(`https://wa.me/?text=${msg}`, "_blank");
    setSent(true);
  };
  const nav = ["About", "Facilities", "Programs", "Trainers", "Gallery", "Membership", "Contact"];
  return <main>
    <div className="topline"><span>YOUR FITNESS. YOUR RULES.</span><span>OPEN DAILY · 5:00 AM – 11:00 PM</span></div>
    <header className="header"><a className="brand" href="#home"><span className="brand-mark">R</span><span>RAGNOR<small>FITNESS CLUB</small></span></a>
      <nav className={mobile ? "nav nav-open" : "nav"}>{nav.map(n=><a key={n} href={`#${n.toLowerCase()}`} onClick={()=>setMobile(false)}>{n}</a>)}<button className="nav-cta" onClick={()=>setOpen(true)}>JOIN NOW <ArrowRight size={15}/></button></nav>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
    </header>
    <section className="hero" id="home"><div className="hero-shade"/><div className="hero-content"><div className="eyebrow"><span/> DISCIPLINE. STRENGTH. RESULTS.</div><h1>TRAIN<br/><em>BEYOND</em><br/>LIMITS<span className="dot">.</span></h1><p>Stronger body. Sharper mind. A better version of you starts with one decision.</p><div className="hero-actions"><button className="primary" onClick={()=>setOpen(true)}>START YOUR JOURNEY <ArrowRight size={18}/></button><a className="text-link" href="#programs">EXPLORE PROGRAMS <span>↗</span></a></div><div className="hero-stats"><div><b>01</b><span>SHOW UP</span></div><div><b>02</b><span>PUT IN WORK</span></div><div><b>03</b><span>LEVEL UP</span></div></div></div><div className="hero-side">EST. FOR THE STRONG · RAGNOR FITNESS</div></section>
    <MarqueeBanner/><TrustBar/><ProgressStats/>
    <section className="section about" id="about"><div className="section-label">01 / WHO WE ARE</div><div className="about-grid"><div><h2>MORE THAN<br/>A <em>GYM.</em></h2><p className="lead">A place where effort turns into confidence and consistency becomes your superpower.</p></div><div className="about-copy"><p>At Ragnor Fitness, we believe fitness is built one focused session at a time. Whether you are taking your first step or chasing a new personal best, our space and coaching are here to help you move forward.</p><p>Train with purpose, learn proper technique and become part of a community that celebrates progress—not perfection.</p><a className="under-link" href="#contact">MEET YOUR NEW START <ArrowRight size={16}/></a></div></div><div className="about-photo"><div className="photo-caption"><b>NO SHORTCUTS.</b><span>JUST WORK. EVERY DAY.</span></div></div></section>
    <Facilities/><section className="section programs" id="programs"><div className="section-head"><div><div className="section-label">02 / WHAT WE DO</div><h2>FIND YOUR<br/><em>STRONG.</em></h2></div><p>Different goals. Different paths.<br/>One place to get moving.</p></div><div className="program-grid">{programs.map((p,i)=><article className="program-card" key={p.title}><div className="program-top"><span>0{i+1}</span><p>{p.tag}</p></div><p.icon size={35} strokeWidth={1.4}/><h3>{p.title}</h3><p className="program-text">{p.text}</p><a href="#contact" aria-label={`Enquire about ${p.title}`}>↗</a></article>)}</div></section>
    <Trainers/><section className="coaches" id="coaches"><div className="coach-image"/><div className="coach-copy"><div className="section-label">03 / COACHING THAT COUNTS</div><h2>GUIDANCE<br/>THAT <em>BUILDS.</em></h2><p>Good coaching is more than counting reps. Get clear direction, practical feedback and encouragement to keep progressing.</p><ul><li><Check/> Goal-based workout planning</li><li><Check/> Technique and form guidance</li><li><Check/> Consistent progress reviews</li></ul><button className="primary" onClick={()=>setOpen(true)}>TALK TO A COACH <ArrowRight size={18}/></button></div></section>
    <TransformationGallery/><Testimonials/><section className="section membership" id="membership"><div className="section-label">04 / MEMBERSHIP</div><div className="section-head"><h2>MAKE THE<br/><em>COMMITMENT.</em></h2><p>Choose a plan that matches your pace.<br/>Ask our team about current offers.</p></div><div className="plans">{plans.map(p=><article className={p.featured?"plan featured":"plan"} key={p.name}>{p.featured&&<div className="popular">MOST POPULAR</div>}<h3>{p.name}</h3><div className="price">{p.price}<small>{p.term}</small></div><div className="plan-line"/><ul>{p.items.map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul><button className={p.featured?"primary":"outline"} onClick={()=>setOpen(true)}>ENQUIRE NOW <ArrowRight size={16}/></button></article>)}</div><p className="disclaimer">* Prices shown are sample guide prices. Confirm current fees and inclusions directly with the gym before purchase.</p></section>
    <section className="quote"><span>“</span><h2>THE ONLY BAD<br/>WORKOUT IS THE<br/><em>ONE THAT DIDN’T HAPPEN.</em></h2><p>SHOW UP FOR YOURSELF.</p></section>
    <Branches/><section className="section faq-section"><div className="section-label">05 / GOOD TO KNOW</div><div className="faq-layout"><h2>GOT<br/><em>QUESTIONS?</em></h2><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setFaq(faq===i?null:i)}>{q}<ChevronDown className={faq===i?"rotated":""}/></button>{faq===i&&<p>{a}</p>}</div>)}</div></div></section>
    <section className="contact" id="contact"><div className="contact-left"><div className="section-label">06 / TAKE THE FIRST STEP</div><h2>LET’S GET<br/><em>TO WORK.</em></h2><p>Have a question or ready to begin? Reach out and our team will help you take the next step.</p><div className="contact-detail"><MapPin/> <span>Visit us<br/><small>Add your gym address here</small></span></div><div className="contact-detail"><Phone/> <span>Call us<br/><small>Add your phone number here</small></span></div><div className="contact-detail"><Clock/> <span>Opening hours<br/><small>Daily · 5:00 AM – 11:00 PM</small></span></div></div><form className="contact-form" onSubmit={submit}><h3>BOOK A CALL BACK</h3><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Phone number<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91"/></label><label>Your fitness goal<select value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})}><option>General fitness</option><option>Weight loss</option><option>Build muscle</option><option>Strength & conditioning</option><option>Personal training</option></select></label><button className="primary full" type="submit">SEND ENQUIRY ON WHATSAPP <ArrowRight size={17}/></button>{sent&&<p className="success">WhatsApp enquiry opened. Please send the message to complete your enquiry.</p>}<small>By submitting, you agree to be contacted about your enquiry.</small></form></section>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">R</span><span>RAGNOR<small>FITNESS CLUB</small></span></a><p>BUILT BY DISCIPLINE. DEFINED BY YOU.</p><div className="socials"><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="Facebook"><Facebook/></a><a href="#" aria-label="YouTube"><Youtube/></a></div><small>© {new Date().getFullYear()} Ragnor Fitness. All rights reserved.</small></footer>
    <FloatingCTA/>
    {open&&<div className="modal-backdrop" onClick={()=>setOpen(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setOpen(false)} aria-label="Close"><X/></button><div className="section-label">YOUR NEXT CHAPTER STARTS HERE</div><h2>READY TO<br/><em>BEGIN?</em></h2><p>Send us an enquiry and our team will help you choose the right way to start.</p><button className="primary full" onClick={()=>{setOpen(false);document.getElementById("contact")?.scrollIntoView({behavior:"smooth"});}}>GO TO ENQUIRY FORM <ArrowRight size={17}/></button></div></div>}
  </main>;
}