import { CONFIG } from "./config.js";
import {
  QUESTIONS,
  computeResult,
  encodeDuoPayload,
  decodeDuoPayload,
  computeDuoSynergy,
} from "./engine.js";

const COPY = {
  en: {
    editionMeta: "VOL. 26→27 · ANNUAL LIFE WRAPPED",
    heroKicker: "2026 YEAR-END WRAPPED · ZERO LOGIN · 35 SECONDS",
    heroTitle: "Your 2026 Life Wrapped.<br/>Your 2027 Main Character Era.",
    heroSub: "Spotify wraps your playlists. EraCard wraps your actual momentum — decoding your 2026 Survival Grade, 2027 Era Archetype, ruthless Q1 cut, and shareable 9:16 Story & 16:9 X poster.",
    stat1Label: "ARCHETYPES",
    stat2Label: "EXPORT FORMATS",
    stat3Label: "PRIVACY",
    stat3Val: "100% ON-DEVICE",
    sampleBtn: "PREVIEW SAMPLE CARD →",
    monikerLabel: "CARD HANDLE / INITIALS (OPTIONAL)",
    wordLabel: "2027 ONE-WORD VOW (OPTIONAL)",
    decodeBtn: "PRINT MY 2027 ERA CARD →",
    progress: (n) => `${n} / ${QUESTIONS.length} ANSWERED`,
    placeholderStamp: "AWAITING 8 SIGNALS",
    placeholderTitle: "Answer 8 quick prompts to print your archival 2026 Wrapped & 2027 Era Ticket.",
    placeholderSub: "Instant 9:16 Instagram Story PNG, 16:9 X Card PNG, and a 2-person Duo Era compare link — computed entirely inside your browser.",
    gradeLabel: "2026 GRADE",
    lblOutgrew: "WHAT YOU OUTGREW IN 2026",
    lblAdvantage: "2027 UNFAIR ADVANTAGE",
    lblCut: "ONE RUTHLESS Q1 CUT",
    lblPeak: "2027 BREAKTHROUGH WINDOW",
    axes: [
      { key: "wealth", label: "WEALTH MOMENTUM" },
      { key: "aura", label: "MAGNETIC AURA" },
      { key: "execution", label: "EXECUTION EDGE" },
      { key: "velocity", label: "2027 BREAKOUT VELOCITY" },
    ],
    dlStory: "↓ 9:16 STORY PNG",
    dlFeed: "↓ 16:9 X / FEED PNG",
    copyDuo: "⚡ COPY DUO CHALLENGE LINK",
    shareX: "↗ POST CARD TO X",
    copiedDuo: "Duo Challenge link copied! Send it to a friend or partner to unlock your 2027 Duo Era score.",
    exportedPng: (fmt) => `${fmt} archival poster downloaded!`,
    duoBannerBadge: "2027 DUO ERA CHALLENGE RECEIVED",
    duoBannerText: (d) => `${d.moniker} (${d.archetype.nameEn}, 2026 Grade ${d.survivalGrade}) challenged you. Complete the 8 prompts to unlock your 2027 Duo Synergy.`,
    upsellKicker: "CYBER WEEK · 40% OFF CODE CYBER40 AUTO-APPLIED",
    upsellTitle: "Lock In Your 2027 Era Before Jan 1",
    upsellDesc: "A vibe card fades in 48 hours. Turn your decoded 2027 Era into numbers, boundaries, and a 90-day execution system with our verified printable & Excel/Sheets kits.",
    footerTitle: "MORE 2027 VIRAL DECODERS BY QUIETSTACK LABS",
    footerNote: "EraCard calculates your result in your browser and uses cookieless usage analytics. No account required.",
  },
  ko: {
    editionMeta: "VOL. 26→27 · 2026 인생 연말결산",
    heroKicker: "2026 연말결산 · 로그인 불필요 · 35초 진단",
    heroTitle: "당신의 2026 인생 결산.<br/>2027 메인 캐릭터 에라 카드.",
    heroSub: "스포티파이는 음악을 결산하지만, EraCard는 당신의 진짜 1년을 결산합니다. 2026 생존 등급, 2027 에라 아키타입, 1분기 과감한 손절 포인트와 9:16 스토리·16:9 X 포스터를 즉시 발급합니다.",
    stat1Label: "아키타입",
    stat2Label: "저장 포맷",
    stat3Label: "프라이버시",
    stat3Val: "100% 기기 내 연산",
    sampleBtn: "샘플 카드 미리보기 →",
    monikerLabel: "카드 닉네임 / 이니셜 (선택)",
    wordLabel: "2027년 한 단어 다짐 (선택)",
    decodeBtn: "2027 에라 카드 발급하기 →",
    progress: (n) => `${n} / ${QUESTIONS.length} 응답 완료`,
    placeholderStamp: "8개 신호 대기 중",
    placeholderTitle: "8개 질문에 답하면 2026 인생 결산 & 2027 에라 티켓이 즉시 인쇄됩니다.",
    placeholderSub: "인스타 스토리용 9:16 PNG, X/스레드용 16:9 PNG, 친구·연인과 비교하는 2인 듀오 에라 링크까지 브라우저에서 바로 생성됩니다.",
    gradeLabel: "2026 등급",
    lblOutgrew: "2026년에 졸업한 패턴",
    lblAdvantage: "2027년 압도적 무기",
    lblCut: "2027 1분기 냉정한 컷 1가지",
    lblPeak: "2027 돌파 피크 타이밍",
    axes: [
      { key: "wealth", label: "재물 모멘텀" },
      { key: "aura", label: "관계·매력 아우라" },
      { key: "execution", label: "실행·집중력" },
      { key: "velocity", label: "2027 돌파 속도" },
    ],
    dlStory: "↓ 9:16 스토리 PNG 저장",
    dlFeed: "↓ 16:9 피드 PNG 저장",
    copyDuo: "⚡ 2인 듀오 궁합 링크 복사",
    shareX: "↗ X(트위터)에 자랑하기",
    copiedDuo: "듀오 챌린지 링크가 복사되었습니다! 친구·연인에게 보내 2027 듀오 시너지를 확인하세요.",
    exportedPng: (fmt) => `${fmt} 아카이브 포스터가 저장되었습니다!`,
    duoBannerBadge: "2027 듀오 에라 챌린지 도착",
    duoBannerText: (d) => `${d.moniker}님 (${d.archetype.nameKo}, 2026 등급 ${d.survivalGrade})이 듀오 진단을 보냈습니다. 8문항을 완료해 2027 듀오 시너지를 확인하세요.`,
    upsellKicker: "사이버 위크 · CYBER40 40% 할인 자동 적용",
    upsellTitle: "1월 1일 전, 당신의 2027 에라를 시스템으로 고정하세요",
    upsellDesc: "결과 카드의 여운은 48시간이면 식습니다. 지금 바로 검증된 2027 플래너·운세·실행 키트로 숫자, 루틴, 현금흐름까지 고정하세요.",
    footerTitle: "QUIETSTACK LABS의 2027 바이럴 진단 시리즈",
    footerNote: "진단 결과는 브라우저에서 계산하며 사이트 이용 통계는 쿠키 없이 수집합니다. 회원가입은 필요 없습니다.",
  },
};

