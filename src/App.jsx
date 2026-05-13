const CHECKOUT = 'https://myreallifemoney.memberful.com/checkout?plan=147763';

const C = {
  green: '#2B5E3F', cream: '#F7F3EB', creamDark: '#EDE7D9',
  gold: '#C9A440', espresso: '#3E2918', charcoal: '#2C2C2C',
  charcoalLight: '#4A4A4A', sage: '#7A8B75', sageLight: '#A8B9A3',
};

const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Source Sans 3', sans-serif; background: ${C.cream}; color: ${C.charcoal}; }
  h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; }
  .btn {
    display: inline-block; background: ${C.green}; color: white;
    padding: 18px 40px; border-radius: 8px; font-size: 18px; font-weight: 600;
    text-decoration: none; cursor: pointer; border: none;
    font-family: 'Source Sans 3', sans-serif;
    transition: background .2s; letter-spacing: .3px;
  }
  .btn:hover { background: ${C.espresso}; }
  .btn-gold {
    background: ${C.gold}; color: white;
  }
  .btn-gold:hover { background: #b8932e; }
  @media (max-width: 768px) {
    .hero-grid { flex-direction: column !important; }
    .hero-img { width: 100% !important; max-width: 400px !important; margin: 0 auto; }
    .features-grid { grid-template-columns: 1fr !important; }
    .price-grid { grid-template-columns: 1fr !important; }
    h1 { font-size: 2rem !important; }
  }
`;

function Nav() {
  return (
    <nav style={{ background: C.green, padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ color: 'white', fontFamily: 'Playfair Display, Georgia, serif', fontSize: 18, fontWeight: 700 }}>Real Life Money</div>
      <a href={CHECKOUT} className="btn" style={{ padding: '10px 24px', fontSize: 14 }}>Get the Dashboard →</a>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{ background: C.cream, padding: '60px 24px 40px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div className="hero-grid" style={{ display: 'flex', gap: 48, alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div style={{ color: C.gold, fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 16 }}>The RLM Dashboard</div>
            <h1 style={{ fontSize: '2.6rem', lineHeight: 1.2, color: C.espresso, marginBottom: 20 }}>
              Finally see your whole money picture.<br />
              <span style={{ color: C.green }}>In one place.</span>
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: C.charcoalLight, marginBottom: 16, maxWidth: 500 }}>
              Not a course. Not a spreadsheet. A real tool that maps your bills to your paychecks — and puts a coach right beside you while you look.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: C.charcoalLight, marginBottom: 32, maxWidth: 500 }}>
              The looking is never as bad as the not knowing.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <a href={CHECKOUT} className="btn">Start for $47 →</a>
              <span style={{ fontSize: 14, color: C.sage }}>Then $24.95/mo. Cancel anytime.</span>
            </div>
          </div>
          <div className="hero-img" style={{ width: 400, flexShrink: 0 }}>
            <img src="/dianna.jpg" alt="Dianna Stamper at the kitchen table" style={{ width: '100%', borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,.15)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section style={{ background: C.green, padding: '48px 24px' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: '1.5rem', color: 'white', fontFamily: 'Playfair Display, Georgia, serif', lineHeight: 1.6, fontStyle: 'italic' }}>
          "The looking is never as bad as the not knowing."
        </p>
        <p style={{ color: C.sageLight, marginTop: 12, fontSize: 14 }}>— Dianna Stamper, Real Life Money</p>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section style={{ padding: '64px 24px', background: 'white' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', color: C.espresso, marginBottom: 24, textAlign: 'center' }}>Sound familiar?</h2>
        {[
          "You know the bills are there. You just don't know what's due before the next paycheck.",
          "You've tried budgets. They worked for a week, then life happened.",
          "Money feels unpredictable — even when nothing has actually changed.",
          "You're not bad with money. You just haven't seen your whole picture yet.",
        ].map((text, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: C.creamDark, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: C.espresso, fontWeight: 700, fontSize: 14 }}>✓</div>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: C.charcoalLight, paddingTop: 2 }}>{text}</p>
          </div>
        ))}
        <div style={{ marginTop: 32, padding: '24px 28px', background: C.cream, borderRadius: 12, borderLeft: `4px solid ${C.green}` }}>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: C.charcoal, fontStyle: 'italic' }}>
            Bills are fixed to calendar dates. But paychecks move. Every other Friday lands on a different date every single month — and nobody ever showed you how to read it. That's why money feels unpredictable. Not because anything is wrong with you. Because nobody showed you the map.
          </p>
          <p style={{ marginTop: 12, fontWeight: 700, color: C.green }}>The RLM Dashboard is the map.</p>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: '📋', title: 'Everything Page', desc: 'Every bill, subscription, loan, and auto-draft in one place. Your mind sweep made automatic. This is where the looking begins.' },
    { icon: '💰', title: 'Payday Page', desc: 'Your next six paychecks laid out before they arrive. Bills slotted in by due date. A running balance so you can see what\'s coming — before it\'s gone.' },
    { icon: '📊', title: 'Debt & Credit', desc: 'Every card and loan with utilization bars. Watch your numbers move. Keep each card below 30% — the Dashboard tells you exactly where you stand.' },
    { icon: '❄️', title: 'Snowball & Avalanche', desc: 'Two payoff strategies, side by side. Snowball for fast wins. Avalanche for the cheapest path. Enter one number and the plan builds itself.' },
    { icon: '🎯', title: 'Goals', desc: 'Pick one thing you want to be true a few months from now. The Dashboard does the math and shows you exactly how many paychecks it takes.' },
    { icon: '🪣', title: 'Sinking Funds', desc: 'Save a little each paycheck for the big expenses you know are coming. Car repairs. Holiday gifts. Annual bills. Nothing sneaks up on you.' },
  ];
  return (
    <section style={{ padding: '64px 24px', background: C.cream }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', color: C.espresso, marginBottom: 8, textAlign: 'center' }}>Seven tabs. One complete picture.</h2>
        <p style={{ textAlign: 'center', color: C.charcoalLight, marginBottom: 40, fontSize: 16 }}>Everything you need to see clearly. Nothing you don't.</p>
        <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} style={{ background: 'white', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontSize: 16, color: C.green, marginBottom: 8, fontFamily: 'Playfair Display, Georgia, serif' }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: C.charcoalLight, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coach() {
  return (
    <section style={{ padding: '64px 24px', background: 'white' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>💬</div>
        <h2 style={{ fontSize: '2rem', color: C.espresso, marginBottom: 16 }}>Your Journey coach is built in.</h2>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: C.charcoalLight, marginBottom: 20 }}>
          Not a chatbot. Not a script. A warm, honest companion who knows your numbers — because she can see them — and meets you exactly where you are.
        </p>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: C.charcoalLight, marginBottom: 20 }}>
          She asks your name when you arrive. She remembers it. She notices which tab you're on and opens with warmth — not a lecture. She can even read a bill or statement if you share a photo.
        </p>
        <div style={{ background: C.cream, borderRadius: 16, padding: 28, textAlign: 'left', maxWidth: 480, margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,.08)' }}>
          <div style={{ background: C.green, borderRadius: '12px 12px 12px 3px', padding: '10px 14px', marginBottom: 10, display: 'inline-block', maxWidth: '85%' }}>
            <p style={{ color: 'white', fontSize: 13, lineHeight: 1.5 }}>Hi Sarah — you're on the Payday Page. What are you seeing?</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
            <div style={{ background: C.creamDark, borderRadius: '12px 12px 3px 12px', padding: '10px 14px', maxWidth: '85%' }}>
              <p style={{ color: C.charcoal, fontSize: 13, lineHeight: 1.5 }}>I'm a little scared. Period 3 looks short.</p>
            </div>
          </div>
          <div style={{ background: C.green, borderRadius: '12px 12px 12px 3px', padding: '10px 14px', display: 'inline-block', maxWidth: '90%' }}>
            <p style={{ color: 'white', fontSize: 13, lineHeight: 1.5 }}>That makes sense to notice. The whole point of looking first is so you have time to do something about it. What's in that period — want to walk through it together?</p>
          </div>
        </div>
        <p style={{ marginTop: 24, fontSize: 14, color: C.sage, fontStyle: 'italic' }}>No judgment. No pressure. Just ask.</p>
      </div>
    </section>
  );
}

function Dianna() {
  return (
    <section style={{ padding: '64px 24px', background: C.creamDark }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', flexWrap: 'wrap' }}>
          <img src="/dianna.jpg" alt="Dianna Stamper" style={{ width: 200, height: 200, objectFit: 'cover', objectPosition: 'top', borderRadius: '50%', flexShrink: 0, boxShadow: '0 8px 30px rgba(0,0,0,.15)' }} />
          <div style={{ flex: 1, minWidth: 260 }}>
            <h2 style={{ fontSize: '1.6rem', color: C.espresso, marginBottom: 12 }}>Hi. I'm Dianna.</h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: C.charcoalLight, marginBottom: 12 }}>
              I built Real Life Money because nobody taught me how money actually works — how bills stay fixed while paychecks move, why the same income feels different every month, why looking feels so much scarier than it actually is.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: C.charcoalLight, marginBottom: 12 }}>
              The RLM Dashboard is what I wished I had. Not a budget. Not a course. A tool that shows you your own picture — and a coach who sits beside you while you look.
            </p>
            <p style={{ fontSize: 16, fontWeight: 700, color: C.green }}>
              This is the kitchen table. Pull up a chair.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section style={{ padding: '64px 24px', background: C.green }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', color: 'white', marginBottom: 12 }}>Start for $47. Stay for $24.95/mo.</h2>
        <p style={{ color: C.sageLight, fontSize: 16, marginBottom: 40, lineHeight: 1.6 }}>
          Your first 45 days includes everything — the full dashboard and your Journey coach. After 45 days, keep going for $24.95 a month. Cancel anytime.
        </p>
        <div style={{ background: 'white', borderRadius: 16, padding: 40, maxWidth: 480, margin: '0 auto', boxShadow: '0 10px 40px rgba(0,0,0,.2)' }}>
          <div style={{ fontSize: 13, color: C.sage, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>RLM Dashboard | Journey</div>
          <div style={{ fontSize: 48, fontWeight: 700, color: C.espresso, lineHeight: 1 }}>$47</div>
          <div style={{ fontSize: 14, color: C.sage, marginBottom: 24 }}>for 45 days, then $24.95/mo</div>
          {[
            'All 7 dashboard tabs',
            'Journey coach — built in',
            'Upload a bill photo, coach reads it',
            'Snowball & Avalanche planners',
            'Sinking funds with progress bars',
            'Your data saved across sessions',
            'Cancel anytime',
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, textAlign: 'left' }}>
              <span style={{ color: C.green, fontWeight: 700, fontSize: 16 }}>✓</span>
              <span style={{ fontSize: 15, color: C.charcoalLight }}>{item}</span>
            </div>
          ))}
          <a href={CHECKOUT} className="btn btn-gold" style={{ width: '100%', textAlign: 'center', marginTop: 24, display: 'block', fontSize: 17 }}>
            Get the Dashboard →
          </a>
          <p style={{ fontSize: 12, color: C.sage, marginTop: 12 }}>Secure checkout. Cancel anytime. No contracts.</p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Is this a course?", a: "No. This is not something you watch. It's something you use. There are no lessons, no modules, no homework. Just a tool that works and a coach who shows up when you open it." },
    { q: "What if my paycheck amount varies?", a: "Use your typical or lowest expected amount. Forecasting against your floor is safer than your ceiling. If more comes in, that's a happy surprise." },
    { q: "What if I don't know all my bills yet?", a: "You're not supposed to. That's what the Everything Page is for. Some people fill it in an afternoon. Some are still finding things at week six. Both are exactly right." },
    { q: "Do I need to be good with money?", a: "No. This is built for real life — for the person who has been walking past the unopened envelopes. The Dashboard doesn't judge what it finds. It just helps you see it." },
    { q: "What happens after the 45 days?", a: "You'll be charged $24.95 per month to keep your dashboard and Journey coach. Cancel anytime before the 45 days ends and you won't be charged again." },
    { q: "Is my financial information secure?", a: "Yes. Your data is stored securely and never sold. The coach conversations are private. We don't display ads. Real Life Money makes money when you stay — not by selling your information." },
  ];
  return (
    <section style={{ padding: '64px 24px', background: 'white' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', color: C.espresso, marginBottom: 40, textAlign: 'center' }}>A few honest answers</h2>
        {faqs.map((faq, i) => (
          <div key={i} style={{ marginBottom: 28, paddingBottom: 28, borderBottom: i < faqs.length - 1 ? `1px solid ${C.creamDark}` : 'none' }}>
            <h3 style={{ fontSize: 17, color: C.green, marginBottom: 8, fontFamily: 'Playfair Display, Georgia, serif' }}>{faq.q}</h3>
            <p style={{ fontSize: 15, color: C.charcoalLight, lineHeight: 1.7 }}>{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section style={{ padding: '80px 24px', background: C.cream, textAlign: 'center' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.2rem', color: C.espresso, marginBottom: 16, lineHeight: 1.3 }}>
          Not fix first.<br />
          <span style={{ color: C.green }}>Look First.</span>
        </h2>
        <p style={{ fontSize: 17, color: C.charcoalLight, lineHeight: 1.7, marginBottom: 32 }}>
          Everything you owe is already real. The due dates don't care whether you've looked at them. But when you look — really look — you get to decide instead of react.
        </p>
        <a href={CHECKOUT} className="btn" style={{ fontSize: 18, padding: '20px 48px' }}>
          Start Looking — $47 →
        </a>
        <p style={{ marginTop: 16, fontSize: 14, color: C.sage }}>45 days · Journey coach included · $24.95/mo after · Cancel anytime</p>
        <p style={{ marginTop: 32, fontSize: 15, color: C.charcoalLight, fontStyle: 'italic' }}>
          "Living life. With money. For real."
        </p>
        <p style={{ fontSize: 13, color: C.sage, marginTop: 4 }}>Real Life Money · myRealLifeMoney.com · LookFirst@myRealLifeMoney.com</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: C.charcoal, padding: '24px', textAlign: 'center' }}>
      <p style={{ color: '#888', fontSize: 12 }}>© 2026 Real Life Money · myRealLifeMoney.com · P.O. Box 1, Waverly, OH 45690</p>
      <p style={{ color: '#666', fontSize: 11, marginTop: 6 }}>Real Life Money is not a licensed financial advisor. The Dashboard and coach are tools for financial awareness and education, not financial advice.</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <style>{styles}</style>
      <Nav />
      <Hero />
      <Quote />
      <Problem />
      <Features />
      <Coach />
      <Dianna />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
