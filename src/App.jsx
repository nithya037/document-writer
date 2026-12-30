import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X, Phone, Mail, MapPin, MessageCircle, ShieldCheck, } from "lucide-react";
import Tools from "./Tools";
import { phones, email, whatsapp, license, address, services, digital, reasons } from "./data";

gsap.registerPlugin(ScrollTrigger);
const links = [["home", "Home"], ["about", "About"], ["services", "Services"], ["digital", "Digital Services"], /* ["tools", "Calculator"], */ ["documents", "Enquiry"], ["contact", "Contact"]];
const wa = (text) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
const tel = (p) => "tel:" + (p.startsWith("0") ? p : p).replace(/[^\d+]/g, "");

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 bg-ink/95 backdrop-blur text-cream border-b border-gold/40">
      <nav className="wrap flex items-center justify-between p-4">
        <a href="#home" className="font-display text-2xl font-bold italic foil">M. Subburamu</a>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? "flex" : "hidden"} lg:flex absolute lg:static top-full inset-x-0 bg-ink lg:bg-transparent flex-col lg:flex-row gap-5 p-5 lg:p-0 items-center`}>
          {links.map(([id, label]) => <li key={id}><a href={"#" + id} onClick={() => setOpen(false)}>{label}</a></li>)}
          <li><a href="#contact" onClick={() => setOpen(false)} className="btn gold !py-2">Contact Now</a></li>
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <>
      <section id="home" className="hero text-cream">
        <div className="wrap grid md:grid-cols-[3fr_2fr] gap-10 items-center">
          <div className="intro">
            <p className="font-display text-xl md:text-2xl text-gold tracking-wide">அரசு உரிமம் பெற்ற மாநில ஆவண எழுத்தர்</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold my-5 leading-tight foil">M. SUBBURAMU</h1>
            <p className="font-display italic text-2xl md:text-3xl max-w-xl">Your Trusted Partner for Property Documentation, Registration & Legal Documentation Assistance.</p>
            <p className="mt-3">சொத்து ஆவணங்கள், பத்திரப் பதிவு மற்றும் பல்வேறு அரசு ஆவணப் பணிகளுக்கு நம்பகமான சேவை.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href={tel(phones[0])} className="btn gold pulse"><Phone size={18} />Call Now</a>
              <a href="#services" className="btn border border-gold">Explore Our Services</a>
              <a href={wa("வணக்கம், ஆவணப் பணி குறித்து விசாரிக்க விரும்புகிறேன்.")} target="_blank" rel="noreferrer" className="btn border border-gold"><MessageCircle size={18} />Contact via WhatsApp</a>
            </div>
          </div>
          <img src="/portrait.jpg" alt="M. Subburamu, document writer, at his desk" className="w-full max-w-sm mx-auto rounded-t-full border-4 border-white frame float" />
        </div>
      </section>
      <div className="h-1 bg-gold" />
    </>
  );
}

function Enquiry() {
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (!/^(\+?91)?[6-9]\d{9}$/.test(f.mobile.replace(/[\s-]/g, ""))) return setError("Enter a 10-digit mobile number.");
    if (/\d{4}[\s-]?\d{4}[\s-]?\d{4}/.test(f.details + " " + f.message)) return setError("Remove any Aadhaar number from the details or message.");
    setError("");
    window.open(wa(`Name: ${f.name}\nMobile: ${f.mobile}\nService: ${f.service}\nDetails: ${f.details}\nContact by: ${f.method}\nMessage: ${f.message}`), "_blank", "noopener");
  };
  return (
    <section id="documents" className="bg-white">
      <div className="max-w-2xl mx-auto">
        <h2>Document Enquiry</h2>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
          <label>Full name<input name="name" required className="field" /></label>
          <label>Mobile number<input name="mobile" type="tel" required className="field" /></label>
          <label>Service required<select name="service" required className="field" defaultValue=""><option value="" disabled>Choose a service</option>{services.map((s) => <option key={s[2]}>{s[2]}</option>)}</select></label>
          <label>Preferred contact<select name="method" className="field"><option>Phone call</option><option>WhatsApp</option></select></label>
          <label className="sm:col-span-2">Property / document details<input name="details" className="field" /></label>
          <label className="sm:col-span-2">Message<textarea name="message" rows="4" className="field" /></label>
          <p className="sm:col-span-2 text-sm">Do not enter Aadhaar numbers or passwords. Your enquiry opens in WhatsApp for you to send.</p>
          {error && <p role="alert" className="sm:col-span-2 text-maroon font-semibold">{error}</p>}
          <button className="btn gold sm:col-span-2">Send enquiry on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const root = useRef(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("h2").forEach((h) => gsap.from(h, { opacity: 0, y: 20, scrollTrigger: { trigger: h, start: "top 90%" } }));
      gsap.from(".intro > *", { opacity: 0, y: 30, stagger: 0.12, duration: 0.7 });
      gsap.utils.toArray("#services article").forEach((el, n) => gsap.from(el, { opacity: 0, x: n % 2 ? 40 : -40, duration: 0.6, clearProps: "all", scrollTrigger: { trigger: el, start: "top 92%" } }));
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <div ref={root}>
      <div className="bg-gold text-ink font-semibold text-sm flex flex-wrap justify-center sm:justify-between gap-x-6 px-5 py-2"><a href={"mailto:" + email}>{email}</a><a href={tel(phones[0])}>Call us: {phones[0]}</a></div>
      <Nav />
      <main>
        <Hero />
        <section id="about">
          <div className="max-w-3xl mx-auto card bg-white p-8 md:p-12 text-center">
            <h2>About M. Subburamu</h2>
            <p className="font-display text-xl">M. SUBBURAMU</p>
            <p>Government Licensed Document Writer, Govt 'A' License<br />License No: {license}</p>
            <p className="mt-4">Based in Virudhunagar, M. Subburamu helps individuals and families prepare property and legal documents, understand what each registration needs, and complete the process with care, in Tamil or English.</p>
          </div>
        </section>
        <section id="services">
          <div className="wrap">
            <h2>எங்கள் சேவைகள் | Our Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map(([Icon, ta, en, text]) => (
                <article key={en} className="card bg-white p-7 flex flex-col items-start gap-2">
                  <Icon className="icon" />
                  <h3 className="font-display text-2xl font-bold text-maroon mt-2">{ta}</h3>
                  <p className="font-semibold">{en}</p>
                  <p className="grow">{text}</p>
                  <a className="underline font-semibold text-maroon" href={wa(`I would like to enquire about ${en}.`)} target="_blank" rel="noreferrer">Enquire about this</a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="digital" className="bg-ink text-cream">
          <div className="wrap">
            <h2 className="foil">2027 Digital Registration & Online Services</h2>
            <ul className="grid sm:grid-cols-2 gap-x-10">
              {digital.map(([Icon, name]) => <li key={name} className="flex gap-3 py-4 border-b border-gold/30"><Icon className="text-gold shrink-0" />{name}</li>)}
            </ul>
            <p className="text-sm mt-6">Facilities depend on current government rules and document eligibility. Not all of them are new in 2027. This is a private document writer's office, not a government website.</p>
          </div>
        </section>
        <section id="why">
          <div className="wrap">
            <h2>Why Choose Us</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {reasons.map((r) => <li key={r} className="flex gap-3 card bg-white p-6 font-semibold"><ShieldCheck className="text-maroon shrink-0" />{r}</li>)}
            </ul>
          </div>
        </section>
        {/* <Tools /> */}
        <Enquiry />
        <section id="contact">
          <div className="wrap grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="!text-left">Contact</h2>
              <p><b>M. SUBBURAMU</b><br />Document Writer, Govt 'A' License</p>
              <p className="flex gap-3"><MapPin className="shrink-0" />{address}</p>
              <a className="flex gap-3" href={"mailto:" + email}><Mail />{email}</a>
              {phones.map((p) => <a key={p} className="flex gap-3" href={tel(p)}><Phone />{p}</a>)}
              <a className="btn gold" href={wa("Hello, I have a document enquiry.")} target="_blank" rel="noreferrer"><MessageCircle />WhatsApp us</a>
            </div>
            <iframe title="Office location map" loading="lazy" className="w-full h-96 border-4 border-gold" src="https://maps.google.com/maps?output=embed&q=9.5914688,77.954724&z=17" />
          </div>
        </section>
      </main>
      <div className="h-1 bg-gold" />
      <footer className="bg-ink text-cream px-5 py-14">
        <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <p><b className="text-gold text-lg">M. Subburamu</b><br />Government Licensed Document Writer<br />Govt 'A' License {license}</p>
          <ul>{links.map(([id, l]) => <li key={id}><a href={"#" + id}>{l}</a></li>)}</ul>
          <p><b className="text-gold">Services</b><br />Registration, EC, patta and chitta, partition, rental agreements<br /><br /><b className="text-gold">Digital</b><br />EC search, token booking, fee payment, status tracking</p>
          <p>{phones.map((p) => <a key={p} className="block" href={tel(p)}>{p}</a>)}<a href={"mailto:" + email}>{email}</a></p>
        </div>
        <p className="text-center text-sm mt-8">Copyright © 2027 M. Subburamu.</p>
      </footer>
      <a href={tel(phones[0])} className="btn gold pulse fixed bottom-4 right-4 z-30"><Phone size={18} />Call Now</a>
    </div>
  );
}
