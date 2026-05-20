function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// ─── PALETTE ─────────────────────────────────────────────────────
const C = {
  bg: '#FAF7F1',
  paper: '#FFFFFF',
  line: '#E5DDC8',
  ink: '#0A0907',
  soft: '#2A2520',
  mute: '#8A8074',
  accent: '#FF5100',
  asoft: '#FFE4D5'
};

// ─── HOOKS ───────────────────────────────────────────────────────
function useInView(options = {
  threshold: .18
}) {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        obs.disconnect();
      }
    }, options);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, seen];
}

// ─── SHARED UI ───────────────────────────────────────────────────
function MonoLabel({
  children,
  color,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 11,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: color || C.mute,
      ...style
    }
  }, children);
}
function Wordmark({
  size = 32
}) {
  const W = size * 203 / 60;
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      lineHeight: 0,
      textDecoration: 'none'
    },
    "aria-label": "\u0420\u0435\u043A\u043E\u0440\u0434"
  }, /*#__PURE__*/React.createElement("svg", {
    width: W,
    height: size,
    viewBox: "0 0 203 60",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("g", {
    fill: C.ink
  }, /*#__PURE__*/React.createElement("path", {
    d: "M75.7861 19.1464H85.317C89.3185 19.1464 92.6652 21.8049 92.6652 25.7805C92.6652 29.561 89.1245 32.4147 85.317 32.4147H79.5209V37.8781H75.7861V19.1464ZM85.3412 22.6098H79.5451V28.9269H85.3412C87.4026 28.9269 88.9547 27.561 88.9547 25.7805C88.9547 23.9512 87.4026 22.6098 85.3412 22.6098Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M97.1516 19.1464H112.551V22.6098H100.886V26.7805H112.139V30.2439H100.886V34.4147H112.551V37.9025H97.1516V19.1464Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M121.549 37.9025H117.838V19.1464H121.549V26.8049H123.683L130.958 19.1464H136.027L127.175 28.5366L136.706 37.9025H131.516L123.61 30.2439H121.549V37.9025Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M148.565 18.7561C154.409 18.7561 158.775 22.6829 158.775 28.561C158.775 34.3415 154.409 38.3171 148.565 38.3171C142.72 38.3171 138.331 34.1463 138.331 28.561C138.331 22.9024 142.72 18.7561 148.565 18.7561ZM148.565 34.7073C152.421 34.7073 155.04 32.1707 155.04 28.5366C155.04 24.8293 152.421 22.3171 148.565 22.3171C144.757 22.3171 142.065 24.8293 142.065 28.5366C142.065 32.1707 144.781 34.7073 148.565 34.7073Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M163.213 19.1464H172.744C176.745 19.1464 180.092 21.8049 180.092 25.7805C180.092 29.561 176.551 32.4147 172.744 32.4147H166.947V37.8781H163.213V19.1464ZM172.744 22.6098H166.947V28.9269H172.744C174.805 28.9269 176.357 27.561 176.357 25.7805C176.381 23.9512 174.829 22.6098 172.744 22.6098Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M184.457 34.4147C185.863 32.0244 186.567 29.2439 186.567 26.122V19.1464H200.148V34.4147H202.5V37.9025H198.765H186.13H182.396V34.4147H184.457ZM196.413 34.4147V22.6098H190.277V26.1951C190.277 29.1951 189.647 31.9025 188.313 34.4147H196.413Z"
  })), /*#__PURE__*/React.createElement("path", {
    d: "M2.15847 19.0732L0.121338 25.3903H26.4827L28.5198 19.0732H2.15847Z",
    fill: "#FF5100"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M34.6313 0.170746H28.0349L36.1834 25.3903H42.7798L34.6313 0.170746Z",
    fill: "#FF5100"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M62.5447 25.3903L60.5076 19.0732L39.1663 34.6585L41.2034 40.9512L62.5447 25.3903Z",
    fill: "#FDE021"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M47.3146 59.8781L52.65 55.9756L31.3329 40.3903L25.9976 44.2927L47.3146 59.8781Z",
    fill: "#FF5100"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.9917 55.9756L15.327 59.8781L23.4755 34.6585L18.1402 30.7561L9.9917 55.9756Z",
    fill: "#FF5100"
  })));
}

