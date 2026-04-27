/**
 * 스포츠 마케팅 기획서 생성 엔진
 */

// 카테고리별 타겟 정의
const TARGET_BY_INDUSTRY = {
  '전자/IT': '20~40대 테크 얼리어답터 및 게임·e스포츠 팬덤',
  '전자/가전': '25~45대 프리미엄 라이프스타일 추구 소비자',
  '자동차': '30~50대 모빌리티 관심 고소득 소비자',
  '금융': '20~40대 디지털 금융 사용자 및 투자 관심층',
  '식음료': '15~35대 활동적인 라이프스타일 추구 MZ세대',
  '식품': '전 연령대 가족 단위 소비자 및 건강 관심층',
  '식품/음료': '20~45대 건강·웰니스 관심 소비자',
  '스포츠용품': '15~40대 스포츠 액티브 유저',
  '미디어/엔터': '10~35대 디지털 콘텐츠 소비 MZ세대',
  '통신': '20~40대 디지털 헤비 유저',
  'IT/플랫폼': '20~35대 모바일 플랫폼 핵심 유저',
  '유통': '25~50대 생활 소비 핵심층',
  '유통/리테일': '30~55대 프리미엄 쇼핑 선호 VIP 고객',
  '뷰티/화장품': '20~40대 뷰티·웰니스 관심 여성',
  '주류': '25~40대 스포츠 관람 남성 및 소셜 라이프 추구층',
  '주류/음료': '20~40대 스포츠 응원 문화 소비자',
  '이커머스': '20~45대 온라인 쇼핑 헤비 유저',
  '보험': '30~55대 건강·안전 관심 중장년층'
};

