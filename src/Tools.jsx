import { useState } from "react";

// Rates checked December 2026. Family = settlement, partition or release within the family.
const deeds = {
  "Sale deed": { duty: 0.07, fee: 0.02 },
  "Family settlement deed": { duty: 0.01, fee: 0.01, maxDuty: 40000, maxFee: 10000 },
  "Family partition (one share)": { duty: 0.01, fee: 0.01, maxDuty: 40000, maxFee: 10000 },
  "Family release deed": { duty: 0.01, fee: 0.01, maxDuty: 40000, maxFee: 10000 },
};
const checklist = {
  "Sale deed": ["Parent document (previous deed)", "Latest encumbrance certificate", "Patta / chitta", "ID and PAN of both parties", "Passport photos", "Two witnesses with ID"],
  "Settlement or partition": ["Parent document", "Encumbrance certificate", "Patta / chitta", "Proof of family relationship", "ID of all parties", "Two witnesses with ID"],
  "Rental agreement": ["ID of owner and tenant", "Property address proof", "Rent and deposit amounts", "Two witnesses"],
  "Marriage registration": ["Age proof of both", "Address proof", "Wedding invitation", "Wedding photo", "Witnesses with ID"],
};
const portals = [["TNREGINET: EC, guideline value, token", "https://tnreginet.gov.in"], ["TN e-Services: patta, chitta, FMB", "https://eservices.tn.gov.in"]];
const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function Tools() {
  const [deed, setDeed] = useState("Sale deed");
  const [value, setValue] = useState("");
  const [list, setList] = useState("Sale deed");
  const r = deeds[deed];
  const v = Math.max(Number(value) || 0, 0);
  const duty = Math.min(v * r.duty, r.maxDuty ?? Infinity);
  const fee = Math.min(v * r.fee, r.maxFee ?? Infinity);
  return (
    <section id="tools">
      <div className="wrap">
        <h2>Plan Your Registration</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card bg-white p-7 space-y-4">
            <h3 className="font-display text-2xl font-bold">Stamp duty calculator</h3>
            <label className="block">Document type<select className="field" value={deed} onChange={(e) => setDeed(e.target.value)}>{Object.keys(deeds).map((d) => <option key={d}>{d}</option>)}</select></label>
            <label className="block">Value in ₹ (guideline or agreed, whichever is higher)<input className="field" type="number" min="0" inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)} /></label>
            <div className="bg-ink text-white rounded p-4" aria-live="polite">
              <p>Stamp duty: {rupees(duty)}</p>
              <p>Registration fee: {rupees(fee)}</p>
              <p className="text-gold text-2xl font-bold">Total: {rupees(duty + fee)}</p>
            </div>
            <p className="text-sm">Estimate only. It excludes writing and other charges. Confirm current rates with us or the Sub-Registrar.</p>
          </div>
          <div className="card bg-white p-7 space-y-4">
            <h3 className="font-display text-2xl font-bold">Documents to bring</h3>
            <select aria-label="Service" className="field" value={list} onChange={(e) => setList(e.target.value)}>{Object.keys(checklist).map((k) => <option key={k}>{k}</option>)}</select>
            <ul key={list}>{checklist[list].map((i) => <li key={i} className="py-1"><label className="flex gap-3"><input type="checkbox" className="accent-gold" />{i}</label></li>)}</ul>
            <p className="text-sm">A general list. Requirements vary by case.</p>
            {portals.map(([name, url]) => <a key={url} className="block underline font-semibold" href={url} target="_blank" rel="noreferrer">{name}</a>)}
          </div>
        </div>
      </div>
    </section>
  );
}