// ─── 01 HERO ─────────────────────────────────────────────────────
function AgentsLive() {
  const scenarios = [{
    query: '500 щитов IZZI · 3 недели',
    from: 'клиент ПИК',
    ticks: [{
      t: .4,
      agent: 'Sales',
      sys: 'Битрикс24',
      note: 'A-приоритет'
    }, {
      t: 5.8,
      agent: 'Production',
      sys: 'MES',
      note: 'цех 71%'
    }, {
      t: 6.1,
      agent: 'Buying',
      sys: '1С',
      note: 'материал есть'
    }, {
      t: 6.7,
      agent: 'Finance',
      sys: '1С',
      note: 'дебиторка 0'
    }],
    result: '18 дней · подтверждено',
    total: 14.3
  }, {
    query: 'башенный кран QTZ100 · 3 мес',
    from: 'клиент Самолёт',
    ticks: [{
      t: .3,
      agent: 'Sales',
      sys: 'Битрикс24',
      note: 'постоянный'
    }, {
      t: 4.2,
      agent: 'Production',
      sys: 'MES',
      note: '2 крана свободны'
    }, {
      t: 5.9,
      agent: 'Buying',
      sys: '1С',
      note: 'монтаж готов'
    }, {
      t: 6.4,
      agent: 'Finance',
      sys: '1С',
      note: 'отсрочка ok'
    }],
    result: 'старт через 11 дней',
    total: 12.9
  }, {
    query: 'шумозащита · 2400 м² ЖК',
    from: 'клиент ФСК',
    ticks: [{
      t: .5,
      agent: 'Sales',
      sys: 'Битрикс24',
      note: 'B2B шаблон'
    }, {
      t: 3.8,
      agent: 'Production',
      sys: 'MES',
      note: 'смена A2 ok'
    }, {
      t: 4.6,
      agent: 'Buying',
      sys: '1С',
      note: 'PVC в наличии'
    }, {
      t: 5.1,
      agent: 'Finance',
      sys: '1С',
      note: 'предоплата 30%'
    }],
    result: 'монтаж за 12 дней',
    total: 11.4
  }];
  const [si, setSi] = React.useState(0);
  const [nonce, setNonce] = React.useState(0);
  const [clock, setClock] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => {
      setSi(i => (i + 1) % scenarios.length);
      setNonce(n => n + 1);
    }, 8500);
    return () => clearInterval(t);
  }, []);
  React.useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const f = n => String(n).padStart(2, '0');
  const time = `${f(clock.getHours())}:${f(clock.getMinutes())}:${f(clock.getSeconds())}`;
  const s = scenarios[si];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.paper,
      border: `1px solid ${C.line}`,
      borderRadius: 8,
      padding: '20px 22px',
      fontFamily: 'var(--mono)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes a-bar{0%{width:0}100%{width:100%}}@keyframes a-tick{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}`), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 12,
      borderBottom: `1px solid ${C.line}`,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: C.accent,
      display: 'inline-block',
      animation: 'pulse-dot 1.6s ease-in-out infinite'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      fontWeight: 600
    }
  }, "live \xB7 \u0430\u0433\u0435\u043D\u0442\u044B")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: C.mute,
      fontVariantNumeric: 'tabular-nums'
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: C.mute,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      marginBottom: 6
    }
  }, "\u0432\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \xB7 ", s.from), /*#__PURE__*/React.createElement("div", {
    key: `q${nonce}`,
    style: {
      fontSize: 13,
      fontWeight: 500,
      animation: 'a-tick .5s ease'
    }
  }, "\xAB", s.query, "\xBB", /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 3,
      animation: 'a-blink 1.1s steps(1) infinite',
      color: C.accent
    }
  }, "\u258C"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, s.ticks.map((tk, i) => /*#__PURE__*/React.createElement("div", {
    key: `${nonce}-${i}`,
    style: {
      display: 'grid',
      gridTemplateColumns: '34px 1fr 24px',
      gap: 8,
      alignItems: 'center',
      opacity: 0,
      animation: `a-tick .5s ease ${.5 + i * .55}s forwards`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: C.mute,
      fontVariantNumeric: 'tabular-nums'
    }
  }, tk.t.toFixed(1), "s"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600
    }
  }, tk.agent), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: C.mute,
      marginLeft: 6
    }
  }, "\xB7 ", tk.sys), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: C.soft
    }
  }, tk.note)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: C.accent,
      fontWeight: 700
    }
  }, "ok"))), /*#__PURE__*/React.createElement("div", {
    key: `o${nonce}`,
    style: {
      marginTop: 8,
      padding: '10px 12px',
      background: C.accent,
      color: '#fff',
      borderRadius: 6,
      opacity: 0,
      animation: `a-tick .5s ease ${.5 + s.ticks.length * .55 + .2}s forwards`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      opacity: .8
    }
  }, "orchestrator \u2192 \u043A\u043B\u0438\u0435\u043D\u0442\u0443"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      marginTop: 2
    }
  }, s.result))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      paddingTop: 12,
      borderTop: `1px solid ${C.line}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: C.mute,
      textTransform: 'uppercase',
      letterSpacing: '.08em'
    }
  }, "\u0446\u0438\u043A\u043B"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      color: C.accent,
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums'
    }
  }, s.total, " \u0441")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 2,
      background: C.line,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    key: `p${nonce}`,
    style: {
      height: '100%',
      background: C.accent,
      animation: 'a-bar 8.5s linear forwards'
    }
  })));
}
function Hero() {
  const logos = [{
    src: 'assets/logo-pik2.webp',
    alt: 'ПИК'
  }, {
    src: 'assets/logo-samolet.webp',
    alt: 'Самолёт'
  }, {
    src: 'assets/logo-fsk.webp',
    alt: 'ФСК'
  }, {
    src: 'assets/logo-dns.webp',
    alt: 'ДНС-Девелопмент'
  }, {
    src: 'assets/logo-novatek2.webp',
    alt: 'НОВАТЭК'
  }, {
    src: 'assets/logo-gsp.webp',
    alt: 'ГАЗПРОМ'
  }, {
    src: 'assets/logo-gsp.webp',
    alt: 'Газстройпром'
  }, {
    src: 'assets/logo-k1.webp',
    alt: 'К1'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "hero",
    style: {
      paddingTop: 'clamp(100px,14vw,140px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'clamp(32px,5vw,72px)',
      alignItems: 'center',
      marginBottom: 'clamp(40px,6vw,72px)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      color: C.accent,
      marginBottom: 24,
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 8
    }
  }, "\u25CF"), "\u0434\u043B\u044F \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A\u043E\u0432 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0445 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0439"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'clamp(40px,6.5vw,86px)',
      fontWeight: 250,
      letterSpacing: '-.035em',
      lineHeight: 1.02,
      marginBottom: 'clamp(18px,2.5vw,28px)'
    }
  }, "\u041F\u0440\u043E\u0434\u0430\u043B\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0443\xA0\u0441\u0440\u043E\u043A.", /*#__PURE__*/React.createElement("br", null), "\u0426\u0435\u0445 \u0433\u043E\u0432\u043E\u0440\u0438\u0442\xA0\u2014", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.soft
    }
  }, "\u043D\u0435\u0440\u0435\u0430\u043B\u044C\u043D\u043E.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 'clamp(22px,2.8vw,34px)',
      color: C.accent,
      marginBottom: 28
    }
  }, "\u2014 \u0417\u043D\u0430\u043A\u043E\u043C\u043E?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.2vw,17px)',
      lineHeight: 1.6,
      color: C.soft,
      maxWidth: 460,
      marginBottom: 36
    }
  }, "\u041A\u043E\u043D\u0444\u043B\u0438\u043A\u0442 \xAB\u043F\u0440\u043E\u0434\u0430\u0436\u0438\xA0\u2194\xA0\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u043E\xBB \u0441\u0442\u043E\u0438\u0442 \u0441\u0440\u0435\u0434\u043D\u0435\u0439 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438 \u0434\u043E\xA013% \u0432\u044B\u0440\u0443\u0447\u043A\u0438 \u0432\xA0\u0433\u043E\u0434. \u0412\xA02026 \u0443\xA0\u044D\u0442\u043E\u0439 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u044B \u043F\u043E\u044F\u0432\u0438\u043B\u043E\u0441\u044C \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u2014 \u043A\u043E\u0440\u043E\u0447\u0435 \u0438\xA0\u0434\u0435\u0448\u0435\u0432\u043B\u0435."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => document.getElementById('cta').scrollIntoView({
      behavior: 'smooth'
    }),
    style: {
      padding: '12px 24px',
      border: 'none',
      background: C.ink,
      color: C.bg,
      fontFamily: 'inherit',
      fontSize: 14,
      fontWeight: 500,
      borderRadius: 999,
      cursor: 'pointer'
    }
  }, "\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C POC \u2192"), /*#__PURE__*/React.createElement("button", {
    onClick: () => document.getElementById('stakes').scrollIntoView({
      behavior: 'smooth'
    }),
    style: {
      padding: '12px 24px',
      border: `1px solid ${C.line}`,
      background: 'transparent',
      color: C.ink,
      fontFamily: 'inherit',
      fontSize: 14,
      fontWeight: 500,
      borderRadius: 999,
      cursor: 'pointer'
    }
  }, "\u0423\u0437\u043D\u0430\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435"))), /*#__PURE__*/React.createElement(AgentsLive, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 24,
      borderTop: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      marginBottom: 16,
      display: 'block'
    }
  }, "\u043D\u0430\u043C \u0434\u043E\u0432\u0435\u0440\u044F\u044E\u0442"), /*#__PURE__*/React.createElement("div", {
    className: "logo-strip"
  }, logos.map(l => /*#__PURE__*/React.createElement("img", {
    key: l.alt,
    src: l.src,
    alt: l.alt,
    style: {
      height: 22
    }
  }))))));
}

// ─── 02 STAKES ───────────────────────────────────────────────────
function Stakes() {
  const [ref, seen] = useInView();
  const items = [{
    label: 'Срывы сроков, штрафы',
    val: 3.2
  }, {
    label: 'Авральные закупки по премии',
    val: 2.5
  }, {
    label: 'Сверхурочные и простои',
    val: 2.0
  }, {
    label: 'Излишки неликвидов',
    val: 3.5
  }, {
    label: 'Упущенные продажи',
    val: 2.0
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "stakes",
    style: {
      background: C.paper,
      borderTop: `1px solid ${C.line}`,
      borderBottom: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 24
    }
  }, "01 \xB7 STAKES"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'clamp(32px,5vw,80px)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(32px,4.5vw,58px)',
      fontWeight: 300,
      letterSpacing: '-.03em',
      lineHeight: 1.05,
      marginBottom: 28
    }
  }, "\u041A\u043E\u043D\u0444\u043B\u0438\u043A\u0442 \xAB\u043F\u0440\u043E\u0434\u0430\u0436\u0438\xA0\u2194\xA0\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u043E\xBB", /*#__PURE__*/React.createElement("br", null), "\u0441\u0442\u043E\u0438\u0442 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'clamp(100px,16vw,200px)',
      fontWeight: 200,
      letterSpacing: '-.06em',
      color: C.accent,
      lineHeight: .9,
      opacity: seen ? 1 : 0,
      transition: 'opacity .6s ease'
    }
  }, "13", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'clamp(56px,8vw,110px)'
    }
  }, "%")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 'clamp(18px,1.8vw,24px)',
      color: C.soft,
      marginTop: 8,
      marginBottom: 32
    }
  }, "\u0432\u044B\u0440\u0443\u0447\u043A\u0438 \u0435\u0436\u0435\u0433\u043E\u0434\u043D\u043E"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 24px',
      background: C.bg,
      border: `1px solid ${C.line}`,
      borderRadius: 8,
      display: 'inline-block'
    }
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      marginBottom: 8,
      display: 'block'
    }
  }, "\u0434\u043B\u044F \u043E\u0431\u043E\u0440\u043E\u0442\u0430 2 \u043C\u043B\u0440\u0434 \u20BD"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 'clamp(22px,3vw,32px)',
      fontWeight: 700,
      color: C.accent
    }
  }, "\u0434\u043E 260 \u043C\u043B\u043D \u20BD"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: C.soft,
      marginLeft: 8
    }
  }, "\u0432 \u0433\u043E\u0434"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      marginBottom: 20,
      display: 'block'
    }
  }, "\u0438\u0437 \u0447\u0435\u0433\u043E \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0435\u0442\u0441\u044F"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 56px',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      marginBottom: 8
    }
  }, it.label), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: C.line,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      background: C.accent,
      width: seen ? `${it.val / 4 * 100}%` : '0%',
      transition: `width ${.8 + i * .15}s cubic-bezier(.2,.7,.3,1) ${.3 + i * .1}s`
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 14,
      fontWeight: 600,
      textAlign: 'right',
      fontVariantNumeric: 'tabular-nums'
    }
  }, it.val.toFixed(1), "%"))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 16,
      borderTop: `1px solid ${C.line}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement(MonoLabel, null, "\u0438\u0442\u043E\u0433\u043E"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 20,
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums'
    }
  }, "13.2%")))))));
}

