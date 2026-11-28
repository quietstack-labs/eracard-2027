// EraCard 2027 — Pure deterministic 2026 Life Wrapped & 2027 Era Decoder engine

export const QUESTIONS = [
  {
    id: "q1",
    sectionEn: "01 · 2026 PLOT TWIST",
    sectionKo: "01 · 2026 핵심 반전",
    promptEn: "How did 2026 actually hit you?",
    promptKo: "2026년은 당신에게 어떤 한 해였나요?",
    options: [
      { key: "a", labelEn: "Quiet rebuild behind closed doors", labelKo: "조용히 칼을 갈며 기반을 다시 짠 해", vec: { wealth: 7, aura: 4, execution: 10, velocity: 5 } },
      { key: "b", labelEn: "Chaos, unexpected detours & hard lessons", labelKo: "예상 밖의 변수와 뼈아픈 전환점이 많았던 해", vec: { wealth: 4, aura: 8, execution: 5, velocity: 10 } },
      { key: "c", labelEn: "Relentless grind that tested my ceiling", labelKo: "한계까지 몰아붙이며 버텨낸 고밀도 생존의 해", vec: { wealth: 10, aura: 5, execution: 9, velocity: 6 } },
      { key: "d", labelEn: "A sudden spark that changed my standards", labelKo: "내 기준을 완전히 바꿔놓은 결정적 각성의 해", vec: { wealth: 6, aura: 10, execution: 6, velocity: 9 } },
    ],
  },
  {
    id: "q2",
    sectionEn: "02 · WEALTH & LEVERAGE",
    sectionKo: "02 · 재물과 레버리지",
    promptEn: "Your honest 2026 money trajectory:",
    promptKo: "2026년 나의 돈·수익 흐름을 솔직하게 요약하면?",
    options: [
      { key: "a", labelEn: "Steady paycheck, ready to break the cap", labelKo: "안정적이지만 이제 상한선을 깨고 싶은 구간", vec: { wealth: 8, aura: 5, execution: 8, velocity: 6 } },
      { key: "b", labelEn: "Rebuilding cash reserves with discipline", labelKo: "지출을 잠그고 현금 체력을 다시 쌓은 구간", vec: { wealth: 9, aura: 4, execution: 10, velocity: 4 } },
      { key: "c", labelEn: "Wild swings — learned where real leverage lives", labelKo: "변동성은 컸지만 진짜 돈 되는 구조를 깨달은 구간", vec: { wealth: 7, aura: 7, execution: 5, velocity: 10 } },
      { key: "d", labelEn: "Testing new income bets & side assets", labelKo: "새로운 수익 파이프라인과 부업을 실험한 구간", vec: { wealth: 10, aura: 8, execution: 7, velocity: 9 } },
    ],
  },
  {
    id: "q3",
    sectionEn: "03 · INNER CIRCLE",
    sectionKo: "03 · 관계와 아우라",
    promptEn: "What shifted most in your relationships?",
    promptKo: "2026년 인간관계·연애에서 가장 크게 달라진 점은?",
    options: [
      { key: "a", labelEn: "Cut draining ties; smaller, sharper circle", labelKo: "에너지를 빼앗는 관계를 정리하고 소수 정예로 압축", vec: { wealth: 7, aura: 7, execution: 9, velocity: 6 } },
      { key: "b", labelEn: "Craving high-voltage chemistry & new rooms", labelKo: "강렬한 케미와 더 큰 무대의 사람들을 원하게 됨", vec: { wealth: 5, aura: 10, execution: 5, velocity: 10 } },
      { key: "c", labelEn: "Protected my peace and stopped over-explaining", labelKo: "구구절절 해명하지 않고 내 평온과 경계를 지킴", vec: { wealth: 8, aura: 9, execution: 8, velocity: 5 } },
      { key: "d", labelEn: "Found allies who match my ambition", labelKo: "내 야망과 속도에 맞는 파트너·동료의 중요성을 체감", vec: { wealth: 9, aura: 9, execution: 7, velocity: 8 } },
    ],
  },
  {
    id: "q4",
    sectionEn: "04 · ENERGY SYSTEM",
    sectionKo: "04 · 에너지와 집중력",
    promptEn: "Current state of your nervous system:",
    promptKo: "지금 내 체력·멘탈 컨디션에 가장 가까운 것은?",
    options: [
      { key: "a", labelEn: "Over-stimulated — hungry for a ruthless reset", labelKo: "과자극·피로 누적 상태, 과감한 리셋이 절실함", vec: { wealth: 5, aura: 6, execution: 4, velocity: 9 } },
      { key: "b", labelEn: "Locked-in routines, quietly compounding", labelKo: "루틴이 잡혀 조용하지만 단단하게 누적되는 중", vec: { wealth: 9, aura: 6, execution: 10, velocity: 5 } },
      { key: "c", labelEn: "Restless creative fire waiting for one big bet", labelKo: "큰 한 방을 터뜨리고 싶어 근질거리는 에너지", vec: { wealth: 7, aura: 9, execution: 6, velocity: 10 } },
      { key: "d", labelEn: "Calm, detached, and dangerously focused", labelKo: "감정 기복은 줄고 차갑고 날카롭게 집중된 상태", vec: { wealth: 10, aura: 8, execution: 9, velocity: 7 } },
    ],
  },
  {
    id: "q5",
    sectionEn: "05 · THE 2026 DRAG",
    sectionKo: "05 · 2026년의 발목",
    promptEn: "Which habit cost you the most in 2026?",
    promptKo: "2026년 당신의 시간·기회를 가장 많이 갉아먹은 습관은?",
    options: [
      { key: "a", labelEn: "Over-planning before shipping the first version", labelKo: "완벽하게 준비하려다 실행 타이밍을 미룬 것", vec: { wealth: 6, aura: 5, execution: 9, velocity: 4 } },
      { key: "b", labelEn: "Saying yes to people who never earned access", labelKo: "거절하지 못해 남의 우선순위에 내 시간을 쓴 것", vec: { wealth: 5, aura: 9, execution: 6, velocity: 7 } },
      { key: "c", labelEn: "Chasing too many shiny ideas at once", labelKo: "재미있는 아이디어가 많아 한 곳에 끝까지 못 꽂은 것", vec: { wealth: 6, aura: 8, execution: 4, velocity: 10 } },
      { key: "d", labelEn: "Playing safe when the upside was asymmetric", labelKo: "더 크게 베팅할 수 있었는데 안전하게만 움직인 것", vec: { wealth: 10, aura: 6, execution: 8, velocity: 8 } },
    ],
  },
  {
    id: "q6",
    sectionEn: "06 · 2027 OBSESSION",
    sectionKo: "06 · 2027 비밀 목표",
    promptEn: "If 2027 could hand you ONE undeniable win:",
    promptKo: "2027년에 단 하나의 압도적 성과를 얻는다면?",
    options: [
      { key: "a", labelEn: "Unshakeable wealth & cash-flow autonomy", labelKo: "누구 눈치도 보지 않는 압도적 현금흐름과 자산 점프", vec: { wealth: 10, aura: 5, execution: 9, velocity: 7 } },
      { key: "b", labelEn: "Total glow-up — presence, magnetism & love", labelKo: "분위기·외모·연애까지 완전히 새로 태어나는 글로우업", vec: { wealth: 5, aura: 10, execution: 6, velocity: 8 } },
      { key: "c", labelEn: "Location freedom & owning my entire calendar", labelKo: "장소와 시간의 제약 없이 내 캘린더를 100% 소유", vec: { wealth: 8, aura: 7, execution: 6, velocity: 10 } },
      { key: "d", labelEn: "Shipping a flagship work people can't ignore", labelKo: "세상이 무시할 수 없는 내 대표작·브랜드 완성", vec: { wealth: 8, aura: 8, execution: 10, velocity: 9 } },
    ],
  },
  {
    id: "q7",
    sectionEn: "07 · DECISION TEMPO",
    sectionKo: "07 · 의사결정 스타일",
    promptEn: "How do you actually make your best moves?",
    promptKo: "인생에서 가장 잘 풀렸던 선택들은 보통 어떻게 했나요?",
    options: [
      { key: "a", labelEn: "Three moves ahead like a quiet chess board", labelKo: "남들 모르게 세 수 앞까지 계산하고 움직였을 때", vec: { wealth: 9, aura: 5, execution: 10, velocity: 5 } },
      { key: "b", labelEn: "Gut instinct + moving faster than the crowd", labelKo: "직감이 왔을 때 남들보다 반 박자 먼저 질렀을 때", vec: { wealth: 6, aura: 8, execution: 5, velocity: 10 } },
      { key: "c", labelEn: "Ruthless elimination of everything non-essential", labelKo: "군더더기를 가차 없이 쳐내고 본질 하나만 남겼을 때", vec: { wealth: 10, aura: 6, execution: 9, velocity: 7 } },
      { key: "d", labelEn: "Turning rooms and conversations into momentum", labelKo: "사람·스토리·분위기를 내 편으로 끌어들였을 때", vec: { wealth: 7, aura: 10, execution: 6, velocity: 9 } },
    ],
  },
  {
    id: "q8",
    sectionEn: "08 · MAIN CHARACTER FUEL",
    sectionKo: "08 · 주인공 연료",
    promptEn: "Pick the exact soundtrack of your 2027 era:",
    promptKo: "2027년 나의 메인 캐릭터 에라를 한 줄로 정의하면?",
    options: [
      { key: "a", labelEn: "Zero noise. Private life. Loud bank account.", labelKo: "소음은 제로, 사생활은 비밀, 결과와 계좌만 시끄럽게", vec: { wealth: 10, aura: 5, execution: 10, velocity: 6 } },
      { key: "b", labelEn: "Unapologetic reinvention — they won't recognize me", labelKo: "아무도 예전의 나로 못 알아볼 만큼의 완전한 재탄생", vec: { wealth: 6, aura: 10, execution: 6, velocity: 10 } },
      { key: "c", labelEn: "High-craft empire built on my own terms", labelKo: "내 기준과 미학으로 세우는 단단한 제국", vec: { wealth: 9, aura: 8, execution: 9, velocity: 7 } },
      { key: "d", labelEn: "Fast experiments, global stamps, asymmetric luck", labelKo: "빠른 실험, 국경 없는 무대, 비대칭적 행운의 수확", vec: { wealth: 8, aura: 8, execution: 5, velocity: 10 } },
    ],
  },
];

