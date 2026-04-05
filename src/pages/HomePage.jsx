import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../utils/data";
import ProductCard from "../components/ui/ProductCard";

const FEATURES = [
  { icon: "◎", title: "Intentional Fabric", desc: "Every piece uses GOTS-certified organic cotton — breathable, lasting, and kind to skin." },
  { icon: "⌁", title: "Zero Excess", desc: "No logos. No noise. Just clean silhouettes designed to work across every context." },
  { icon: "◈", title: "One Size Thinking", desc: "Relaxed, inclusive fits that move with you — not against you." },
  { icon: "⊕", title: "Slow Made", desc: "Small batch drops, never overproduced. Each garment tracked from loom to label." },
];

const TESTIMONIALS = [
  { quote: "I wear VØID three days a week. It's the only brand where nothing clashes with anything.", name: "Aryan M.", city: "Mumbai", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80" },
  { quote: "Finally — clothes that don't try to speak louder than me.", name: "Priya S.", city: "Bangalore", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80" },
  { quote: "The quality is extraordinary. My tee has survived 60 washes without losing shape.", name: "Rohan K.", city: "Delhi", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80" },
];

const FAQS = [
  { q: "What materials do you use?", a: "100% GOTS-certified organic cotton. No synthetics, no blends — just pure fabric." },
  { q: "How do your sizes run?", a: "Our fits are relaxed and generous. When in doubt, size down." },
  { q: "Do you ship internationally?", a: "Currently shipping across India. International shipping launches Q3 2026." },
  { q: "What is your return policy?", a: "15-day hassle-free returns on unworn items with original packaging." },
];

const MARQUEE = ["ORGANIC COTTON", "SLOW FASHION", "MINIMAL DESIGN", "MADE IN INDIA", "ZERO EXCESS", "INTENTIONAL WEAR"];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div style={{ background: "#fafaf8" }}>

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "100px 5% 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 70% 40%, #ece9e2 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative" }}>
          <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#aaa" }}>New Drop — Spring 2026</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(80px, 11vw, 140px)", fontWeight: 700, lineHeight: 0.88, letterSpacing: "-0.02em", margin: 0 }}>VØID</h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(20px, 2.5vw, 30px)", fontStyle: "italic", color: "#555", margin: 0 }}>Wear Less. Mean More.</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#888", lineHeight: 1.8, margin: 0, maxWidth: 400 }}>Minimal clothing for deliberate people. Organic fabric, honest prices, zero clutter.</p>
            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", marginTop: 6 }}>
              <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", background: "#1a1a18", color: "#fafaf8", padding: "15px 30px", borderRadius: 2 }}>Explore Collection</Link>
              <Link to="/#story" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888" }}>Our Story ↓</Link>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["🌱 Organic", "🇮🇳 Made in India", "♻ Slow Fashion"].map(b => (
                <span key={b} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, background: "#efefeb", padding: "5px 14px", borderRadius: 20, color: "#666" }}>{b}</span>
              ))}
            </div>
          </div>
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "85%", maxWidth: 360 }}>
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=85" alt="VØID Store"
                style={{ width: "100%", height: 480, objectFit: "cover", borderRadius: 4, display: "block" }} />
              <div style={{ position: "absolute", bottom: -20, left: -40, background: "#fff", borderRadius: 4, padding: "16px 20px", boxShadow: "0 12px 40px rgba(0,0,0,0.12)", minWidth: 180 }}>
                <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80" alt="Essential Tee" style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 2, marginBottom: 10 }} />
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#aaa", margin: 0 }}>Essential Tee — Chalk</p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, margin: "4px 0 0" }}>₹1,499</p>
              </div>
            </div>
            <div className="pulse-1" style={{ position: "absolute", top: "8%", right: "2%", width: 56, height: 56, borderRadius: "50%", background: "#e4e0d8" }} />
            <div className="pulse-2" style={{ position: "absolute", bottom: "20%", left: "0%", width: 32, height: 32, borderRadius: "50%", background: "#ccc9c0" }} />
          </div>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#ccc", textAlign: "center", marginTop: 60 }}>scroll ↓</p>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ overflow: "hidden", background: "#1a1a18", padding: "14px 0" }}>
        <div className="marquee-track" style={{ display: "flex", whiteSpace: "nowrap" }}>
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: "#666", padding: "0 24px" }}>{t} ·</span>
          ))}
        </div>
      </div>

      {/* ── STORY ── */}
      <section id="story" style={{ padding: "100px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#bbb", marginBottom: 14 }}>Why VØID</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, maxWidth: 560, margin: "0 auto" }}>Built around one rule: nothing unnecessary.</h2>
          </div>
          <div style={{ position: "relative", marginBottom: 64, borderRadius: 4, overflow: "hidden" }}>
            <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=85" alt="Clothing rack" style={{ width: "100%", height: 360, objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(26,26,24,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(22px, 3.5vw, 42px)", fontStyle: "italic", color: "#fafaf8", textAlign: "center", maxWidth: 700, lineHeight: 1.3, padding: "0 20px" }}>
                "We make clothes that disappear into your life — not demand attention from it."
              </p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
            {FEATURES.map((f, i) => (
              <div key={i} className="hover-lift" style={{ padding: "32px 24px", border: "1px solid #eae7e2", borderRadius: 4, background: "#fff" }}>
                <span style={{ fontSize: 22, display: "block", marginBottom: 18, color: "#999" }}>{f.icon}</span>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, margin: "0 0 10px" }}>{f.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#888", lineHeight: 1.75, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section style={{ padding: "100px 5%", background: "#f4f2ee" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#bbb", marginBottom: 8 }}>Featured</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600 }}>New Arrivals</h2>
            </div>
            <Link to="/shop" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "#555", borderBottom: "1px solid #555", paddingBottom: 2 }}>View All →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="reviews" style={{ padding: "100px 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#bbb", marginBottom: 14 }}>Reviews</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600 }}>People who chose less.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="hover-lift" style={{ padding: "36px 30px", background: "#fff", border: "1px solid #eae7e2", borderRadius: 4 }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 18 }}>
                  {[...Array(5)].map((_, s) => <span key={s} style={{ color: "#c8a96e", fontSize: 14 }}>★</span>)}
                </div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontStyle: "italic", lineHeight: 1.6, color: "#333", margin: "0 0 24px" }}>"{t.quote}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img src={t.img} alt={t.name} style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, margin: 0 }}>{t.name}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#bbb", margin: 0 }}>{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" style={{ padding: "100px 5%", background: "#f4f2ee" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#bbb", marginBottom: 14 }}>FAQ</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600 }}>Straight answers.</h2>
          </div>
          {FAQS.map((f, i) => (
            <div key={i} onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ borderBottom: "1px solid #e0ddd8", padding: "22px 0", cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600 }}>{f.q}</span>
                <span style={{ fontSize: 22, color: "#bbb", transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "none" }}>+</span>
              </div>
              {openFaq === i && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#888", lineHeight: 1.8, margin: "16px 0 0" }}>{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" style={{ background: "#1a1a18", padding: "110px 5%", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#555", marginBottom: 18 }}>Stay in the loop</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 600, color: "#fafaf8", margin: "0 0 14px" }}>Early access to every drop.</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#555", margin: "0 0 40px" }}>No spam. Just a heads-up before we sell out.</p>
          {submitted ? (
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontStyle: "italic", color: "#c8a96e" }}>You're on the list. See you at the next drop. ✦</p>
          ) : (
            <form onSubmit={e => { e.preventDefault(); if (email) setSubmitted(true); }} style={{ display: "flex", maxWidth: 440, margin: "0 auto" }}>
              <input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} required
                style={{ flex: 1, padding: "15px 18px", border: "1px solid #2e2e2c", background: "#111", color: "#fafaf8", fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: "none", borderRadius: "2px 0 0 2px" }} />
              <button type="submit" style={{ padding: "15px 26px", background: "#c8a96e", color: "#1a1a18", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", borderRadius: "0 2px 2px 0", fontWeight: 600 }}>
                Notify Me
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