// ─── 03 UNIVERSAL ────────────────────────────────────────────────
function Universal() {
  const cos = [{
    flag: '🇯🇵',
    name: 'Toyota',
    method: 'Just-in-Time + Kanban',
    result: 'OTIF 99% · Запасы −70%'
  }, {
    flag: '🇺🇸',
    name: 'Caterpillar',
    method: 'S&OP по регионам',
    result: 'Лидер рынка · +18% маржа'
  }, {
    flag: '🇯🇵',
    name: 'Komatsu',
    method: 'KOMTRAX телеметрия',
    result: 'Сервисная маржа выше средней'
  }, {
    flag: '🇺🇸',
    name: 'Apple',
    method: 'Capable-to-Promise',
    result: 'Perfect order 97% · срок за 1 клик'
  }];
  const [ref, seen] = useInView();
  return /*#__PURE__*/React.createElement("section", {
    id: "universal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 24
    }
  }, "03 / 09 \xB7 UNIVERSAL"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px,4vw,54px)',
      fontWeight: 300,
      letterSpacing: '-.03em',
      lineHeight: 1.05,
      marginBottom: 12,
      maxWidth: 780
    }
  }, "\u042D\u0442\u0430 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430 \u0435\u0441\u0442\u044C", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: C.soft
    }
  }, "\u0443 \u043A\u0430\u0436\u0434\u043E\u0439"), ' ', "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.1vw,17px)',
      color: C.soft,
      lineHeight: 1.5,
      marginBottom: 48,
      maxWidth: 600
    }
  }, "\u0418 \u0443 \u043A\u0430\u0436\u0434\u043E\u0439 \u0442\u043E\u043F\u043E\u0432\u043E\u0439 \u2014 \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u0440\u0435\u0448\u0435\u043D\u0438\u0435. \u0421\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043A\u0430\u043A \u043E\u043D\u0438 \u0435\u0433\u043E \u043D\u0430\u0448\u043B\u0438."), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
      gap: 20
    }
  }, cos.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card reveal",
    style: seen ? {
      opacity: 1,
      transform: 'none',
      transitionDelay: `${i * .12}s`
    } : {
      transitionDelay: `${i * .12}s`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32,
      marginBottom: 12
    }
  }, c.flag), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--sans)',
      fontWeight: 600,
      fontSize: 20,
      marginBottom: 4
    }
  }, c.name), /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 12
    }
  }, c.method), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 12,
      borderTop: `1px solid ${C.line}`,
      fontSize: 13,
      color: C.soft,
      lineHeight: 1.5
    }
  }, c.result)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      padding: '20px 24px',
      background: C.asoft,
      borderRadius: 8,
      display: 'flex',
      alignItems: 'baseline',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 20,
      color: C.accent
    }
  }, "73%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: C.soft
    }
  }, "\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0445 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0439 \u0432 \u043C\u0438\u0440\u0435 \u0438\u043C\u0435\u044E\u0442 \u0442\u0443 \u0436\u0435 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0443 \u0440\u0430\u0441\u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0430. \u0418 \u0442\u043E\u043B\u044C\u043A\u043E ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: C.ink
    }
  }, "\u0435\u0434\u0438\u043D\u0438\u0446\u044B"), " \u043D\u0430\u0448\u043B\u0438 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435."))));
}

