"use client";
import { ArrowUp, MessageCircle } from "lucide-react";
export default function FloatingCTA(){return <div className="floating-cta"><a href="#contact" aria-label="Send an enquiry"><MessageCircle/></a><button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top"><ArrowUp/></button></div>}