import { LIVE_JOURNALS } from "@/lib/journals";

const css = `
.jp{--night:#14213D;--paper:#FBF6EE;--sand:#F1E4D1;--coral:#E07A5F;--ink:#1B2236;--muted:#5E6577;
  font-family:'Segoe UI',system-ui,-apple-system,Roboto,sans-serif;color:var(--ink);background:var(--paper);min-height:100vh}
.jp *{box-sizing:border-box}
.jp .serif{font-family:'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,serif}
.jp :focus-visible{outline:3px solid #F4B8A5;outline-offset:3px}
.jp-wrap{max-width:1040px;margin:0 auto;padding:0 28px}
.jp-top{background:var(--night);color:#fff;padding:22px 0 84px;overflow:hidden}
.jp-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:24px;align-items:center;margin-top:30px}
.jp-hero h1{margin:0 0 14px}
.jp-herobtns{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.jp-herobtns .jp-btn{margin-top:0}
.jp-shelf{position:relative;height:340px}
.jp-shelfimg{position:absolute;width:210px;height:auto;border-radius:3px 8px 8px 3px;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.jp-shelf0{left:2%;top:24px;transform:rotate(-4deg)}
.jp-shelf1{left:51%;top:0;transform:rotate(3deg)}
.jp-brand{color:#fff;text-decoration:none;font-weight:700;font-size:18px}
.jp-brand span{color:#EE8F76}
.jp-top h1{font-size:clamp(30px,4.4vw,46px);line-height:1.14;letter-spacing:-.8px;font-weight:600;max-width:560px}
.jp-top p{margin:0;font-size:18px;line-height:1.6;color:#C9D0E0;max-width:520px}
.jp-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(360px,1fr));gap:24px;margin-top:-34px;padding-bottom:56px}
.jp-card{background:#fff;border:1px solid #EADFCF;border-radius:22px;padding:26px;display:grid;grid-template-columns:128px 1fr;column-gap:24px;align-items:center}
.jp-card .jp-body{display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.jp-cover{width:128px;height:192px;border-radius:3px 8px 8px 3px;object-fit:cover;box-shadow:6px 10px 26px rgba(20,33,61,.35);margin:0}
.jp-tile{width:128px;height:192px;border-radius:3px 8px 8px 3px;background:var(--night);color:#fff;font-size:19px;line-height:1.2;display:flex;align-items:flex-end;padding:16px;box-shadow:6px 10px 26px rgba(20,33,61,.35);border-bottom:10px solid var(--coral);margin:0}
.jp-for{font-size:14px;font-weight:600;color:#B4573F;margin:0}
.jp-card h2{font-size:24px;line-height:1.2;margin:0;font-weight:600;letter-spacing:-.3px}
.jp-card p{margin:4px 0 14px;font-size:15px;line-height:1.65;color:var(--muted)}
.jp-btn{display:inline-block;border-radius:12px;padding:12px 20px;font-size:15px;font-weight:700;text-decoration:none;background:var(--coral);color:#fff;margin-top:auto}
.jp-btn:hover{background:#cf6a4f}
.jp-small{font-size:13px;color:#8B8F9C;margin-top:8px}
.jp-why{margin:0 0 28px}
.jp-why h2{margin:0 0 14px;font-size:24px;font-weight:600}
.jp-why ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.jp-why li{background:#fff;border:1px solid #EADFCF;border-radius:16px;padding:18px 20px;font-size:15px;line-height:1.55;color:var(--muted)}
.jp-why li strong{display:block;color:var(--ink);font-size:16px;margin-bottom:4px}
.jp-app{background:var(--night);color:#fff;border-radius:22px;padding:32px;margin-bottom:28px;display:grid;grid-template-columns:1.1fr .9fr;gap:28px;align-items:center}
.jp-app h2{margin:0 0 10px;font-size:28px;line-height:1.2;font-weight:600;letter-spacing:-.4px}
.jp-app h2 span{color:#EE8F76}
.jp-app p{margin:0 0 18px;color:#C9D0E0;line-height:1.65;font-size:16px}
.jp-small-dark{display:block;color:#9AA3B8;margin-top:10px}
.jp-bubbles{display:flex;flex-direction:column;gap:10px}
.jp-b1,.jp-b2{border-radius:18px;padding:12px 16px;font-size:14px;line-height:1.5;max-width:92%}
.jp-b1{background:var(--coral);color:#fff;align-self:flex-end}
.jp-b2{background:var(--paper);color:var(--ink)}
@media (max-width:760px){.jp-app{grid-template-columns:1fr;padding:24px}}
.jp-more{background:var(--sand);border-radius:22px;padding:28px;margin-bottom:56px}
.jp-more h2{margin:0 0 6px;font-size:22px;font-weight:600}
.jp-more p{margin:0 0 14px;color:var(--muted);line-height:1.6}
.jp-link{display:inline-block;font-weight:700;color:var(--night);text-decoration:none;border:2px solid var(--night);border-radius:12px;padding:11px 18px;font-size:15px}
.jp-link:hover{background:var(--night);color:#fff}
.jp-foot{max-width:640px;margin:0 auto;padding:0 24px 44px;text-align:center;font-size:13px;color:#8B8F9C;line-height:1.7}
.jp-foot a{color:#B4573F;text-decoration:none;margin:0 8px}
@media (max-width:860px){.jp-hero{grid-template-columns:1fr}.jp-shelf{height:300px;order:2}.jp-shelfimg{width:170px}.jp-shelf0{left:calc(50% - 178px)}.jp-shelf1{left:calc(50% + 6px)}}
@media (max-width:560px){.jp-wrap{padding:0 20px}.jp-card{padding:22px;grid-template-columns:96px 1fr;column-gap:16px}.jp-cover,.jp-tile{width:96px;height:144px}.jp-cards{grid-template-columns:1fr}}
`;