// ─── 04 TWIST ────────────────────────────────────────────────────
function Twist() {
  const before = ['Продажи звонят клиенту', 'Идут к производству — ждут', 'Производство уточняет в цеху', 'Закупки проверяют склад в 1С', 'Финансы смотрят историю', 'Возврат к клиенту с КП'];
  const after = ['Sales Agent читает контекст', 'Production Agent — MES', 'Buying Agent — 1С склад', 'Finance Agent — 1С платёжка', 'Оркестратор синтезирует', 'КП клиенту с точным сроком'];
  return /*#__PURE__*/React.createElement("section", {
    id: "twist",
    style: {
      background: C.paper,
      borderTop: `1px solid ${C.line}`,
      borderBottom: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 24
    }
  }, "04 / 09 \xB7 TWIST"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px,4vw,54px)',
      fontWeight: 300,
      letterSpacing: '-.03em',
      lineHeight: 1.05,
      marginBottom: 12
    }
  }, "\u0412 2026 \u044D\u0442\u0443 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0443 \u0440\u0435\u0448\u0430\u044E\u0442", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: C.accent
    }
  }, "\u0438\u043D\u0430\u0447\u0435.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.1vw,17px)',
      color: C.soft,
      lineHeight: 1.5,
      marginBottom: 44,
      maxWidth: 640
    }
  }, "\u041D\u0435 \u043B\u044E\u0434\u0438 \u0442\u043E\u0440\u0433\u0443\u044E\u0442\u0441\u044F \u043C\u0435\u0436\u0434\u0443 \u043E\u0442\u0434\u0435\u043B\u0430\u043C\u0438 \u2014 \u044D\u0442\u043E \u0434\u0435\u043B\u0430\u044E\u0442 AI-\u0430\u0433\u0435\u043D\u0442\u044B, \u0437\u0430 \u043C\u0438\u043D\u0443\u0442\u044B."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1px 1fr',
      gap: 'clamp(24px,4vw,56px)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 20
    }
  }, "\u0440\u0430\u043D\u044C\u0448\u0435"), /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, before.map((t, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'grid',
      gridTemplateColumns: '24px 1fr',
      gap: 12,
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 11,
      color: C.mute
    }
  }, "0", i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: C.soft
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      paddingTop: 20,
      borderTop: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'clamp(36px,5vw,64px)',
      fontWeight: 250,
      color: C.soft,
      letterSpacing: '-.03em'
    }
  }, "2\u20133 \u0434\u043D\u044F"), /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      marginTop: 4,
      display: 'block'
    }
  }, "\u0432\u0440\u0435\u043C\u044F \u0446\u0438\u043A\u043B\u0430"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.line,
      width: 1,
      alignSelf: 'stretch'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 20,
      color: C.accent
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 6
    }
  }, "\u25CF"), "\u0442\u0435\u043F\u0435\u0440\u044C"), /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, after.map((t, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'grid',
      gridTemplateColumns: '24px 1fr',
      gap: 12,
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 11,
      color: C.accent
    }
  }, "0", i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: C.ink,
      fontWeight: 400
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      paddingTop: 20,
      borderTop: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'clamp(36px,5vw,64px)',
      fontWeight: 300,
      color: C.accent,
      letterSpacing: '-.03em'
    }
  }, "30 \u0441\u0435\u043A\u0443\u043D\u0434"), /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      marginTop: 4,
      display: 'block'
    }
  }, "\u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \xD7576"))))));
}