export const ARCHETYPES = [
  {
    id: "sovereign_architect",
    code: "ERA-01",
    rarity: "TOP 8%",
    bundleKey: "solopreneur",
    nameEn: "The Sovereign Architect",
    nameKo: "주권 설계자 에라",
    taglineEn: "Private moves. Permanent leverage.",
    taglineKo: "조용한 설계, 영구적인 레버리지.",
    outgrewEn: "Trading hours for approval in rooms you already outgrew",
    outgrewKo: "이미 수준이 맞지 않는 자리에서 인정받으려 시간을 쓰던 패턴",
    advantageEn: "Systems thinking + cold execution — you turn chaos into owned assets.",
    advantageKo: "시스템 사고와 냉정한 실행력 — 혼돈을 곧장 내 자산 구조로 바꿉니다.",
    cutEn: "Drop 2 low-ROI obligations before January 15 and protect 3 deep-work mornings/week.",
    cutKo: "1월 15일 전 저효율 의무 2건을 정리하고 주 3회 오전 딥워크 블록을 잠그세요.",
    peakMonthEn: "APRIL 2027",
    peakMonthKo: "2027년 4월",
    palette: { accent: "#D9381E", secondary: "#141311" },
  },
  {
    id: "quiet_compounder",
    code: "ERA-02",
    rarity: "TOP 9%",
    bundleKey: "planner",
    nameEn: "The Quiet Compounder",
    nameKo: "침묵의 복리가 에라",
    taglineEn: "Invisible discipline. Inevitable numbers.",
    taglineKo: "보이지 않는 규율, 피할 수 없는 숫자.",
    outgrewEn: "Comparing your behind-the-scenes to loud overnight hype",
    outgrewKo: "요란한 단기 과장과 나의 탄탄한 빌드업 속도를 비교하던 불안",
    advantageEn: "Relentless consistency — by Q3 2027 your boring habits look like unfair luck.",
    advantageKo: "압도적 지속력 — 2027년 3분기쯤엔 당신의 꾸준함이 운처럼 보이기 시작합니다.",
    cutEn: "Mute 80% of reactive feeds; track only 3 weekly scoreboard numbers.",
    cutKo: "반응형 피드의 80%를 음소거하고 주간 핵심 지표 3개만 추적하세요.",
    peakMonthEn: "SEPTEMBER 2027",
    peakMonthKo: "2027년 9월",
    palette: { accent: "#1C4ED8", secondary: "#141311" },
  },
  {
    id: "iron_alchemist",
    code: "ERA-03",
    rarity: "TOP 7%",
    bundleKey: "planner",
    nameEn: "The Iron Alchemist",
    nameKo: "아이언 연금술사 에라",
    taglineEn: "Pressure turned directly into gold.",
    taglineKo: "2026년의 압력을 2027년의 황금으로.",
    outgrewEn: "Waiting for perfect mood or permission before raising your price",
    outgrewKo: "완벽한 컨디션이나 남의 허락을 기다리며 내 몸값을 낮추던 습관",
    advantageEn: "High pain tolerance + surgical focus — you monetize skills others quit learning.",
    advantageKo: "높은 내구성과 외과적 집중력 — 남들이 포기하는 지점에서 수익을 뽑아냅니다.",
    cutEn: "Stop discounting your time; renegotiate or exit 1 underpriced commitment in Q1.",
    cutKo: "시간 덤핑을 즉시 멈추고 1분기 내 저평가된 조건 1건을 재협상하거나 종료하세요.",
    peakMonthEn: "MARCH 2027",
    peakMonthKo: "2027년 3월",
    palette: { accent: "#B6892C", secondary: "#141311" },
  },
  {
    id: "midnight_strategist",
    code: "ERA-04",
    rarity: "TOP 10%",
    bundleKey: "fatecard",
    nameEn: "The Midnight Strategist",
    nameKo: "미드나잇 전략가 에라",
    taglineEn: "Unreadable aura. Exact timing.",
    taglineKo: "읽히지 않는 아우라, 정확한 타이밍.",
    outgrewEn: "Over-explaining your vision to people who only think in short sprints",
    outgrewKo: "단기 시야만 가진 사람들에게 내 큰 그림을 설명하느라 힘 빼던 날들",
    advantageEn: "Pattern recognition + composure — you enter deals right before the wave crests.",
    advantageKo: "패턴 감지와 침착함 — 파도가 정점을 찍기 직전 가장 유리한 자리에 섭니다.",
    cutEn: "Keep your next major move offline for 45 days until proof is already live.",
    cutKo: "다음 핵심 프로젝트는 실물이 뜰 때까지 45일간 침묵 모드로 밀어붙이세요.",
    peakMonthEn: "MAY 2027",
    peakMonthKo: "2027년 5월",
    palette: { accent: "#141311", secondary: "#D9381E" },
  },
  {
    id: "velvet_renegade",
    code: "ERA-05",
    rarity: "TOP 11%",
    bundleKey: "lovecode",
    nameEn: "The Velvet Renegade",
    nameKo: "벨벳 반역자 에라",
    taglineEn: "Soft boundaries deleted. Magnetic presence on.",
    taglineKo: "흐릿한 경계는 삭제, 자석 같은 존재감 가동.",
    outgrewEn: "Shrinking your taste and standards so mediocre rooms feel comfortable",
    outgrewKo: "주변이 불편해하지 않도록 내 취향과 기준을 스스로 낮추던 시절",
    advantageEn: "Rare aesthetic magnetism — the moment you raise your standards, better people appear.",
    advantageKo: "독보적 미감과 흡인력 — 기준을 올리는 순간 그에 맞는 사람과 기회가 붙습니다.",
    cutEn: "End 1 ambiguous situationship or energy leak before February 1.",
    cutKo: "2월 1일 전 애매한 관계·에너지 누수 채널 1곳을 깔끔하게 정리하세요.",
    peakMonthEn: "JUNE 2027",
    peakMonthKo: "2027년 6월",
    palette: { accent: "#BE123C", secondary: "#141311" },
  },
  {
    id: "electric_phoenix",
    code: "ERA-06",
    rarity: "TOP 12%",
    bundleKey: "fatecard",
    nameEn: "The Electric Phoenix",
    nameKo: "일렉트릭 피닉스 에라",
    taglineEn: "2026 burned the script. 2027 owns the stage.",
    taglineKo: "2026년이 낡은 각본을 태웠다. 2027년은 무대의 주인.",
    outgrewEn: "Clinging to a 2024 identity that no longer fits who you became",
    outgrewKo: "이미 달라진 지금의 나와 맞지 않는 과거의 정체성에 매달리던 관성",
    advantageEn: "Radical reinvention velocity — you pivot in weeks while peers debate for a year.",
    advantageKo: "압도적 재탄생 속도 — 남들이 1년 고민할 전환을 몇 주 만에 현실로 만듭니다.",
    cutEn: "Delete 1 legacy goal you no longer actually want and commit 100% to the bold pivot.",
    cutKo: "더 이상 진심으로 원하지 않는 낡은 목표 1개를 지우고 새 피벗에 올인하세요.",
    peakMonthEn: "FEBRUARY 2027",
    peakMonthKo: "2027년 2월",
    palette: { accent: "#D9381E", secondary: "#1C4ED8" },
  },
  {
    id: "golden_nomad",
    code: "ERA-07",
    rarity: "TOP 14%",
    bundleKey: "solopreneur",
    nameEn: "The Golden Nomad",
    nameKo: "골든 노마드 에라",
    taglineEn: "Borderless calendar. Asymmetric upside.",
    taglineKo: "국경 없는 캘린더, 비대칭적 상승 여력.",
    outgrewEn: "Treating one geography or single employer as your only safety net",
    outgrewKo: "하나의 직장·하나의 시장만을 유일한 안전망으로 여기던 고정관념",
    advantageEn: "Speed + optionality — you spot cross-market arbitrage before it becomes crowded.",
    advantageKo: "기동성과 선택권 — 시장이 붐비기 전 새로운 기회와 차익을 먼저 포착합니다.",
    cutEn: "Limit yourself to 2 active experiments at a time so one actually compounds into cash.",
    cutKo: "동시 진행 실험을 딱 2개로 제한해 하나를 확실한 현금 파이프라인으로 키우세요.",
    peakMonthEn: "JULY 2027",
    peakMonthKo: "2027년 7월",
    palette: { accent: "#B6892C", secondary: "#1C4ED8" },
  },
  {
    id: "magnetic_catalyst",
    code: "ERA-08",
    rarity: "TOP 13%",
    bundleKey: "lovecode",
    nameEn: "The Magnetic Catalyst",
    nameKo: "마그네틱 촉매자 에라",
    taglineEn: "Every room shifts when you walk in.",
    taglineKo: "당신이 들어서는 순간 판의 공기가 바뀐다.",
    outgrewEn: "Hiding your boldest point of view to stay politely invisible",
    outgrewKo: "무난하게 섞이기 위해 가장 날카로운 관점과 매력을 숨기던 습관",
    advantageEn: "High-trust charisma + momentum — people want to build, date, and bet with you.",
    advantageKo: "높은 신뢰의 카리스마와 추진력 — 사람들이 함께 일하고 베팅하고 싶어 합니다.",
    cutEn: "Publish or pitch 1 undeniable flagship proof every Friday for 8 straight weeks.",
    cutKo: "8주 연속 매주 금요일, 당신의 실력을 증명하는 공개 결과물 1건을 세상에 내놓으세요.",
    peakMonthEn: "MAY 2027",
    peakMonthKo: "2027년 5월",
    palette: { accent: "#1C4ED8", secondary: "#D9381E" },
  },
];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v)));