export default function JournalsPage() {
  return (
    <div className="jp">
      <style>{css}</style>
      <header className="jp-top">
        <div className="jp-wrap">
          <a className="jp-brand serif" href="/">Neern<span>Mom</span></a>
          <div className="jp-hero">
            <div>
              <h1 className="serif">A Christmas gift they&rsquo;ll keep for years.</h1>
              <p>Guided keepsake journals for new parents. The first year goes fast, and this is where they catch it. Order early so it arrives in time.</p>
              <div className="jp-herobtns">
                {LIVE_JOURNALS.map((j) => (
                  <a className="jp-btn" key={j.id} href={j.url} target="_blank" rel="noopener noreferrer">{j.forWho.replace("A gift for a", "For a")}</a>
                ))}
              </div>
            </div>
            <div className="jp-shelf" aria-hidden="true">
              {LIVE_JOURNALS.filter((j) => j.cover).map((j, i) => (
                <img key={j.id} className={`jp-shelfimg jp-shelf${i}`} src={j.cover} alt="" width={200} height={300} />
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="jp-wrap">
        <div className="jp-cards">
          {LIVE_JOURNALS.map((j) => (
            <section className="jp-card" key={j.id} aria-labelledby={`j-${j.id}`}>
              {j.cover ? (
                <img className="jp-cover" src={j.cover} alt={`Cover of ${j.title}`} width={150} height={225} loading="lazy" />
              ) : (
                <div className="jp-tile serif" aria-hidden="true">{j.title}</div>
              )}
              <div className="jp-body">
              <p className="jp-for">{j.forWho}</p>
              <h2 id={`j-${j.id}`} className="serif">{j.title}</h2>
              <p>{j.blurb}</p>
              <a className="jp-btn" href={j.url} target="_blank" rel="noopener noreferrer">See it on Amazon</a>
              <span className="jp-small">Opens Amazon.</span>
              </div>
            </section>
          ))}
        </div>

        <section className="jp-why" aria-labelledby="why-h">
          <h2 id="why-h" className="serif">Why it makes a good gift</h2>
          <ul>
            <li><strong>Not another baby item.</strong> It&rsquo;s something just for them.</li>
            <li><strong>Easy to start.</strong> Gentle prompts, no blank-page pressure.</li>
            <li><strong>It becomes a keepsake.</strong> A year of small moments, in their own words.</li>
          </ul>
        </section>

        <section className="jp-app" aria-labelledby="app-h">
          <div>
            <h2 id="app-h" className="serif">Have a baby question right now? Ask <span>AskNeer</span>.</h2>
            <p>Our free app gives answers built for your child&rsquo;s exact age, and remembers what you&rsquo;ve told it, like allergies, milestones and sleep habits.</p>
            <a className="jp-btn" href="/">Try AskNeer free</a>
            <span className="jp-small jp-small-dark">Free to start. 3 questions a day, no card needed.</span>
          </div>
          <div className="jp-bubbles" aria-hidden="true">
            <div className="jp-b1">She woke up crying again. Is this normal at 8 months?</div>
            <div className="jp-b2">Very common at 8 months. Night waking is often a sleep leap or separation worry. Here&rsquo;s what helps tonight&hellip;</div>
          </div>
        </section>

        <section className="jp-more" aria-labelledby="more-h">
          <h2 id="more-h" className="serif">Know a tired parent? Send them this too.</h2>
          <p>Our free baby sleep cheat sheet is a small gift that costs nothing. We email it to them.</p>
          <a className="jp-link" href="/sleep">Get the free cheat sheet</a>
        </section>
      </main>

      <footer className="jp-foot">
        <p style={{ margin: 0 }}>
          <a href="/">Home</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </p>
      </footer>
    </div>
  );
}