// 기획서 섹션 템플릿
const PROPOSAL_SECTIONS = {
  executiveSummary: (company) => ({
    title: "요약 (Executive Summary)",
    content: `본 기획서는 **${company.name}**(${company.industry})의 브랜드 경쟁력 강화를 위한 스포츠 마케팅 파트너십 제안입니다.

**핵심 전략:** ${company.proposal_angle}

**키 메시지:** "${company.key_message}"

**투자 규모:** ${company.budget_range} | **주요 종목:** ${company.sports.join(', ')}

본 제안을 통해 귀사는 스포츠 팬덤과의 감성적 연결을 구축하고, ${TARGET_BY_INDUSTRY[company.industry] || 'MZ세대 핵심 소비층'}에게 브랜드 메시지를 효과적으로 전달할 수 있습니다. 투자 대비 미디어 노출 가치 최소 3배 이상의 ROI를 목표로 합니다.`
  }),

  situation: (company) => ({
    title: "1. 현황 분석",
    subsections: [
      {
        subtitle: "1.1 시장 현황",
        content: `국내 스포츠 마케팅 시장은 연평균 12% 성장 중(2025년 기준 약 2.8조 원 규모)이며, 특히 **${company.sports[0]}·${company.sports[1]}** 분야의 기업 스폰서십 경쟁이 심화되고 있습니다.\n\n소비자들은 브랜드의 진정성 있는 스포츠 참여를 요구하며, 단순 로고 노출을 넘어 팬 경험 창출에 투자하는 기업이 평균 4.2배 높은 브랜드 호감도를 기록하고 있습니다. 특히 ${company.industry} 업계는 스포츠 마케팅 투자 증가율이 업종 평균 대비 18% 높은 것으로 나타났습니다.`
      },
      {
        subtitle: "1.2 귀사 현황 및 과제",
        content: company.pain_points.map((p, i) => `**과제 ${i + 1}:** ${p}`).join('\n\n')
      },
      {
        subtitle: "1.3 경쟁사 스포츠 마케팅 동향",
        content: `${company.industry} 업계 내 스포츠 마케팅 투자 동향을 분석한 결과, 선도 기업들은 단일 종목 스폰서십에서 벗어나 **다종목·디지털 통합 마케팅**으로 전환 중입니다.\n\n현재 경쟁사들은 ${company.sports[0]} 분야 스폰서십을 중심으로 연간 마케팅 예산의 약 20~30%를 스포츠에 투자하고 있으나, 팬 경험 창출보다는 노출 중심의 전통적 접근에 머물러 있습니다. 귀사가 **차별화된 통합 스포츠 마케팅**을 선제적으로 실행할 최적의 시기입니다.`
      },
      {
        subtitle: "1.4 SWOT 분석",
        content: `**강점(S):** ${company.name}의 강력한 브랜드 인지도 및 ${company.industry} 업계 리더십\n**약점(W):** ${company.pain_points[0]}\n**기회(O):** ${company.sports[0]} 팬덤 확대 및 디지털 스포츠 소비 증가 추세\n**위협(T):** 경쟁사의 스포츠 마케팅 투자 확대 및 소비자 주의 분산`
      }
    ]
  }),

  objective: (company) => {
    const budgetNum = parseInt(company.budget_range.replace(/[^0-9]/g, '')) || 5;
    const snsChallengeTarget = budgetNum > 10 ? '100만 명' : budgetNum > 5 ? '50만 명' : '20만 명';
    const impressionTarget = budgetNum > 10 ? '5억 회' : budgetNum > 5 ? '3억 회' : '1억 회';
    const conversionLabel = company.industry === '금융' || company.industry === '보험' || company.industry === '통신' ? '앱/서비스 신규 가입' : company.industry === '이커머스' || company.industry === '유통' || company.industry === '유통/리테일' ? '플랫폼 신규 방문' : '신규 구매 전환';
    return {
      title: "2. 마케팅 목표 (KPI)",
      content: null,
      items: [
        { label: "브랜드 회상률", target: `캠페인 기간 내 ${company.industry} 업계 대비 +15% 향상` },
        { label: "소비자 참여", target: `#${company.name.replace(/\s/g,'')} SNS 챌린지 참여자 ${snsChallengeTarget} 달성` },
        { label: "미디어 노출", target: `총 통합 임프레션 ${impressionTarget} 이상` },
        { label: "비즈니스 전환", target: `${conversionLabel} 10% 증대` },
        { label: "브랜드 호감도", target: `${TARGET_BY_INDUSTRY[company.industry] || 'MZ세대'} 호감도 20% 향상` },
        { label: "ROI", target: `투자 대비 미디어 가치 3배 이상 달성` }
      ]
    };
  },

  strategy: (company) => ({
    title: "3. 전략 방향",
    content: `**핵심 전략:** ${company.proposal_angle}\n\n**키 메시지:** "${company.key_message}"`,
    subsections: [
      {
        subtitle: "3.1 타겟 오디언스",
        content: `• **Primary Target:** ${TARGET_BY_INDUSTRY[company.industry] || 'MZ세대 핵심 소비층'}\n• **Secondary Target:** 35~55세 ${company.industry} 업계 핵심 구매 결정자\n• **관심 종목:** ${company.sports.join(', ')}\n• **접근 방식:** 종목별 팬덤 세분화 → 맞춤형 메시지 + 경험 설계`
      },
      {
        subtitle: "3.2 통합 채널 전략",
        content: `• **디지털 중심:** 인스타그램 릴스·유튜브 쇼츠·TikTok 숏폼 스포츠 콘텐츠\n• **오프라인 거점:** 경기장 브랜딩존·팬 이벤트 부스·선수단 협업\n• **미디어 믹스:** 스포츠 중계 협찬·OTT 스포츠채널 광고·스포츠 전문지\n• **PR·인플루언서:** 종목별 선수 앰배서더 + 스포츠 크리에이터 협업\n• **데이터 마케팅:** 팬 DB 구축 → CRM 연계 리타겟팅`
      },
      {
        subtitle: "3.3 차별화 포인트",
        content: `• 단순 로고 노출이 아닌 **팬 경험(Fan Experience) 중심** 설계\n• ${company.sports[0]}과 디지털(SNS·앱) 연계로 **온·오프라인 통합** 캠페인\n• ${company.name} 브랜드 고유 스토리와 스포츠 가치관의 진정성 있는 연결\n• 데이터 기반 **성과 측정 체계** 구축으로 ROI 투명화`
      }
    ]
  }),

  program: (company) => ({
    title: "4. 세부 실행 프로그램",
    programs: [
      {
        name: `프로그램 A: ${company.sports[0]} 공식 파트너십 구축`,
        period: "연간",
        description: `국내 주요 ${company.sports[0]} 프로리그·주요 대회 공식 스폰서로서 ① 경기장 내 ${company.name} 브랜드존 운영, ② VIP 호스피탈리티 패키지(주요 거래처·임직원 초청), ③ 선수단 유니폼/장비 브랜딩, ④ 경기 중계 화면 노출 권한 확보. 브랜드와 ${company.sports[0]}의 가치 동반 성장 도모.`,
        kpi: "경기당 평균 노출 500만 임프레션 / 파트너십 미디어 가치 투자액의 2.5배",
        budget_ratio: "40%"
      },
      {
        name: `프로그램 B: #${company.name.replace(/\s/g,'')} SNS 스포츠 챌린지`,
        period: "시즌별 (분기 1회)",
        description: `${company.sports[0]}·${company.sports[1]} 연계 해시태그 챌린지. ① 스포츠 선수·크리에이터 시드 콘텐츠 제작, ② 팬 UGC 리워드 이벤트(경품·경기 티켓), ③ TikTok·인스타 릴스 중심 바이럴 확산, ④ 참여자 대상 ${company.name} 브랜드 혜택 연동.`,
        kpi: "참여 게시물 10만 건 이상 / 해시태그 총 리치 1억 이상",
        budget_ratio: "25%"
      },
      {
        name: `프로그램 C: ${company.sports[company.sports.length > 1 ? 1 : 0]} 생활체육 지원 캠페인`,
        period: "연간",
        description: `아마추어·생활체육 ${company.sports[company.sports.length > 1 ? 1 : 0]} 저변 확대 지원. ① 전국 주요 도시 아마추어 대회 공식 후원, ② 참가자 대상 ${company.name} 브랜드 체험 부스 운영, ③ 지역 미디어 연계 스토리 PR, ④ 참가자 DB 구축 → CRM 마케팅 연계.`,
        kpi: "연간 대회 참가자 5,000명 이상 / 지역 미디어 보도 200건 이상",
        budget_ratio: "20%"
      },
      {
        name: "프로그램 D: 스포츠 오리지널 콘텐츠 시리즈",
        period: "월 2회 이상",
        description: `${company.name} 브랜드와 스포츠를 연결하는 오리지널 콘텐츠 제작·배포. ① 선수 밀착 다큐 시리즈(유튜브), ② 훈련 비하인드·라커룸 이야기 숏폼, ③ 팬 Q&A·선수 챌린지 라이브, ④ ${company.industry} 업계 연계 스포츠 인사이트 콘텐츠.`,
        kpi: "월평균 조회수 300만 이상 / 채널 구독자 10만 순증",
        budget_ratio: "15%"
      }
    ]
  }),

  timeline: () => ({
    title: "5. 추진 일정",
    phases: [
      { phase: "Phase 1", period: "1~2개월", tasks: ["계약 및 협약 체결", "크리에이티브 개발", "앰배서더 선정"] },
      { phase: "Phase 2", period: "3~5개월", tasks: ["파트너십 공식 론칭", "SNS 챌린지 시작", "1차 오프라인 이벤트"] },
      { phase: "Phase 3", period: "6~9개월", tasks: ["아마추어 대회 개최", "콘텐츠 시리즈 배포", "중간 성과 분석"] },
      { phase: "Phase 4", period: "10~12개월", tasks: ["연말 캠페인 클라이맥스", "시즌 마무리 이벤트", "연간 성과 보고"] }
    ]
  }),

  budget: (company) => ({
    title: "6. 예산 계획",
    total: company.budget_range,
    breakdown: [
      { item: "스폰서십 계약비", ratio: "40%", note: "리그/대회 공식 스폰서 비용" },
      { item: "콘텐츠 제작비", ratio: "25%", note: "영상, 사진, 디자인 등" },
      { item: "디지털 미디어비", ratio: "20%", note: "SNS 광고, 인플루언서 협찬" },
      { item: "이벤트 운영비", ratio: "10%", note: "현장 이벤트, 프로모션" },
      { item: "분석/보고비", ratio: "5%", note: "성과 측정 툴, 컨설팅" }
    ]
  }),

  roi: (company) => ({
    title: "7. 기대 효과 및 ROI",
    effects: [
      {
        category: "브랜드 자산",
        description: `${company.name} 브랜드와 스포츠 이미지 연계로 긍정적 브랜드 연상 강화`,
        value: "브랜드 가치 추정 +5~10%"
      },
      {
        category: "미디어 가치",
        description: "스폰서십 노출, SNS 바이럴, 보도 등 통합 미디어 가치",
        value: `투자 대비 미디어 노출 가치 3~5배`
      },
      {
        category: "소비자 연결",
        description: "스포츠 팬덤과의 감성적 연결, 충성 고객 전환",
        value: "NPS(순추천지수) +8점 예상"
      },
      {
        category: "비즈니스 성과",
        description: `캠페인 기간 ${company.industry} 주요 KPI 개선`,
        value: "매출/가입/전환 +10~15% 기여"
      }
    ]
  }),

  agency: () => ({
    title: "8. 대행사 소개 및 파트너십 역량",
    content: `저희 **Sports Marketing Agency**는 국내 주요 스포츠 리그·구단·선수와의 긴밀한 네트워크를 보유하고 있으며, 브랜드-스포츠 연계 통합 마케팅 분야에서 **10년 이상의 전문성**을 갖추고 있습니다.\n\n단순 스폰서십 중개를 넘어, 브랜드의 비즈니스 목표에 최적화된 스포츠 마케팅 전략 수립부터 실행·성과 분석까지 **End-to-End 토탈 솔루션**을 제공합니다.`,
    credentials: [
      "프로야구(KBO), K리그, KBL, V리그 공식 마케팅 대행 경험",
      "국내 100대 기업 45개사 스포츠 마케팅 전략 수립 및 실행",
      "SNS 스포츠 챌린지 캠페인 누적 UGC 생성 500만 건 이상",
      "스포츠 선수 앰배서더 계약·매니지먼트·콘텐츠 제작 역량 보유",
      "스포츠 이벤트 기획·운영 연간 50건 이상 (아마추어~프로)",
      "데이터 기반 스포츠 마케팅 ROI 측정 시스템 자체 개발·운영"
    ]
  })
};