/**
 * Deterministic scoring & archetype resolver.
 * Uses 3 independent orthogonal binary axes derived from the 4 dimension scores
 * (Wealth vs Aura, Execution vs Velocity, plus High-Momentum / Contrast split)
 * so every single one of the 8 archetypes is naturally reachable and balanced.
 */
export function computeResult(answers, meta = {}) {
  const raw = { wealth: 0, aura: 0, execution: 0, velocity: 0 };
  const minRaw = { wealth: 0, aura: 0, execution: 0, velocity: 0 };
  const maxRaw = { wealth: 0, aura: 0, execution: 0, velocity: 0 };

  let answeredCount = 0;
  let hashAcc = 17;

  for (let i = 0; i < QUESTIONS.length; i++) {
    const q = QUESTIONS[i];
    const wVals = q.options.map((o) => o.vec.wealth);
    const aVals = q.options.map((o) => o.vec.aura);
    const eVals = q.options.map((o) => o.vec.execution);
    const vVals = q.options.map((o) => o.vec.velocity);

    minRaw.wealth += Math.min(...wVals);
    maxRaw.wealth += Math.max(...wVals);
    minRaw.aura += Math.min(...aVals);
    maxRaw.aura += Math.max(...aVals);
    minRaw.execution += Math.min(...eVals);
    maxRaw.execution += Math.max(...eVals);
    minRaw.velocity += Math.min(...vVals);
    maxRaw.velocity += Math.max(...vVals);

    const pickKey = answers?.[q.id] || "a";
    const optIdx = Math.max(0, q.options.findIndex((o) => o.key === pickKey));
    const opt = q.options[optIdx];
    if (answers?.[q.id]) answeredCount += 1;

    raw.wealth += opt.vec.wealth;
    raw.aura += opt.vec.aura;
    raw.execution += opt.vec.execution;
    raw.velocity += opt.vec.velocity;
    hashAcc = (hashAcc * 31 + (optIdx + 1) * (i + 3)) % 9973;
  }

  const norm = (val, lo, hi) => {
    const ratio = hi > lo ? (val - lo) / (hi - lo) : 0.5;
    return clamp(44 + ratio * 53, 42, 98);
  };

  const scores = {
    wealth: norm(raw.wealth, minRaw.wealth, maxRaw.wealth),
    aura: norm(raw.aura, minRaw.aura, maxRaw.aura),
    execution: norm(raw.execution, minRaw.execution, maxRaw.execution),
    velocity: norm(raw.velocity, minRaw.velocity, maxRaw.velocity),
  };

  // Orthogonal 3-bit archetype selection (guarantees all 8 archetypes reachable)
  const bitWealth = scores.wealth >= scores.aura ? 0 : 1;        // 0 = Wealth/Power led, 1 = Aura/Reinvention led
  const bitExec = scores.execution >= scores.velocity ? 0 : 1;   // 0 = Structured/Deep, 1 = Fast/Breakout
  const bitEdge = (scores.wealth + scores.execution) >= (scores.aura + scores.velocity)
    ? (scores.velocity >= 68 ? 1 : 0)
    : (scores.wealth >= 68 ? 1 : 0);

  // Map 3 bits (0..7) to the 8 curated archetypes
  const matrix = [
    "quiet_compounder",     // 000: Wealth + Exec + Steady
    "sovereign_architect",  // 001: Wealth + Exec + High Velocity
    "iron_alchemist",       // 010: Wealth + Velocity + Steady edge
    "golden_nomad",         // 011: Wealth + Velocity + High Velocity
    "midnight_strategist",  // 100: Aura + Exec + Composed
    "velvet_renegade",      // 101: Aura + Exec + Wealth/Edge
    "electric_phoenix",     // 110: Aura + Velocity + Reinvention
    "magnetic_catalyst",    // 111: Aura + Velocity + Wealth/Power
  ];

  const archIndex = (bitWealth << 2) | (bitExec << 1) | bitEdge;
  const archetype = ARCHETYPES.find((a) => a.id === matrix[archIndex]) || ARCHETYPES[0];

  const avg = (scores.wealth + scores.aura + scores.execution + scores.velocity) / 4;
  const survivalScore = clamp(avg * 0.72 + Math.max(scores.wealth, scores.aura, scores.execution, scores.velocity) * 0.28, 64, 97);

  let survivalGrade = "B+";
  if (survivalScore >= 91) survivalGrade = "S";
  else if (survivalScore >= 85) survivalGrade = "A+";
  else if (survivalScore >= 79) survivalGrade = "A";
  else if (survivalScore >= 73) survivalGrade = "A-";

  const monikerRaw = String(meta.moniker || "").trim().slice(0, 22);
  const moniker = monikerRaw || "ANONYMOUS";
  const wordRaw = String(meta.word || "").trim().slice(0, 18);
  const serial = `EC27-${String(1000 + (hashAcc % 9000))}`;

  return {
    serial,
    moniker,
    word: wordRaw,
    answeredCount,
    archetype,
    scores,
    survivalScore,
    survivalGrade,
  };
}

