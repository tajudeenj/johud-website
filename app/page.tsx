"use client";

import { useEffect, useState } from "react";

type Language = "en" | "ar";

const copy = {
  en: {
    nav: ["About", "Our ecosystem", "Centres", "Stories", "Knowledge", "News"],
    heroKicker: "The Jordanian Hashemite Fund for Human Development",
    heroTitle: "Potential lives everywhere.",
    heroBody:
      "For nearly fifty years, JOHUD has connected people, knowledge and opportunity across every governorate of Jordan.",
    explore: "Explore our impact",
    involved: "Get involved",
    scroll: "Scroll to discover",
    statYears: "years of human development",
    statCentres: "community development centres",
    statGovernorates: "governorates, one connected network",
    introKicker: "A living national network",
    introTitle: "Change grows when communities lead it.",
    introBody:
      "We work alongside local leaders, families and young people to turn knowledge into action. Our network listens first, then builds lasting pathways to livelihoods, learning and participation.",
    ecosystemKicker: "Our ecosystem",
    ecosystemTitle: "One mission. Many ways to move forward.",
    programmes: [
      ["Thriving communities", "Local knowledge becomes locally led action."],
      ["Economic opportunity", "Skills, enterprise and pathways to dignified work."],
      ["Youth leadership", "Space for young voices to shape Jordan’s future."],
      ["Social innovation", "Ideas tested with people, not simply for them."],
    ],
    mapKicker: "Across Jordan",
    mapTitle: "From one centre to a nationwide movement.",
    mapBody:
      "Our community development centres are trusted local spaces—connecting people with services, learning, opportunity and each other.",
    mapCta: "Find a centre",
    storyKicker: "Stories of change",
    storyTitle: "A small idea became a shared livelihood.",
    storyBody:
      "In Karak, a group of women turned traditional food knowledge into a growing community enterprise—with training, confidence and a market beyond their neighbourhood.",
    storyCta: "Read the full story",
    knowledgeKicker: "Knowledge for everyone",
    knowledgeTitle: "What we learn belongs to the community.",
    resources: ["Annual reports", "Research & insights", "Guides & toolkits"],
    footerTitle: "There is a place for you in this story.",
    footerBody: "Volunteer, partner, share your experience or help a local idea grow.",
    donate: "Donate",
    contact: "Contact us",
    rights: "© 2026 JOHUD. All rights reserved.",
    lang: "العربية",
    menu: "Menu",
  },
  ar: {
    nav: ["من نحن", "منظومتنا", "المراكز", "قصص التغيير", "المعرفة", "الأخبار"],
    heroKicker: "الصندوق الأردني الهاشمي للتنمية البشرية",
    heroTitle: "الإمكانات تنبض في كل مكان.",
    heroBody:
      "منذ ما يقارب خمسين عاماً، يربط جهد بين الإنسان والمعرفة والفرص في جميع محافظات الأردن.",
    explore: "اكتشف أثرنا",
    involved: "شارك معنا",
    scroll: "مرّر لتكتشف",
    statYears: "عاماً من التنمية البشرية",
    statCentres: "مركزاً للتنمية المجتمعية",
    statGovernorates: "محافظة ضمن شبكة واحدة",
    introKicker: "شبكة وطنية نابضة بالحياة",
    introTitle: "ينمو التغيير حين يقوده المجتمع.",
    introBody:
      "نعمل إلى جانب القيادات المحلية والأسر والشباب لتحويل المعرفة إلى عمل. تبدأ شبكتنا بالاستماع، ثم تبني مسارات مستدامة للعمل والتعلّم والمشاركة.",
    ecosystemKicker: "منظومتنا",
    ecosystemTitle: "رسالة واحدة، ومسارات عديدة نحو المستقبل.",
    programmes: [
      ["مجتمعات مزدهرة", "المعرفة المحلية تتحول إلى عمل يقوده المجتمع."],
      ["فرص اقتصادية", "مهارات ومشاريع ومسارات نحو العمل الكريم."],
      ["قيادة شبابية", "مساحة لأصوات الشباب لتشكيل مستقبل الأردن."],
      ["ابتكار اجتماعي", "أفكار نختبرها مع الناس، وليس لأجلهم فقط."],
    ],
    mapKicker: "في جميع أنحاء الأردن",
    mapTitle: "من مركز واحد إلى حركة وطنية.",
    mapBody:
      "مراكز التنمية المجتمعية مساحات محلية موثوقة تربط الناس بالخدمات والتعلّم والفرص وببعضهم البعض.",
    mapCta: "ابحث عن مركز",
    storyKicker: "قصص التغيير",
    storyTitle: "فكرة صغيرة أصبحت مصدر رزق مشترك.",
    storyBody:
      "في الكرك، حوّلت مجموعة من السيدات معرفتهن بالمأكولات التقليدية إلى مشروع مجتمعي متنامٍ، بالتدريب والثقة والوصول إلى أسواق جديدة.",
    storyCta: "اقرأ القصة كاملة",
    knowledgeKicker: "المعرفة للجميع",
    knowledgeTitle: "ما نتعلّمه ملك للمجتمع.",
    resources: ["التقارير السنوية", "الأبحاث والرؤى", "الأدلة والأدوات"],
    footerTitle: "لك مكان في هذه القصة.",
    footerBody: "تطوّع، شارك، اروِ تجربتك أو ساعد فكرة محلية على النمو.",
    donate: "تبرّع",
    contact: "تواصل معنا",
    rights: "© 2026 جهد. جميع الحقوق محفوظة.",
    lang: "English",
    menu: "القائمة",
  },
};