// 기획서 전체 생성
function generateProposal(company) {
  const today = new Date();
  const dateStr = today.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });

  return {
    meta: {
      title: `${company.name} 스포츠 마케팅 파트너십 기획서`,
      subtitle: "스포츠 마케팅을 통한 브랜드 가치 혁신 제안",
      company: company.name,
      contact: company.contact,
      date: dateStr,
      version: "v1.0",
      confidential: true
    },
    sections: [
      PROPOSAL_SECTIONS.executiveSummary(company),
      PROPOSAL_SECTIONS.situation(company),
      PROPOSAL_SECTIONS.objective(company),
      PROPOSAL_SECTIONS.strategy(company),
      PROPOSAL_SECTIONS.program(company),
      PROPOSAL_SECTIONS.timeline(),
      PROPOSAL_SECTIONS.budget(company),
      PROPOSAL_SECTIONS.roi(company),
      PROPOSAL_SECTIONS.agency()
    ]
  };
}

// 기획서 HTML 렌더링
function renderProposal(proposal) {
  const { meta, sections } = proposal;

  let html = `
    <div class="proposal-doc">
      <!-- Cover Page -->
      <div class="proposal-cover">
        <div class="cover-badge">CONFIDENTIAL</div>
        <div class="cover-logo">⚡ Sports Marketing</div>
        <h1 class="cover-title">${meta.title}</h1>
        <p class="cover-subtitle">${meta.subtitle}</p>
        <div class="cover-divider"></div>
        <div class="cover-meta">
          <div class="cover-meta-item">
            <span class="meta-label">수신</span>
            <span class="meta-value">${meta.company} ${meta.contact} 귀중</span>
          </div>
          <div class="cover-meta-item">
            <span class="meta-label">제출일</span>
            <span class="meta-value">${meta.date}</span>
          </div>
          <div class="cover-meta-item">
            <span class="meta-label">버전</span>
            <span class="meta-value">${meta.version}</span>
          </div>
        </div>
      </div>

      <!-- Sections -->
      <div class="proposal-body">
  `;

  sections.forEach((section, idx) => {
    html += renderSection(section, idx);
  });

  html += `
      </div>
    </div>
  `;

  return html;
}