export function encodeDuoPayload(result) {
  const payload = {
    m: String(result.moniker || "FRIEND").slice(0, 18),
    a: result.archetype.id,
    s: [result.scores.wealth, result.scores.aura, result.scores.execution, result.scores.velocity],
    g: result.survivalGrade,
  };
  const json = JSON.stringify(payload);
  // UTF-8 safe base64url
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeDuoPayload(token) {
  if (!token || typeof token !== "string" || token.length > 400) return null;
  try {
    const b64 = token.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((token.length + 3) % 4);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed.a !== "string" || !Array.isArray(parsed.s) || parsed.s.length !== 4) return null;
    const arch = ARCHETYPES.find((x) => x.id === parsed.a);
    if (!arch) return null;
    const scores = {
      wealth: clamp(Number(parsed.s[0]) || 65, 40, 99),
      aura: clamp(Number(parsed.s[1]) || 65, 40, 99),
      execution: clamp(Number(parsed.s[2]) || 65, 40, 99),
      velocity: clamp(Number(parsed.s[3]) || 65, 40, 99),
    };
    return {
      moniker: String(parsed.m || "FRIEND").trim().slice(0, 18) || "FRIEND",
      archetype: arch,
      scores,
      survivalGrade: String(parsed.g || "A").slice(0, 2),
    };
  } catch {
    return null;
  }
}