const governorates = [
  ["Irbid", 60, 13],
  ["Ajloun", 48, 24],
  ["Jerash", 58, 28],
  ["Mafraq", 76, 27],
  ["Balqa", 43, 38],
  ["Amman", 58, 42],
  ["Zarqa", 69, 40],
  ["Madaba", 49, 50],
  ["Karak", 48, 65],
  ["Tafilah", 43, 74],
  ["Ma'an", 60, 82],
  ["Aqaba", 45, 94],
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [language, isArabic]);

  return (
    <main className={isArabic ? "arabic" : ""}>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="JOHUD home">
          <span className="brandMark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span><b>JOHUD</b><small>جهد</small></span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          {t.nav.map((item, index) => (
            <a key={item} href={`#${["about", "ecosystem", "centres", "stories", "knowledge", "news"][index]}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
        <div className="headerActions">
          <button className="language" onClick={() => setLanguage(isArabic ? "en" : "ar")}>{t.lang}</button>
          <a className="donateSmall" href="#get-involved">{t.donate}</a>
          <button className="menuButton" aria-label={t.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="heroGlow one" /><div className="heroGlow two" />
        <div className="topography" aria-hidden="true" />
        <div className="heroContent">
          <p className="eyebrow light">{t.heroKicker}</p>
          <h1>{t.heroTitle}</h1>
          <p className="heroCopy">{t.heroBody}</p>
          <div className="heroActions">
            <a className="primaryButton" href="#about">{t.explore}<span>↘</span></a>
            <a className="textLink lightLink" href="#get-involved">{t.involved}<span>→</span></a>
          </div>
        </div>
        <div className="impactBadge"><strong>1977</strong><span>—</span><strong>2026</strong></div>
        <a className="scrollCue" href="#about"><span>{t.scroll}</span><i>↓</i></a>
      </section>

      <section className="statsStrip" aria-label="JOHUD impact">
        <div><strong>49+</strong><span>{t.statYears}</span></div>
        <div><strong>52+</strong><span>{t.statCentres}</span></div>
        <div><strong>12</strong><span>{t.statGovernorates}</span></div>
      </section>

      <section id="about" className="intro section">
        <div>
          <p className="eyebrow">{t.introKicker}</p>
          <h2>{t.introTitle}</h2>
        </div>
        <div className="introText">
          <p>{t.introBody}</p>
          <a className="textLink" href="#ecosystem">{isArabic ? "تعرّف على جهد" : "Meet JOHUD"}<span>→</span></a>
        </div>
      </section>

      <section id="ecosystem" className="ecosystem section">
        <p className="eyebrow light">{t.ecosystemKicker}</p>
        <h2>{t.ecosystemTitle}</h2>
        <div className="orbit" aria-hidden="true">
          <div className="orbitLine o1" /><div className="orbitLine o2" />
          <div className="orbitCore"><span>JOHUD</span><small>جهد</small></div>
        </div>
        <div className="programmeGrid">
          {t.programmes.map((programme, index) => (
            <article key={programme[0]}><span>0{index + 1}</span><h3>{programme[0]}</h3><p>{programme[1]}</p><a href="#get-involved" aria-label={programme[0]}>↗</a></article>
          ))}
        </div>
      </section>

      <section id="centres" className="mapSection section">
        <div className="mapCopy">
          <p className="eyebrow">{t.mapKicker}</p>
          <h2>{t.mapTitle}</h2>
          <p>{t.mapBody}</p>
          <a className="primaryButton darkButton" href="#contact">{t.mapCta}<span>↘</span></a>
        </div>
        <div className="jordanMap" aria-label="JOHUD centres across Jordan">
          <div className="mapShape" />
          {governorates.map(([name, x, y], index) => (
            <button key={name} className="mapPoint" style={{ left: `${x}%`, top: `${y}%` }} aria-label={`${name} centre`}>
              <i /><span>{index === 5 ? (isArabic ? "عمّان" : "Amman") : name}</span>
            </button>
          ))}
          <div className="mapCount"><strong>52+</strong><span>{isArabic ? "مركزاً مجتمعياً" : "community centres"}</span></div>
        </div>
      </section>

      <section id="stories" className="story">
        <div className="storyVisual">
          <div className="sun" /><div className="hills h1" /><div className="hills h2" />
          <div className="portrait"><span>أمينة</span></div>
        </div>
        <div className="storyCopy">
          <p className="eyebrow light">{t.storyKicker}</p>
          <h2>{t.storyTitle}</h2>
          <p>{t.storyBody}</p>
          <a className="textLink lightLink" href="#knowledge">{t.storyCta}<span>→</span></a>
          <div className="storyIndex"><span>01</span><i /><span>04</span></div>
        </div>
      </section>

      <section id="knowledge" className="knowledge section">
        <p className="eyebrow">{t.knowledgeKicker}</p>
        <div className="knowledgeHeading"><h2>{t.knowledgeTitle}</h2><span className="bookMotif">⌁</span></div>
        <div className="resourceList">
          {t.resources.map((resource, index) => (
            <a key={resource} href="#contact"><span>0{index + 1}</span><b>{resource}</b><small>{isArabic ? "استكشف الموارد" : "Explore resources"}</small><i>↗</i></a>
          ))}
        </div>
      </section>

      <footer id="get-involved">
        <div className="footerCta">
          <p className="eyebrow light">{isArabic ? "شارك معنا" : "Get involved"}</p>
          <h2>{t.footerTitle}</h2>
          <p>{t.footerBody}</p>
          <div><a className="primaryButton" href="#contact">{t.involved}<span>↘</span></a><a className="textLink lightLink" href="#contact">{t.donate}<span>→</span></a></div>
        </div>
        <div id="contact" className="footerBottom">
          <div className="brand footerBrand"><span className="brandMark"><i /><i /><i /></span><span><b>JOHUD</b><small>جهد</small></span></div>
          <div><a href="mailto:info@johud.org.jo">info@johud.org.jo</a><a href="tel:+96265650741">+962 6 565 0741</a></div>
          <div><a href="#top">{t.contact}</a><a href="#knowledge">{isArabic ? "المعرفة" : "Knowledge"}</a></div>
          <p>{t.rights}</p>
        </div>
      </footer>
    </main>
  );
}