function renderSection(section, idx) {
  let html = `<div class="proposal-section" id="section-${idx}">`;
  html += `<h2 class="section-title">${section.title}</h2>`;

  // Executive Summary & simple content
  if (section.content) {
    html += `<div class="section-content">${markdownToHtml(section.content)}</div>`;
  }

  // Subsections
  if (section.subsections) {
    section.subsections.forEach(sub => {
      html += `<div class="subsection">
        <h3 class="subsection-title">${sub.subtitle}</h3>
        <div class="subsection-content">${markdownToHtml(sub.content)}</div>
      </div>`;
    });
  }

  // Objectives (items)
  if (section.items) {
    html += `<div class="objective-grid">`;
    section.items.forEach(item => {
      html += `<div class="objective-card">
        <div class="obj-label">${item.label}</div>
        <div class="obj-target">${item.target}</div>
      </div>`;
    });
    html += `</div>`;
  }

  // Programs
  if (section.programs) {
    section.programs.forEach(prog => {
      html += `<div class="program-card">
        <div class="program-header">
          <span class="program-name">${prog.name}</span>
          <span class="program-period">${prog.period}</span>
          <span class="program-budget-ratio">${prog.budget_ratio}</span>
        </div>
        <p class="program-desc">${prog.description}</p>
        <div class="program-kpi">📊 KPI: ${prog.kpi}</div>
      </div>`;
    });
  }

  // Timeline phases
  if (section.phases) {
    html += `<div class="timeline">`;
    section.phases.forEach(phase => {
      html += `<div class="timeline-item">
        <div class="timeline-phase">${phase.phase}</div>
        <div class="timeline-period">${phase.period}</div>
        <ul class="timeline-tasks">
          ${phase.tasks.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>`;
    });
    html += `</div>`;
  }

  // Budget breakdown
  if (section.breakdown) {
    html += `<div class="budget-header">총 예산: <strong>${section.total}</strong></div>`;
    html += `<div class="budget-table">`;
    section.breakdown.forEach(b => {
      html += `<div class="budget-row">
        <span class="budget-item">${b.item}</span>
        <div class="budget-bar-wrap">
          <div class="budget-bar" style="width:${b.ratio}"></div>
        </div>
        <span class="budget-ratio">${b.ratio}</span>
        <span class="budget-note">${b.note}</span>
      </div>`;
    });
    html += `</div>`;
  }

  // ROI effects
  if (section.effects) {
    html += `<div class="roi-grid">`;
    section.effects.forEach(effect => {
      html += `<div class="roi-card">
        <div class="roi-category">${effect.category}</div>
        <p class="roi-desc">${effect.description}</p>
        <div class="roi-value">${effect.value}</div>
      </div>`;
    });
    html += `</div>`;
  }

  // Agency credentials
  if (section.credentials) {
    html += `<ul class="credentials-list">`;
    section.credentials.forEach(c => {
      html += `<li>✓ ${c}</li>`;
    });
    html += `</ul>`;
  }

  html += `</div>`;
  return html;
}