const params = new URLSearchParams(window.location.search);
let lang = params.get("lang") === "ko"
  ? "ko"
  : params.get("lang") === "en"
    ? "en"
    : (navigator.language || "").toLowerCase().startsWith("ko")
      ? "ko"
      : "en";

const duoPartner = decodeDuoPayload(params.get("duo"));
const answers = {};
let lastResult = null;

const $ = (id) => document.getElementById(id);

function renderStaticCopy() {
  const t = COPY[lang];
  document.documentElement.lang = lang;
  $("editionMeta").textContent = t.editionMeta;
  $("heroKicker").textContent = t.heroKicker;
  $("heroTitle").innerHTML = t.heroTitle;
  $("heroSub").textContent = t.heroSub;
  $("stat1Label").textContent = t.stat1Label;
  $("stat2Label").textContent = t.stat2Label;
  $("stat3Label").textContent = t.stat3Label;
  $("stat3Val").textContent = t.stat3Val;
  $("sampleBtn").textContent = t.sampleBtn;
  $("monikerLabel").textContent = t.monikerLabel;
  $("wordLabel").textContent = t.wordLabel;
  $("decodeBtn").textContent = t.decodeBtn;
  $("placeholderStamp").textContent = t.placeholderStamp;
  $("placeholderTitle").textContent = t.placeholderTitle;
  $("placeholderSub").textContent = t.placeholderSub;
  $("resGradeLabel").textContent = t.gradeLabel;
  $("lblOutgrew").textContent = t.lblOutgrew;
  $("lblAdvantage").textContent = t.lblAdvantage;
  $("lblCut").textContent = t.lblCut;
  $("lblPeak").textContent = t.lblPeak;
  $("dlStoryBtn").textContent = t.dlStory;
  $("dlFeedBtn").textContent = t.dlFeed;
  $("copyDuoBtn").textContent = t.copyDuo;
  $("shareXBtn").textContent = t.shareX;
  $("upsellKicker").textContent = t.upsellKicker;
  $("upsellTitle").textContent = t.upsellTitle;
  $("upsellDesc").textContent = t.upsellDesc;
  $("footerTitle").textContent = t.footerTitle;
  $("footerNote").textContent = t.footerNote;

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  if (duoPartner) {
    $("duoBanner").classList.remove("hidden");
    $("duoBannerBadge").textContent = t.duoBannerBadge;
    $("duoBannerText").textContent = t.duoBannerText(duoPartner);
  }

  renderQuestions();
  renderCrossTools();
  renderCompanions(lastResult);
  updateProgress();
  if (lastResult) renderResult(lastResult);
}

