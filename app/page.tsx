import Meeting from "./meeting";

export default function Home() {
  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="/">Meet<span>Pro</span></a>
      <span className="top-note">ئۇيغۇرچە سىنلىق يىغىن سۇپىسى</span>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">كەسپىي ئالاقە · ھەقىقىي ۋاقىت</div>
        <h1>يىغىنلىرىڭىزنى<br/><em>ئاسان باشلاڭ.</em></h1>
        <p>يېڭى يىغىن ئېچىڭ ياكى يىغىن كودى ئارقىلىق قاتنىشىڭ. سىن، ئاۋاز ۋە ئېكران ھەمبەھىرلەش بىر يەردە.</p>
        <Meeting />
      </div>
      <div className="preview" aria-hidden="true">
        <div className="preview-head"><span className="live-dot"/> LIVE MEETING <span className="preview-lock">●</span></div>
        <div className="preview-grid">
          <div className="person p1"><b>ئە</b><small>ئەخمەت</small></div>
          <div className="person p2"><b>م</b><small>مەريەم</small></div>
          <div className="person p3"><b>ي</b><small>يوسۇپ</small></div>
          <div className="person p4"><b>س</b><small>سىز</small></div>
        </div>
        <div className="preview-controls"><i>♬</i><i>▣</i><i>▤</i><i className="end">☎</i></div>
      </div>
    </section>
    <footer>MeetPro · بىخەتەر ۋە ئاددىي ئالاقە</footer>
  </main>;
}