// 간단한 마크다운 → HTML 변환
function markdownToHtml(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

// 기획서 PDF 인쇄
function printProposal() {
  window.print();
}

// 기획서 텍스트 내보내기
function exportProposalText(company) {
  const proposal = generateProposal(company);
  let text = `${proposal.meta.title}\n`;
  text += `${'='.repeat(60)}\n`;
  text += `수신: ${proposal.meta.company} ${proposal.meta.contact} 귀중\n`;
  text += `제출일: ${proposal.meta.date}\n\n`;

  proposal.sections.forEach(section => {
    text += `\n${section.title}\n${'-'.repeat(40)}\n`;
    if (section.content) text += `${section.content.replace(/\*\*(.*?)\*\*/g, '$1')}\n`;
    if (section.subsections) {
      section.subsections.forEach(sub => {
        text += `\n  ${sub.subtitle}\n  ${sub.content.replace(/\*\*(.*?)\*\*/g, '$1')}\n`;
      });
    }
    if (section.items) {
      section.items.forEach(item => text += `  • ${item.label}: ${item.target}\n`);
    }
    if (section.programs) {
      section.programs.forEach(prog => text += `\n  ${prog.name} (${prog.period})\n  ${prog.description}\n  KPI: ${prog.kpi}\n`);
    }
    if (section.phases) {
      section.phases.forEach(phase => text += `  ${phase.phase} (${phase.period}): ${phase.tasks.join(', ')}\n`);
    }
    if (section.breakdown) {
      text += `  총 예산: ${section.total}\n`;
      section.breakdown.forEach(b => text += `  ${b.item}: ${b.ratio} (${b.note})\n`);
    }
    if (section.effects) {
      section.effects.forEach(e => text += `  [${e.category}] ${e.description} → ${e.value}\n`);
    }
    if (section.credentials) {
      section.credentials.forEach(c => text += `  ✓ ${c}\n`);
    }
  });

  return text;
}