export function computeDuoSynergy(mine, theirs) {
  if (!mine || !theirs) return null;
  const dw = Math.abs(mine.scores.wealth - theirs.scores.wealth);
  const da = Math.abs(mine.scores.aura - theirs.scores.aura);
  const de = Math.abs(mine.scores.execution - theirs.scores.execution);
  const dv = Math.abs(mine.scores.velocity - theirs.scores.velocity);

  // Complementary balance + shared ambition yields highest 2027 Duo rating
  const avgStrength = (
    mine.scores.wealth + theirs.scores.wealth +
    mine.scores.aura + theirs.scores.aura +
    mine.scores.execution + theirs.scores.execution +
    mine.scores.velocity + theirs.scores.velocity
  ) / 8;

  const complementBonus = ((dw + da + de + dv) / 4 >= 8 && (dw + da + de + dv) / 4 <= 26) ? 9 : 4;
  const synergyScore = clamp(avgStrength * 0.88 + complementBonus + (mine.archetype.id !== theirs.archetype.id ? 4 : 2), 71, 98);

  if (synergyScore >= 92) {
    return {
      score: synergyScore,
      tierEn: "2027 POWER SYNDICATE",
      tierKo: "2027 파워 신디케이트",
      noteEn: "Rare high-leverage pairing: one builds the moat while the other accelerates the room.",
      noteKo: "희귀한 고레버리지 조합: 한 사람이 판을 설계하면 다른 한 사람이 폭발력을 만듭니다.",
    };
  }
  if (synergyScore >= 85) {
    return {
      score: synergyScore,
      tierEn: "ELECTRIC CO-CONSPIRATORS",
      tierKo: "일렉트릭 공범 케미",
      noteEn: "High momentum duo — set one shared Q1 2027 milestone and hold each other ruthless.",
      noteKo: "속도감 최상 조합 — 2027년 1분기 공동 목표 1개만 정해 서로 페이스메이커가 되세요.",
    };
  }
  if (synergyScore >= 78) {
    return {
      score: synergyScore,
      tierEn: "QUIET EMPIRE ALLIES",
      tierKo: "침묵의 제국 동맹",
      noteEn: "Grounded, loyal synergy. You thrive when trading honest monthly check-ins instead of small talk.",
      noteKo: "단단하고 신뢰감 높은 시너지. 잡담보다 월 1회 솔직한 점검 미팅 때 가장 강해집니다.",
    };
  }
  return {
    score: synergyScore,
    tierEn: "CREATIVE FRICTION SPARK",
    tierKo: "창조적 마찰 스파크",
    noteEn: "Different tempos create unexpected breakthroughs — respect each other's bandwidth.",
    noteKo: "서로 다른 리듬이 의외의 돌파구를 만듭니다 — 각자의 속도를 존중할 때 빛납니다.",
  };
}