function renderQuestions() {
  const container = $("questionsContainer");
  container.innerHTML = "";
  for (const q of QUESTIONS) {
    const card = document.createElement("article");
    const picked = answers[q.id];
    card.className = `q-card${picked ? " answered" : ""}`;
    card.innerHTML = `
      <div class="q-meta">
        <span class="q-section">${lang === "ko" ? q.sectionKo : q.sectionEn}</span>
        <span class="q-check">${picked ? "✓" : "—"}</span>
      </div>
      <h2 class="q-prompt">${lang === "ko" ? q.promptKo : q.promptEn}</h2>
      <div class="opts"></div>
    `;
    const optsEl = card.querySelector(".opts");
    for (const opt of q.options) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `opt-btn${picked === opt.key ? " selected" : ""}`;
      btn.innerHTML = `<span class="opt-key">${opt.key}</span><span>${lang === "ko" ? opt.labelKo : opt.labelEn}</span>`;
      btn.addEventListener("click", () => {
        answers[q.id] = opt.key;
        renderQuestions();
        updateProgress();
        if (Object.keys(answers).length === QUESTIONS.length) {
          runDecode(false);
        }
      });
      optsEl.appendChild(btn);
    }
    container.appendChild(card);
  }
}

function updateProgress() {
  const count = Object.keys(answers).length;
  $("progressCopy").textContent = COPY[lang].progress(count);
  $("decodeBtn").disabled = count < QUESTIONS.length;
  $("specimenFill").style.width = `${Math.round((count / QUESTIONS.length) * 100)}%`;
  const handle = ($("monikerInput").value || "").trim();
  $("ticketHandle").textContent = (handle || "ANONYMOUS").toUpperCase();
}