// ─── 05 HOW ──────────────────────────────────────────────────────
function How() {
  const [ref, seen] = useInView();
  const steps = [{
    time: '10:00:00',
    icon: '📞',
    label: 'ПИК',
    detail: '«Нужно 500 щитов IZZI через 3 недели»'
  }, {
    time: '10:00:05',
    icon: '🤖',
    label: 'Sales Agent',
    detail: 'читает историю клиента из Битрикс24'
  }, {
    time: '10:00:11',
    icon: '🤖',
    label: 'Production Agent',
    detail: 'смотрит загрузку цеха в MES'
  }, {
    time: '10:00:12',
    icon: '🤖',
    label: 'Buying Agent',
    detail: 'проверяет материалы в 1С УПП'
  }, {
    time: '10:00:13',
    icon: '🤖',
    label: 'Finance Agent',
    detail: 'смотрит платёжную историю в 1С'
  }, {
    time: '10:00:14',
    icon: '🎯',
    label: 'Оркестратор',
    detail: 'синтезирует ответ из 4 источников'
  }, {
    time: '10:00:15',
    icon: '💬',
    label: 'Клиент получает КП',
    detail: '«Можем за 18 дней · условия...»'
  }, {
    time: '10:01:00',
    icon: '✅',
    label: 'Менеджер подтверждает',
    detail: 'слот закреплён в Битрикс24'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "how"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 24
    }
  }, "05 / 09 \xB7 \u041A\u0410\u041A \u042D\u0422\u041E \u0420\u0410\u0411\u041E\u0422\u0410\u0415\u0422"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px,4vw,54px)',
      fontWeight: 300,
      letterSpacing: '-.03em',
      lineHeight: 1.05,
      marginBottom: 12
    }
  }, "\u041C\u0438\u043D\u0443\u0442\u0430 \u0438\u0437 \u0436\u0438\u0437\u043D\u0438", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: C.accent
    }
  }, "\xAB\u0420\u0435\u043A\u043E\u0440\u0434\u0430\xBB"), ' ', "\u0432 2026"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.1vw,17px)',
      color: C.soft,
      lineHeight: 1.5,
      marginBottom: 48,
      maxWidth: 600
    }
  }, "\u041E\u0434\u0438\u043D \u0432\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0437\u0430\u043F\u0440\u043E\u0441. \u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B. \u041E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. 14 \u0441\u0435\u043A\u0443\u043D\u0434."), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      paddingLeft: 28,
      borderLeft: `1px solid ${C.line}`
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "reveal",
    style: {
      display: 'grid',
      gridTemplateColumns: '100px 1fr',
      gap: 20,
      paddingBottom: 24,
      opacity: seen ? 1 : 0,
      transform: seen ? 'none' : 'translateY(8px)',
      transition: `opacity .5s ease ${i * .1}s, transform .5s ease ${i * .1}s`
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 11,
      color: C.mute,
      fontVariantNumeric: 'tabular-nums',
      marginBottom: 2
    }
  }, s.time), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22
    }
  }, s.icon)), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 24,
      borderBottom: i === steps.length - 1 ? 'none' : `1px dashed ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 500,
      fontSize: 15,
      marginBottom: 4,
      color: C.ink
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: C.soft
    }
  }, s.detail))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      padding: '20px 24px',
      background: C.asoft,
      borderRadius: 8,
      display: 'flex',
      alignItems: 'baseline',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 28,
      color: C.accent
    }
  }, "1 \u043C\u0438\u043D\u0443\u0442\u0430."), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: C.soft
    }
  }, "\u0411\u0435\u0437 \u043A\u043E\u043D\u0444\u043B\u0438\u043A\u0442\u043E\u0432. \u0421 \u0442\u043E\u0447\u043D\u044B\u043C \u0441\u0440\u043E\u043A\u043E\u043C. \u041C\u0435\u043D\u0435\u0434\u0436\u0435\u0440 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442."))));
}

// ─── 06 ARCHITECTURE ─────────────────────────────────────────────
function AgentCard({
  name,
  role,
  system,
  latency,
  reads,
  index
}) {
  const [active, setActive] = React.useState(false);
  React.useEffect(() => {
    const period = 3000,
      start = index * 600 + 1200;
    const id = setInterval(() => {
      setActive(true);
      setTimeout(() => setActive(false), 700);
    }, period);
    const to = setTimeout(() => {
      setActive(true);
      setTimeout(() => setActive(false), 700);
    }, start);
    return () => {
      clearInterval(id);
      clearTimeout(to);
    };
  }, [index]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.paper,
      border: `1px solid ${active ? C.accent : C.line}`,
      borderRadius: 8,
      padding: '16px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      transition: 'border-color .2s, box-shadow .2s',
      boxShadow: active ? `0 0 0 4px ${C.asoft}` : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: active ? C.accent : C.mute,
      transition: 'background .2s',
      boxShadow: active ? `0 0 0 3px ${C.asoft}` : 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 18,
      color: C.ink
    }
  }, name)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 10,
      color: active ? C.accent : C.mute,
      fontWeight: 600,
      transition: 'color .2s'
    }
  }, latency)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: C.ink
    }
  }, role), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '3px 8px',
      background: C.bg,
      border: `1px solid ${C.line}`,
      borderRadius: 4,
      fontFamily: 'var(--mono)',
      fontSize: 10,
      fontWeight: 500,
      alignSelf: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 4,
      height: 4,
      borderRadius: '50%',
      background: C.accent
    }
  }), system), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 8,
      borderTop: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 9,
      color: C.mute,
      textTransform: 'uppercase',
      letterSpacing: '.08em',
      marginBottom: 6
    }
  }, "\u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none'
    }
  }, reads.map((r, j) => /*#__PURE__*/React.createElement("li", {
    key: j,
    style: {
      fontSize: 11,
      color: C.soft,
      lineHeight: 1.6,
      display: 'grid',
      gridTemplateColumns: '12px 1fr',
      gap: 4,
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.mute,
      fontFamily: 'var(--mono)',
      fontSize: 9
    }
  }, "\u2192"), /*#__PURE__*/React.createElement("span", null, r))))));
}
function Architecture() {
  const agents = [{
    name: 'Sales',
    role: 'Контекст клиента',
    system: 'Битрикс24',
    latency: '0.4 с',
    reads: ['ID клиента, история сделок', 'приоритет, ARR-класс', 'ответственный менеджер']
  }, {
    name: 'Production',
    role: 'Загрузка цеха',
    system: 'MES + 1С УПП',
    latency: '5.8 с',
    reads: ['загрузка цеха (%)', 'свободные смены и линии', 'календарь оборудования']
  }, {
    name: 'Buying',
    role: 'Материалы',
    system: '1С УПП',
    latency: '6.1 с',
    reads: ['остатки · IZZI / WELLD', 'сроки поставок', 'цены и контракты']
  }, {
    name: 'Finance',
    role: 'Деньги клиента',
    system: '1С Бухгалтерия',
    latency: '6.7 с',
    reads: ['дебиторка клиента', 'история платежей', 'лимит кредита, риски']
  }];
  const svgRef = React.useRef(null);
  const orchRef = React.useRef(null);
  const cardRefs = React.useRef([]);
  const [lines, setLines] = React.useState([]);
  React.useEffect(() => {
    const update = () => {
      if (!svgRef.current || !orchRef.current) return;
      const svgR = svgRef.current.getBoundingClientRect();
      const orchR = orchRef.current.getBoundingClientRect();
      const ox = orchR.left + orchR.width / 2 - svgR.left;
      const oy = orchR.bottom - svgR.top;
      const ls = cardRefs.current.map(c => {
        if (!c) return null;
        const r = c.getBoundingClientRect();
        return {
          x1: ox,
          y1: oy,
          x2: r.left + r.width / 2 - svgR.left,
          y2: r.top - svgR.top
        };
      }).filter(Boolean);
      setLines(ls);
    };
    update();
    window.addEventListener('resize', update);
    const t = setTimeout(update, 200);
    return () => {
      window.removeEventListener('resize', update);
      clearTimeout(t);
    };
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    id: "architecture",
    style: {
      background: C.paper,
      borderTop: `1px solid ${C.line}`,
      borderBottom: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 24
    }
  }, "06 / 09 \xB7 \u0410\u0420\u0425\u0418\u0422\u0415\u041A\u0422\u0423\u0420\u0410"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px,4vw,54px)',
      fontWeight: 300,
      letterSpacing: '-.03em',
      lineHeight: 1.05,
      marginBottom: 12
    }
  }, "\u0427\u0435\u0442\u044B\u0440\u0435 \u0430\u0433\u0435\u043D\u0442\u0430", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: C.accent
    }
  }, "\u0438 \u043E\u0434\u0438\u043D"), ' ', "\u043E\u0440\u043A\u0435\u0441\u0442\u0440\u0430\u0442\u043E\u0440."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.1vw,17px)',
      color: C.soft,
      lineHeight: 1.5,
      marginBottom: 44,
      maxWidth: 640
    }
  }, "\u041A\u0430\u0436\u0434\u044B\u0439 \u0430\u0433\u0435\u043D\u0442 \u0437\u043D\u0430\u0435\u0442 \u0441\u0432\u043E\u044E \u0441\u0438\u0441\u0442\u0435\u043C\u0443 \u043A\u0430\u043A \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043F\u0440\u0430\u0432\u0434\u044B. \u041E\u0440\u043A\u0435\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u044B \u0432 \u043E\u0434\u043D\u043E \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0437\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u044B."), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    },
    ref: svgRef
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      overflow: 'visible'
    },
    "aria-hidden": true
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("marker", {
    id: "arr",
    markerWidth: "6",
    markerHeight: "6",
    refX: "3",
    refY: "3",
    orient: "auto"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0,0 L0,6 L6,3 z",
    fill: C.accent,
    opacity: ".7"
  }))), lines.map((l, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("path", {
    d: `M${l.x1} ${l.y1} C ${l.x1} ${(l.y1 + l.y2) / 2}, ${l.x2} ${(l.y1 + l.y2) / 2}, ${l.x2} ${l.y2}`,
    stroke: C.ink,
    strokeOpacity: ".5",
    strokeWidth: "1.2",
    fill: "none",
    vectorEffect: "non-scaling-stroke"
  }), /*#__PURE__*/React.createElement("circle", {
    r: "5",
    fill: C.accent,
    opacity: ".9"
  }, /*#__PURE__*/React.createElement("animateMotion", {
    dur: "2.8s",
    repeatCount: "indefinite",
    begin: `${i * .5}s`
  }, /*#__PURE__*/React.createElement("path", {
    d: `M${l.x1} ${l.y1} C ${l.x1} ${(l.y1 + l.y2) / 2}, ${l.x2} ${(l.y1 + l.y2) / 2}, ${l.x2} ${l.y2}`
  }))), /*#__PURE__*/React.createElement("circle", {
    r: "3.5",
    fill: C.ink,
    opacity: ".7"
  }, /*#__PURE__*/React.createElement("animateMotion", {
    dur: "2.8s",
    repeatCount: "indefinite",
    begin: `${i * .5 + 1.4}s`,
    keyPoints: "1;0",
    keyTimes: "0;1"
  }, /*#__PURE__*/React.createElement("path", {
    d: `M${l.x1} ${l.y1} C ${l.x1} ${(l.y1 + l.y2) / 2}, ${l.x2} ${(l.y1 + l.y2) / 2}, ${l.x2} ${l.y2}`
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: orchRef,
    style: {
      padding: '18px 32px',
      borderRadius: 999,
      background: C.accent,
      color: '#fff',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: `0 0 0 8px ${C.asoft}`,
      zIndex: 2,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: '#fff',
      animation: 'pulse-dot 1.6s ease-in-out infinite'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 24
    }
  }, "\u043E\u0440\u043A\u0435\u0441\u0442\u0440\u0430\u0442\u043E\u0440"), /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      color: 'rgba(255,255,255,.7)',
      fontSize: 10
    }
  }, "\xB7 \u0441\u0432\u043E\u0434\u0438\u0442 \u0440\u0435\u0448\u0435\u043D\u0438\u044F"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: 16,
      position: 'relative',
      zIndex: 2
    }
  }, agents.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: a.name,
    ref: el => cardRefs.current[i] = el
  }, /*#__PURE__*/React.createElement(AgentCard, _extends({}, a, {
    index: i
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      paddingTop: 18,
      borderTop: `1px solid ${C.line}`,
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(MonoLabel, null, "\u043E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0435 \u0442\u043E\u0447\u043A\u0438 \u2014 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \xB7 \u0442\u0451\u043C\u043D\u044B\u0435 \u2014 \u043E\u0442\u0432\u0435\u0442\u044B"), /*#__PURE__*/React.createElement(MonoLabel, null, "\u043A\u0430\u0436\u0434\u044B\u0439 \u0443\u0437\u0435\u043B \u2014 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0438\u0441, \u043B\u0435\u0433\u043A\u043E \u0437\u0430\u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F"))));
}

// ─── 07 APPROACH ─────────────────────────────────────────────────
function Approach() {
  const [ref, seen] = useInView();
  const steps = [{
    icon: '⚡',
    label: 'POC',
    sub: 'Узкий участок,\nнедели — не месяцы',
    detail: 'Один сценарий. Один отдел. Проверяем идею без большого бюджета.'
  }, {
    icon: '👀',
    label: 'Наблюдение',
    sub: 'Используют ли менеджеры?\nЧто говорят клиенты?',
    detail: '2–4 недели сбора данных. Реальные метрики, реальные пользователи.'
  }, {
    icon: '📈',
    label: 'Решение',
    sub: 'Какой бюджет, стек,\nкоманда',
    detail: 'На основе данных — масштабируем или корректируем. Без слепых инвестиций.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "approach"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 24
    }
  }, "07 / 09 \xB7 \u041F\u041E\u0414\u0425\u041E\u0414"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px,4vw,54px)',
      fontWeight: 300,
      letterSpacing: '-.03em',
      lineHeight: 1.05,
      marginBottom: 12
    }
  }, "\u041D\u0435 \xAB\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u043D\u0430 \u0433\u043E\u0434\xBB.", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: C.soft
    }
  }, "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u2014 \u0431\u044B\u0441\u0442\u0440\u044B\u0439 POC.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.1vw,17px)',
      color: C.soft,
      lineHeight: 1.5,
      marginBottom: 52,
      maxWidth: 600
    }
  }, "\u0414\u0435\u043D\u044C\u0433\u0438 \u2014 \u043F\u043E\u0441\u043B\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430, \u0430 \u043D\u0435 \u0434\u043E. \u041D\u0430\u0447\u0438\u043D\u0430\u0435\u043C \u0441 \u0443\u0437\u043A\u043E\u0433\u043E \u0443\u0447\u0430\u0441\u0442\u043A\u0430 \u0437\u0430 4\u20136 \u043D\u0435\u0434\u0435\u043B\u044C."), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      marginBottom: 52
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 20,
      left: 24,
      right: 24,
      height: 1,
      background: C.line,
      zIndex: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24,
      position: 'relative',
      zIndex: 1
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      opacity: seen ? 1 : 0,
      transform: seen ? 'none' : 'translateY(12px)',
      transition: `opacity .6s ease ${i * .2}s, transform .6s ease ${i * .2}s`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: seen ? C.accent : C.line,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 20,
      transition: `background .6s ease ${i * .2}s`,
      boxShadow: seen ? `0 0 0 6px ${C.asoft}` : 'none'
    }
  }, s.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 24,
      fontWeight: 400,
      color: C.ink,
      marginBottom: 4
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: C.soft,
      lineHeight: 1.5,
      whiteSpace: 'pre-line',
      marginBottom: 12
    }
  }, s.sub), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: C.soft,
      lineHeight: 1.5,
      paddingTop: 12,
      borderTop: `1px solid ${C.line}`
    }
  }, s.detail)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 28px',
      background: C.asoft,
      borderRadius: 8,
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 28,
      color: C.accent
    }
  }, "\uD83D\uDCA1"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 17,
      marginBottom: 4
    }
  }, "\u0414\u0435\u043D\u044C\u0433\u0438 \u2014 \u043F\u043E\u0441\u043B\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430, \u0430 \u043D\u0435 \u0434\u043E"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: C.soft
    }
  }, "POC \u0441\u0442\u043E\u0438\u0442 \u043C\u0435\u043D\u044C\u0448\u0435 \u0434\u0432\u0443\u0445 \u043C\u0435\u0441\u044F\u0446\u0435\u0432 \u0437\u0430\u0440\u043F\u043B\u0430\u0442\u044B \u043E\u0434\u043D\u043E\u0433\u043E \u043C\u0435\u043D\u0435\u0434\u0436\u0435\u0440\u0430. \u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u043E \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u043E\u0441\u043D\u043E\u0432\u0435 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445.")))));
}

// ─── 08 VISION ───────────────────────────────────────────────────
function Vision() {
  const [ref, seen] = useInView();
  const cells = [{
    icon: '⚡',
    title: 'Скорость',
    body: 'КП за 30 сек вместо 2 дней. Клиент получает ответ, пока конкурент ещё набирает менеджера.'
  }, {
    icon: '🤝',
    title: 'Команда',
    body: '0 ругани между отделами. Агент не обижается, не устаёт, не забывает позвонить.'
  }, {
    icon: '😊',
    title: 'Клиенты',
    body: 'NPS вырастет на 15–20 п. Точные сроки и мгновенный ответ — конкурентное преимущество.'
  }, {
    icon: '💰',
    title: 'Экономика',
    body: 'Срывов сроков меньше. Авральных закупок меньше. 13% потерь превращаются в прибыль.'
  }, {
    icon: '🚀',
    title: 'Рост',
    body: '150 → 250 человек без хаоса. Агенты масштабируются линейно, менеджеры — нет.'
  }, {
    icon: '🛡️',
    title: 'Защищённость',
    body: 'Знания не теряются с уходом сотрудника. Агент помнит всё.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "vision",
    style: {
      background: C.paper,
      borderTop: `1px solid ${C.line}`,
      borderBottom: `1px solid ${C.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 24
    }
  }, "08 / 09 \xB7 \u0427\u0422\u041E \u0418\u0417\u041C\u0415\u041D\u0418\u0422\u0421\u042F"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(28px,4vw,54px)',
      fontWeight: 300,
      letterSpacing: '-.03em',
      lineHeight: 1.05,
      marginBottom: 12
    }
  }, "\u0427\u0442\u043E \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u0443", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: C.accent
    }
  }, "\xAB\u0420\u0435\u043A\u043E\u0440\u0434\u0430\xBB")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.1vw,17px)',
      color: C.soft,
      lineHeight: 1.5,
      marginBottom: 48,
      maxWidth: 600
    }
  }, "\u0428\u0435\u0441\u0442\u044C \u0438\u0437\u043C\u0435\u0440\u0438\u043C\u044B\u0445 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043F\u043E\u0447\u0443\u0432\u0441\u0442\u0432\u0443\u044E\u0442 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0430, \u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u044B."), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
      gap: 0,
      border: `1px solid ${C.line}`,
      borderRadius: 8,
      overflow: 'hidden'
    }
  }, cells.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '24px 26px',
      borderRight: i % 2 === 0 ? `1px solid ${C.line}` : 'none',
      borderBottom: i < 4 ? `1px solid ${C.line}` : 'none',
      opacity: seen ? 1 : 0,
      transform: seen ? 'none' : 'translateY(8px)',
      transition: `opacity .5s ease ${i * .1}s, transform .5s ease ${i * .1}s`,
      cursor: 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      marginBottom: 12
    }
  }, c.icon), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 18,
      marginBottom: 8
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: C.soft,
      lineHeight: 1.55
    }
  }, c.body))))));
}

