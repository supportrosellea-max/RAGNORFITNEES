import { ShieldCheck, Users, ClipboardCheck, Heart } from "lucide-react";
const items=[["Supportive coaching",Users],["Goal-led plans",ClipboardCheck],["Train at your pace",Heart],["Safety-first guidance",ShieldCheck]] as const;
export default function TrustBar(){return <div className="trust-bar">{items.map(([label,Icon])=><div key={label}><Icon/><span>{label}</span></div>)}</div>}