function runDecode(scrollToTicket = true) {
  const meta = {
    moniker: $("monikerInput").value,
    word: $("wordInput").value,
  };
  lastResult = computeResult(answers, meta);
  renderResult(lastResult);
  renderCompanions(lastResult);
  if (scrollToTicket && window.innerWidth < 920) {
    $("ticketBox").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderResult(res) {
  const t = COPY[lang];
  const arch = res.archetype;
  $("placeholderView").classList.add("hidden");
  $("resultView").classList.remove("hidden");

  $("ticketSerial").textContent = `${res.serial} · ${arch.code}`;
  $("ticketHandle").textContent = res.word ? `${res.moniker.toUpperCase()} · ${res.word.toUpperCase()}` : res.moniker.toUpperCase();
  $("resRarity").textContent = `${arch.code} · ${arch.rarity}`;
  $("resName").textContent = lang === "ko" ? arch.nameKo : arch.nameEn;
  $("resTagline").textContent = lang === "ko" ? arch.taglineKo : arch.taglineEn;
  $("resGrade").textContent = res.survivalGrade;
  $("resScore").textContent = `${res.survivalScore}/100`;
  $("resOutgrew").textContent = lang === "ko" ? arch.outgrewKo : arch.outgrewEn;
  $("resAdvantage").textContent = lang === "ko" ? arch.advantageKo : arch.advantageEn;
  $("resCut").textContent = lang === "ko" ? arch.cutKo : arch.cutEn;
  $("resPeak").textContent = lang === "ko" ? arch.peakMonthKo : arch.peakMonthEn;

  const axesGrid = $("axesGrid");
  axesGrid.innerHTML = "";
  let topKey = "wealth";
  for (const ax of t.axes) {
    if (res.scores[ax.key] > res.scores[topKey]) topKey = ax.key;
  }
  for (const ax of t.axes) {
    const val = res.scores[ax.key];
    const row = document.createElement("div");
    row.className = "axis-item";
    row.innerHTML = `
      <div class="axis-head">
        <span>${ax.label}</span>
        <span>${val}/100</span>
      </div>
      <div class="axis-track">
        <div class="axis-bar${ax.key === topKey ? " accent" : ""}" style="width:${val}%"></div>
      </div>
    `;
    axesGrid.appendChild(row);
  }

  // Duo synergy if partner link was present
  const duoBox = $("duoResultBox");
  if (duoPartner) {
    const syn = computeDuoSynergy(res, duoPartner);
    duoBox.classList.remove("hidden");
    $("duoTierLabel").textContent = `${lang === "ko" ? syn.tierKo : syn.tierEn} · ${res.moniker} × ${duoPartner.moniker}`;
    $("duoScoreLabel").textContent = `${syn.score}%`;
    $("duoNoteText").textContent = lang === "ko" ? syn.noteKo : syn.noteEn;
  } else {
    duoBox.classList.add("hidden");
  }

  // X share link
  const shareText = lang === "ko"
    ? `내 2026 인생 결산 등급은 ${res.survivalGrade}(${res.survivalScore}점), 2027 메인 캐릭터는 [${arch.nameKo} · ${arch.rarity}] ✨ 35초 만에 내 2027 에라 카드 뽑기:`
    : `My 2026 Life Wrapped grade is ${res.survivalGrade} (${res.survivalScore}/100) — entering my [${arch.nameEn} · ${arch.rarity}] era in 2027. Print your 35-second EraCard:`;
  const duoUrl = `${CONFIG.siteUrl}?duo=${encodeDuoPayload(res)}`;
  $("shareXBtn").href = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(duoUrl)}`;
}

function renderCompanions(res) {
  const recommendedKey = res?.archetype?.bundleKey || "planner";
  const rec = CONFIG.liveBundles[recommendedKey] || CONFIG.liveBundles.planner;
  const primary = $("primaryCta");

  if (CONFIG.kitLive) {
    primary.href = CONFIG.dedicatedKitUrl;
    primary.textContent = lang === "ko"
      ? `ERACARD 2027 풀 리셋 키트 받기 ($7.20 · CYBER40 적용) →`
      : `GET ERACARD 2027 FULL RESET KIT ($7.20 WITH CYBER40) →`;
  } else {
    primary.href = rec.url;
    primary.textContent = lang === "ko"
      ? `내 에라 추천 키트 즉시 받기: ${rec.nameKo} (${rec.salePrice}) →`
      : `GET YOUR MATCHED 2027 KIT: ${rec.nameEn} (${rec.salePrice}) →`;
  }

  const grid = $("companionGrid");
  grid.innerHTML = "";
  for (const [k, b] of Object.entries(CONFIG.liveBundles)) {
    const a = document.createElement("a");
    a.className = "companion-link";
    a.href = b.url;
    a.dataset.umamiEvent = "gumroad-click";
    a.target = "_blank";
    a.rel = "noopener";
    const star = k === recommendedKey ? "★ " : "";
    a.innerHTML = `
      <span>${star}${lang === "ko" ? b.nameKo : b.nameEn}</span>
      <span class="price-tag">${b.salePrice} <s>${b.price}</s></span>
    `;
    grid.appendChild(a);
  }
}

function renderCrossTools() {
  const box = $("crossLinks");
  box.innerHTML = "";
  for (const tool of CONFIG.crossTools) {
    const a = document.createElement("a");
    a.className = "cross-pill";
    a.href = tool.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = lang === "ko" ? tool.labelKo : tool.labelEn;
    box.appendChild(a);
  }
  const hub = document.createElement("a");
  hub.className = "cross-pill";
  hub.href = CONFIG.hubUrl;
  hub.target = "_blank";
  hub.rel = "noopener";
  hub.textContent = lang === "ko" ? "QuietStack 전체 도구 허브 →" : "All QuietStack Tools →";
  box.appendChild(hub);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(/\s+/);
  let line = "";
  let lines = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      line = words[i];
      lines++;
      if (lines >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, y + lines * lineHeight);
  return y + (lines + 1) * lineHeight;
}

function exportPoster(format) {
  if (!lastResult) return;
  const isStory = format === "9:16";
  const W = isStory ? 1080 : 1600;
  const H = isStory ? 1920 : 900;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const arch = lastResult.archetype;
  const t = COPY[lang];

  // Archival paper base
  ctx.fillStyle = "#F6F1E7";
  ctx.fillRect(0, 0, W, H);

  // Subtle dot grid
  ctx.fillStyle = "rgba(20,19,17,0.06)";
  for (let gx = 28; gx < W; gx += 32) {
    for (let gy = 28; gy < H; gy += 32) {
      ctx.fillRect(gx, gy, 2, 2);
    }
  }

  // Outer editorial frame
  const pad = isStory ? 64 : 52;
  ctx.strokeStyle = "#141311";
  ctx.lineWidth = 4;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

  // Top dark header strip
  const headerH = isStory ? 110 : 86;
  ctx.fillStyle = "#141311";
  ctx.fillRect(pad, pad, W - pad * 2, headerH);

  ctx.fillStyle = "#F6F1E7";
  ctx.font = `700 ${isStory ? 26 : 22}px "JetBrains Mono", monospace`;
  ctx.fillText(`ERACARD 2027  //  ${lastResult.serial}`, pad + 34, pad + headerH * 0.62);
  ctx.textAlign = "right";
  ctx.fillText(lastResult.moniker.toUpperCase(), W - pad - 34, pad + headerH * 0.62);
  ctx.textAlign = "left";

  const x0 = pad + 44;
  const contentW = W - (pad + 44) * 2;

  if (isStory) {
    // 9:16 vertical archival poster
    let y = pad + headerH + 86;
    ctx.strokeStyle = "#D9381E";
    ctx.lineWidth = 3;
    ctx.strokeRect(x0, y - 34, 340, 48);
    ctx.fillStyle = "#D9381E";
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillText(`${arch.code} · ${arch.rarity}`, x0 + 18, y - 2);

    // Grade stamp top right
    ctx.strokeStyle = "#141311";
    ctx.lineWidth = 3;
    ctx.strokeRect(W - pad - 240, y - 42, 196, 174);
    ctx.fillStyle = "#787268";
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("2026 GRADE", W - pad - 142, y - 10);
    ctx.fillStyle = "#D9381E";
    ctx.font = '700 84px "Fraunces", Georgia, serif';
    ctx.fillText(lastResult.survivalGrade, W - pad - 142, y + 76);
    ctx.fillStyle = "#141311";
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`${lastResult.survivalScore}/100`, W - pad - 142, y + 114);
    ctx.textAlign = "left";

    y += 100;
    ctx.fillStyle = "#141311";
    ctx.font = '700 68px "Fraunces", "Noto Serif KR", Georgia, serif';
    y = wrapText(ctx, lang === "ko" ? arch.nameKo : arch.nameEn, x0, y, contentW - 220, 80, 2);

    y += 18;
    ctx.fillStyle = "#4C4841";
    ctx.font = '500 32px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    y = wrapText(ctx, lang === "ko" ? arch.taglineKo : arch.taglineEn, x0, y, contentW, 44, 2);

    y += 38;
    ctx.strokeStyle = "#141311";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(W - pad - 44, y);
    ctx.stroke();

    // 4 Axis bars
    y += 58;
    for (const ax of t.axes) {
      const val = lastResult.scores[ax.key];
      ctx.fillStyle = "#141311";
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillText(ax.label, x0, y);
      ctx.textAlign = "right";
      ctx.fillText(`${val}/100`, W - pad - 44, y);
      ctx.textAlign = "left";

      ctx.fillStyle = "#ECE4D4";
      ctx.fillRect(x0, y + 14, contentW, 24);
      ctx.fillStyle = val >= 82 ? "#D9381E" : "#141311";
      ctx.fillRect(x0, y + 14, (contentW * val) / 100, 24);
      ctx.strokeStyle = "#141311";
      ctx.lineWidth = 2;
      ctx.strokeRect(x0, y + 14, contentW, 24);
      y += 88;
    }

    // Receipt takeaways
    y += 24;
    const rows = [
      [t.lblOutgrew, lang === "ko" ? arch.outgrewKo : arch.outgrewEn],
      [t.lblAdvantage, lang === "ko" ? arch.advantageKo : arch.advantageEn],
      [t.lblCut, lang === "ko" ? arch.cutKo : arch.cutEn],
    ];
    for (const [k, v] of rows) {
      ctx.fillStyle = "#D9381E";
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText(k, x0, y);
      y += 36;
      ctx.fillStyle = "#141311";
      ctx.font = '600 27px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
      y = wrapText(ctx, v, x0, y, contentW, 38, 3);
      y += 32;
    }

    // Breakthrough month chip
    ctx.fillStyle = "#141311";
    ctx.fillRect(x0, y, 420, 60);
    ctx.fillStyle = "#F6F1E7";
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillText(`PEAK: ${lang === "ko" ? arch.peakMonthKo : arch.peakMonthEn}`, x0 + 22, y + 38);

    // Footer attribution
    ctx.fillStyle = "#4C4841";
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText("quietstack-labs.github.io/eracard-2027", x0, H - pad - 34);
  } else {
    // 16:9 horizontal editorial card
    const leftW = 860;
    let y = pad + headerH + 74;

    ctx.strokeStyle = "#D9381E";
    ctx.lineWidth = 3;
    ctx.strokeRect(x0, y - 32, 290, 44);
    ctx.fillStyle = "#D9381E";
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(`${arch.code} · ${arch.rarity}`, x0 + 16, y - 3);

    y += 74;
    ctx.fillStyle = "#141311";
    ctx.font = '700 58px "Fraunces", "Noto Serif KR", Georgia, serif';
    y = wrapText(ctx, lang === "ko" ? arch.nameKo : arch.nameEn, x0, y, leftW - 40, 68, 2);

    y += 10;
    ctx.fillStyle = "#4C4841";
    ctx.font = '500 26px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    y = wrapText(ctx, lang === "ko" ? arch.taglineKo : arch.taglineEn, x0, y, leftW - 40, 36, 2);

    y += 34;
    ctx.fillStyle = "#D9381E";
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText(t.lblAdvantage, x0, y);
    y += 30;
    ctx.fillStyle = "#141311";
    ctx.font = '600 22px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    y = wrapText(ctx, lang === "ko" ? arch.advantageKo : arch.advantageEn, x0, y, leftW - 40, 32, 2);

    y += 24;
    ctx.fillStyle = "#D9381E";
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText(t.lblCut, x0, y);
    y += 30;
    ctx.fillStyle = "#141311";
    ctx.font = '600 22px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    wrapText(ctx, lang === "ko" ? arch.cutKo : arch.cutEn, x0, y, leftW - 40, 32, 2);

    // Right column on 16:9
    const rx = x0 + leftW + 20;
    const rw = W - pad - 44 - rx;
    ctx.strokeStyle = "#141311";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx - 28, pad + headerH + 34);
    ctx.lineTo(rx - 28, H - pad - 72);
    ctx.stroke();

    let ry = pad + headerH + 54;
    ctx.fillStyle = "#141311";
    ctx.fillRect(rx, ry, rw, 122);
    ctx.fillStyle = "#F6F1E7";
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText("2026 SURVIVAL GRADE", rx + 24, ry + 34);
    ctx.fillStyle = "#FB923C";
    ctx.font = '700 62px "Fraunces", Georgia, serif';
    ctx.fillText(lastResult.survivalGrade, rx + 24, ry + 100);
    ctx.fillStyle = "#F6F1E7";
    ctx.textAlign = "right";
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText(`${lastResult.survivalScore}/100`, rx + rw - 24, ry + 92);
    ctx.textAlign = "left";

    ry += 174;
    for (const ax of t.axes) {
      const val = lastResult.scores[ax.key];
      ctx.fillStyle = "#141311";
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillText(ax.label, rx, ry);
      ctx.textAlign = "right";
      ctx.fillText(`${val}`, rx + rw, ry);
      ctx.textAlign = "left";

      ctx.fillStyle = "#ECE4D4";
      ctx.fillRect(rx, ry + 12, rw, 20);
      ctx.fillStyle = val >= 82 ? "#D9381E" : "#141311";
      ctx.fillRect(rx, ry + 12, (rw * val) / 100, 20);
      ctx.strokeStyle = "#141311";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx, ry + 12, rw, 20);
      ry += 78;
    }

    ctx.fillStyle = "#4C4841";
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText(`PEAK: ${lang === "ko" ? arch.peakMonthKo : arch.peakMonthEn}   ·   quietstack-labs.github.io/eracard-2027`, x0, H - pad - 24);
  }

  const link = document.createElement("a");
  link.download = `eracard-2027-${arch.id}-${isStory ? "9x16" : "16x9"}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  $("shareToast").textContent = COPY[lang].exportedPng(format);
}

// Event bindings
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    lang = btn.dataset.lang;
    
$("shareThreadsBtn")?.addEventListener("click", () => {
  if (!lastResult) runDecode(true);
  const arch = lastResult.archetype;
  const duoUrl = `${CONFIG.siteUrl}?duo=${encodeDuoPayload(lastResult)}`;
  const name = lang === "ko" ? arch.nameKo : arch.nameEn;
  const text = lang === "ko"
    ? `내 2027 메인 캐릭터 Era: ${name} ✨ 30초 무료 진단 + 듀오 시너지 비교:`
    : `My 2027 Main Character Era: ${name} ✨ Free 30s decode + Duo Era synergy test:`;
  const intent = `https://www.threads.net/intent/post?text=${encodeURIComponent(text + "\n" + duoUrl)}`;
  window.open(intent, "_blank", "noopener");
});