// ─── 09 CTA ──────────────────────────────────────────────────────
function CTA() {
  return /*#__PURE__*/React.createElement("section", {
    id: "cta",
    style: {
      minHeight: '80svh'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      maxWidth: 720,
      textAlign: 'center',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    style: {
      display: 'block',
      marginBottom: 32
    }
  }, "09 / 09 \xB7 \u0421\u041B\u0415\u0414\u0423\u042E\u0429\u0418\u0419 \u0428\u0410\u0413"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'clamp(36px,6vw,80px)',
      fontWeight: 250,
      letterSpacing: '-.04em',
      lineHeight: 1.02,
      marginBottom: 20
    }
  }, "\u0413\u043E\u0442\u043E\u0432\u044B \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 'clamp(20px,2.5vw,32px)',
      color: C.soft,
      marginBottom: 20
    }
  }, "\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u043C POC \u0437\u0430 4\u20136 \u043D\u0435\u0434\u0435\u043B\u044C."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(14px,1.2vw,17px)',
      color: C.soft,
      lineHeight: 1.6,
      marginBottom: 48,
      maxWidth: 520,
      margin: '0 auto 48px'
    }
  }, "\u0423\u0437\u043A\u0438\u043C \u0443\u0447\u0430\u0441\u0442\u043A\u043E\u043C. \u0411\u0435\u0437 \u0434\u043E\u043B\u0433\u0438\u0445 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0439. \u0414\u0435\u043D\u044C\u0433\u0438 \u2014 \u043F\u043E\u0441\u043B\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430, \u043D\u0435 \u0434\u043E."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "mailto:info@rcrd.ru",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '18px 36px',
      border: 'none',
      background: C.accent,
      color: '#fff',
      fontFamily: 'inherit',
      fontSize: 16,
      fontWeight: 600,
      borderRadius: 999,
      textDecoration: 'none',
      boxShadow: `0 0 0 0 ${C.asoft}`,
      animation: 'cta-pulse 4s ease-in-out infinite'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C POC"), /*#__PURE__*/React.createElement("span", null, "\u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      alignItems: 'center',
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 14,
      color: C.soft,
      textDecoration: 'none',
      borderBottom: `1px solid ${C.line}`
    }
  }, "\uD83D\uDCC4 \u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043F\u043E\u043B\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442 (PDF)"), /*#__PURE__*/React.createElement("a", {
    href: "mailto:info@rcrd.ru",
    style: {
      fontSize: 14,
      color: C.soft,
      textDecoration: 'none',
      borderBottom: `1px solid ${C.line}`
    }
  }, "\uD83D\uDCE7 \u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043D\u0430 email"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 80,
      paddingTop: 32,
      borderTop: `1px solid ${C.line}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    size: 28
  }), /*#__PURE__*/React.createElement(MonoLabel, null, "\xA9 2026 \u041E\u041E\u041E \xAB\u0420\u0435\u043A\u043E\u0440\u0434\xBB \xB7 rcrd.ru"), /*#__PURE__*/React.createElement(MonoLabel, null, "\u041A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E"))));
}

// ─── SCROLL ANIMATIONS & PROGRESS ────────────────────────────────
function ScrollEffects() {
  React.useEffect(() => {
    // Progress bar
    const bar = document.getElementById('progress');
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${window.scrollY / h * 100}%`;
      // Reveal items
      document.querySelectorAll('.reveal').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * .88) el.classList.add('in');
      });
    };
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return null;
}

// ─── APP ─────────────────────────────────────────────────────────
function App() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ScrollEffects, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Stakes, null), /*#__PURE__*/React.createElement(Universal, null), /*#__PURE__*/React.createElement(Twist, null), /*#__PURE__*/React.createElement(How, null), /*#__PURE__*/React.createElement(Architecture, null), /*#__PURE__*/React.createElement(Approach, null), /*#__PURE__*/React.createElement(Vision, null), /*#__PURE__*/React.createElement(CTA, null));
}

// Mount logo in nav
const logoEl = document.getElementById('logo-slot');
if (logoEl) ReactDOM.createRoot(logoEl).render(/*#__PURE__*/React.createElement(Wordmark, {
  size: 28
}));
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));