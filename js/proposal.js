/**
 * 스포츠 마케팅 기획서 생성 엔진
 */

// 기획서 섹션 템플릿
const PROPOSAL_SECTIONS = {
  executiveSummary: (company) => ({
    title: "요약 (Executive Summary)",
    content: `본 기획서는 **${company.name}**(${company.industry})의 브랜드 경쟁력 강화를 위한 스포츠 마케팅 파트너십 제안입니다.

**핵심 전략:** ${company.proposal_angle}

**시장 규모:** ${company.market_size}
**예상 투자 규모:** ${company.budget_range}
**기대 효과:** 브랜드 인지도 향상, ${company.category === '대기업' ? 'MZ세대 타겟 강화' : '시장 점유율 확대'}, 소비자 참여 증대

스포츠 마케팅은 단순 광고를 넘어 소비자의 감정과 브랜드를 연결하는 가장 효과적인 채널입니다. 귀사의 핵심 과제를 해결하면서 브랜드 자산을 동시에 강화할 수 있는 최적의 방안을 제시합니다.`
  }),

  situation: (company) => ({
    title: "1. 현황 분석",
    subsections: [
      {
        subtitle: "1.1 시장 현황",
        content: `국내 스포츠 마케팅 시장은 연평균 12% 성장 중이며, **${company.sports[0]}·${company.sports[1]}** 분야의 기업 스폰서십 경쟁이 심화되고 있습니다. ${company.market_size}을 배경으로, 소비자들은 브랜드의 진정성 있는 스포츠 참여를 요구하고 있습니다.

단순 로고 노출을 넘어 팬 경험을 창출하는 기업이 높은 ROI를 기록하고 있으며, 디지털 중계와 SNS 챌린지가 새로운 스포츠 마케팅의 핵심으로 부상하고 있습니다.`
      },
      {
        subtitle: "1.2 귀사 현황 및 과제",
        content: company.pain_points.map((p, i) => `**과제 ${i + 1}:** ${p}`).join('\n')
      },
      {
        subtitle: "1.3 목표 이벤트 및 기회",
        content: `**핵심 타겟 이벤트:** ${company.target_event}

이벤트 참여를 통해 귀사는 스포츠 소비자와의 접점을 최대화하고, 브랜드 메시지를 자연스럽게 전달할 수 있습니다.`
      },
      {
        subtitle: "1.4 경쟁사 분석",
        content: `${company.industry} 업계 내 스포츠 마케팅 투자 동향 분석 결과, 선도 기업들은 단일 종목 스폰서십에서 벗어나 **다종목·디지털 통합 마케팅**으로 전환 중입니다. 귀사가 선제적으로 차별화된 스포츠 마케팅을 실행할 최적의 시기입니다.`
      }
    ]
  }),

  objective: (company) => ({
    title: "2. 마케팅 목표",
    content: null,
    items: [
      { label: "브랜드 인지도", target: "캠페인 기간 내 브랜드 회상률 15% 향상" },
      { label: "소비자 참여", target: "SNS 챌린지 참여자 50만 명 달성" },
      { label: "미디어 노출", target: "총 노출 임프레션 3억 회 이상" },
      { label: "신규 고객", target: `${company.industry === '금융' || company.industry === '금융/보험' ? '앱 신규 가입' : '신규 구매 전환'} 10% 증대` },
      { label: "브랜드 호감도", target: "타겟 연령층(20~40대) 호감도 20% 향상" },
      { label: "미디어 가치", target: "투자 대비 광고 환산 가치(AEV) 3배 이상 달성" }
    ]
  }),

  strategy: (company) => ({
    title: "3. 전략 방향",
    content: `**핵심 전략:** ${company.proposal_angle}

**키 메시지:** "${company.key_message}"`,
    subsections: [
      {
        subtitle: "3.1 타겟 오디언스",
        content: `• **Primary:** 20~35세 스포츠 관심 MZ세대\n• **Secondary:** 35~50세 ${company.industry} 핵심 소비층\n• **Tertiary:** ${company.sports[0]} 팬덤 (경기 관람 빈도 월 1회 이상)\n• **관심 종목:** ${company.sports.join(', ')}`
      },
      {
        subtitle: "3.2 채널 전략",
        content: `• **디지털 퍼스트:** 인스타그램, 유튜브, TikTok 숏폼 콘텐츠 중심\n• **오프라인 접점:** 경기장 브랜딩, 팬 존 운영, 현장 체험 이벤트\n• **미디어 연계:** 스포츠 중계 협찬, 스포츠 전문 매체 광고\n• **PR 스토리텔링:** 선수 앰배서더 휴먼 스토리, 언론 보도자료 배포\n• **커머스 연동:** 스포츠 이벤트 연계 한정판 프로모션`
      },
      {
        subtitle: "3.3 핵심 차별화 포인트",
        content: `• **진정성:** 단순 스폰서를 넘어 스포츠 문화 동반자 포지셔닝\n• **디지털 통합:** 오프라인 경험 → 온라인 확산 → 구매 전환 루프 구축\n• **데이터 기반:** 이벤트별 KPI 측정 및 실시간 캠페인 최적화`
      }
    ]
  }),

  program: (company) => ({
    title: "4. 세부 실행 프로그램",
    programs: [
      {
        name: `프로그램 A: ${company.sports[0]} 공식 파트너십`,
        period: "연간",
        description: `국내 주요 ${company.sports[0]} 리그/대회 공식 스폰서로서 경기장 내 브랜드 노출(LED 보드·현수막·중계 CG), VIP 호스피탈리티, 디지털 콘텐츠 제작 권한 확보. ${company.target_event.split(',')[0]} 활용.`,
        kpi: "경기당 평균 노출 500만 임프레션, 브랜드 선호도 +12%",
        budget_ratio: "40%"
      },
      {
        name: `프로그램 B: SNS 스포츠 챌린지 캠페인`,
        period: "분기별 시즌",
        description: `#${company.name.replace(/\s/g,'').replace(/\(.*\)/,'')}챌린지 해시태그 캠페인. 스포츠 선수·인플루언서 연계 UGC 콘텐츠 생산 유도. 참여자 경품 이벤트(경기 티켓·브랜드 굿즈) 연동. TikTok·릴스·숏폼 최적화 포맷.`,
        kpi: "참여 게시물 10만 건, 리치 1억, 구매 전환율 +8%",
        budget_ratio: "25%"
      },
      {
        name: `프로그램 C: ${company.sports[1]} 아마추어 스포츠 지원`,
        period: "연간",
        description: `${company.sports[1]} 아마추어 대회 개최 지원 및 저변 확대. 청소년·일반인 참가 대회 운영으로 커뮤니티 브랜딩 강화. 참가자 전원 브랜드 굿즈 제공. 지역 미디어 홍보 연계.`,
        kpi: "대회 참가자 5,000명, 지역 미디어 노출 200건, 참가자 브랜드 만족도 85%",
        budget_ratio: "20%"
      },
      {
        name: "프로그램 D: 오리지널 스포츠 콘텐츠",
        period: "월별",
        description: "선수 밀착 다큐, 훈련 비하인드, 팬 Q&A 등 오리지널 콘텐츠 시리즈 제작. 유튜브·OTT·SNS 멀티 배포. 브랜드 메시지를 자연스럽게 녹인 콘텐츠 마케팅.",
        kpi: "월평균 조회수 300만, 구독자 증가 10만, 완시율 60% 이상",
        budget_ratio: "15%"
      }
    ]
  }),

  timeline: () => ({
    title: "5. 추진 일정",
    phases: [
      { phase: "Phase 1", period: "1~2개월", tasks: ["계약 및 협약 체결", "크리에이티브 개발", "앰배서더 선정", "사전 PR 릴리즈"] },
      { phase: "Phase 2", period: "3~5개월", tasks: ["파트너십 공식 론칭", "SNS 챌린지 오픈", "1차 오프라인 이벤트", "미디어 버즈 확산"] },
      { phase: "Phase 3", period: "6~9개월", tasks: ["아마추어 대회 개최", "콘텐츠 시리즈 배포", "중간 성과 분석·최적화", "파트너 공동 프로모션"] },
      { phase: "Phase 4", period: "10~12개월", tasks: ["연말 캠페인 클라이맥스", "시즌 마무리 이벤트", "연간 성과 보고", "차년도 계획 수립"] }
    ]
  }),

  budget: (company) => ({
    title: "6. 예산 계획",
    total: company.budget_range,
    breakdown: [
      { item: "스폰서십 계약비", ratio: "40%", note: "리그/대회 공식 스폰서 비용" },
      { item: "콘텐츠 제작비", ratio: "25%", note: "영상, 사진, 디자인, 오리지널 콘텐츠" },
      { item: "디지털 미디어비", ratio: "20%", note: "SNS 광고, 인플루언서 협찬, 타겟 디지털 광고" },
      { item: "이벤트 운영비", ratio: "10%", note: "현장 이벤트, 프로모션, 굿즈 제작" },
      { item: "분석/보고비", ratio: "5%", note: "성과 측정 툴, 데이터 분석, 컨설팅" }
    ]
  }),

  roi: (company) => ({
    title: "7. 기대 효과 및 ROI",
    effects: [
      {
        category: "브랜드 자산",
        description: `${company.name} 브랜드와 ${company.sports[0]} 이미지 연계로 긍정적 브랜드 연상 강화. 소비자 자발적 브랜드 언급 증가.`,
        value: "브랜드 가치 추정 +5~10%"
      },
      {
        category: "미디어 가치",
        description: "스폰서십 노출, SNS 바이럴, 언론 보도 등 통합 미디어 가치 극대화. 광고 환산 가치(AEV) 측정.",
        value: "투자 대비 미디어 노출 가치 3~5배"
      },
      {
        category: "소비자 연결",
        description: `스포츠 팬덤과의 감성적 연결로 충성 고객 전환. ${company.sports[0]} 팬 대상 브랜드 친밀도 급상승.`,
        value: "NPS(순추천지수) +8점 예상"
      },
      {
        category: "비즈니스 성과",
        description: `캠페인 기간 ${company.industry} 주요 KPI(매출·가입·전환) 개선. 스포츠 이벤트 연계 직접 판매 기회 창출.`,
        value: "매출/가입/전환 +10~15% 기여"
      }
    ]
  }),

  agency: () => ({
    title: "8. 대행사 소개 및 역량",
    content: `저희 **스포츠마케팅 에이전시**는 국내 주요 스포츠 리그·구단·선수와의 긴밀한 네트워크를 보유하고 있으며, 브랜드-스포츠 연계 통합 마케팅 분야에서 **10년 이상의 전문성**을 갖추고 있습니다.

기획부터 실행, 성과 측정까지 원스톱 서비스를 제공하며, 각 기업의 특성에 맞는 맞춤형 스포츠 마케팅 솔루션을 제시합니다.`,
    credentials: [
      "프로야구·K리그·KBL·LCK 공식 마케팅 대행 경험 보유",
      "국내 Fortune 500 기업 30개사 스포츠 마케팅 실행",
      "SNS 챌린지 캠페인 누적 UGC 생성 500만 건",
      "스포츠 선수 앰배서더 계약·매니지먼트 역량 보유"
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

  if (section.content) {
    html += `<div class="section-content">${markdownToHtml(section.content)}</div>`;
  }

  if (section.subsections) {
    section.subsections.forEach(sub => {
      html += `<div class="subsection">
        <h3 class="subsection-title">${sub.subtitle}</h3>
        <div class="subsection-content">${markdownToHtml(sub.content)}</div>
      </div>`;
    });
  }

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

function markdownToHtml(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function printProposal() {
  window.print();
}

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