renderStaticCopy();
  });
});

$("monikerInput").addEventListener("input", () => {
  updateProgress();
  if (lastResult) runDecode(false);
});
$("wordInput").addEventListener("input", () => {
  if (lastResult) runDecode(false);
});

$("decodeBtn").addEventListener("click", () => runDecode(true));

$("sampleBtn").addEventListener("click", () => {
  const sample = { q1: "a", q2: "d", q3: "d", q4: "d", q5: "d", q6: "a", q7: "c", q8: "a" };
  Object.assign(answers, sample);
  if (!$("monikerInput").value) $("monikerInput").value = lang === "ko" ? "@MAIN_2027" : "@MAIN_2027";
  renderQuestions();
  updateProgress();
  runDecode(true);
});

$("dlStoryBtn").addEventListener("click", () => exportPoster("9:16"));
$("dlFeedBtn").addEventListener("click", () => exportPoster("16:9"));

$("copyDuoBtn").addEventListener("click", async () => {
  if (!lastResult) return;
  const duoUrl = `${CONFIG.siteUrl}?duo=${encodeDuoPayload(lastResult)}`;
  try {
    await navigator.clipboard.writeText(duoUrl);
    $("shareToast").textContent = COPY[lang].copiedDuo;
  } catch {
    $("shareToast").textContent = duoUrl;
  }
});

renderStaticCopy();
