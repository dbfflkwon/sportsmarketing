/**
 * 스포츠 마케팅 기획서 생성 엔진
 */

// 기획서 섹션 템플릿
const PROPOSAL_SECTIONS = {
  executiveSummary: (company) => ({
    title: "요약 (Executive Summary)",
    content: `본 기획서는 **${company.name}**의 ${company.industry} 산업 내 브랜드 경쟁력 강화를 위한 스포츠 마케팅 파트너십 제안입니다.

핵심 전략: ${company.proposal_angle}

예상 투자 규모: ${company.budget_range}
기대 효과: 브랜드 인지도 향상, ${company.category === '대기업' ? 'MZ세대 타겟 강화' : '시장 점유율 확대'}, 소비자 참여 증대`
  }),

  situation: (company) => ({
    title: "1. 현황 분석",
    subsections: [
      {
        subtitle: "1.1 시장 현황",
        content: `국내 스포츠 마케팅 시장은 연평균 12% 성장 중이며, 특히 ${company.sports[0]}·${company.sports[1]} 분야의 기업 스폰서십 경쟁이 심화되고 있습니다. 소비자들은 브랜드의 진정성 있는 스포츠 참여를 요구하고 있으며, 단순 로고 노출을 넘어 팬 경험 창출에 투자하는 기업이 높은 ROI를 기록하고 있습니다.`
      },
      {
        subtitle: "1.2 귀사 현황 및 과제",
        content: company.pain_points.map((p, i) => `**과제 ${i + 1}:** ${p}`).join('\n')
      },
      {
        subtitle: "1.3 경쟁사 분석",
        content: `${company.industry} 업계 내 스포츠 마케팅 투자 동향을 분석한 결과, 선도 기업들은 단일 종목 스폰서십에서 벗어나 다종목·디지털 통합 마케팅으로 전환 중입니다. 귀사가 선제적으로 차별화된 스포츠 마케팅을 실행할 최적의 시기입니다.`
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
      { label: "신규 고객", target: `${company.category === '금융' ? '앱 신규 가입' : '신규 구매 전환'} 10% 증대` },
      { label: "브랜드 호감도", target: "타겟 연령층(20~40대) 호감도 20% 향상" }
    ]
  }),

  strategy: (company) => ({
    title: "3. 전략 방향",
    content: `**핵심 전략:** ${company.proposal_angle}

**키 메시지:** "${company.key_message}"`,
    subsections: [
      {
        subtitle: "3.1 타겟 오디언스",
        content: `• **Primary:** 20~35세 스포츠 관심 MZ세대\n• **Secondary:** 35~50세 ${company.industry} 핵심 소비층\n• **관심 종목:** ${company.sports.join(', ')}`
      },
      {
        subtitle: "3.2 채널 전략",
        content: `• **디지털:** 인스타그램, 유튜브, TikTok 숏폼 콘텐츠\n• **오프라인:** 경기장 브랜딩, 팬 존 운영\n• **미디어:** 스포츠 중계 협찬, 스포츠 전문 매체 광고\n• **PR:** 선수 앰배서더 스토리텔링, 보도자료 배포`
      }
    ]
  }),

  program: (company) => ({
    title: "4. 세부 실행 프로그램",
    programs: [
      {
        name: `프로그램 A: ${company.sports[0]} 공식 파트너십`,
        period: "연간",
        description: `국내 주요 ${company.sports[0]} 리그/대회 공식 스폰서로서 경기장 내 브랜드 노출, VIP 호스피탈리티, 디지털 콘텐츠 제작 권한 확보`,
        kpi: "경기당 평균 노출 500만 임프레션",
        budget_ratio: "40%"
      },
      {
        name: "프로그램 B: SNS 스포츠 챌린지",
        period: "분기별 시즌",
        description: `#${company.name.replace(/\s/g, '')}챌린지 해시태그 캠페인. 스포츠 선수·인플루언서 연계 UGC 콘텐츠 생산 유도. 참여자 경품 이벤트 연동`,
        kpi: "참여 게시물 10만 건, 리치 1억",
        budget_ratio: "25%"
      },
      {
        name: "프로그램 C: 아마추어 스포츠 지원",
        period: "연간",
        description: `${company.sports[1]} 아마추어 대회 개최 지원 및 저변 확대. 청소년·일반인 참가 대회 운영으로 커뮤니티 브랜딩 강화`,
        kpi: "대회 참가자 5,000명, 지역 미디어 노출 200건",
        budget_ratio: "20%"
      },
      {
        name: "프로그램 D: 디지털 스포츠 콘텐츠",
        period: "월별",
        description: "선수 밀착 다큐, 훈련 비하인드, 팬 Q&A 등 오리지널 콘텐츠 시리즈 제작. 유튜브·OTT 배포",
        kpi: "월평균 조회수 300만, 구독자 증가 10만",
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
    title: "8. 대행사 소개 및 역량",
    content: `저희 스포츠마케팅 에이전시는 국내 주요 스포츠 리그·구단·선수와의 긴밀한 네트워크를 보유하고 있으며, 브랜드-스포츠 연계 통합 마케팅 분야에서 10년 이상의 전문성을 갖추고 있습니다.`,
    credentials: [
      "프로야구, K리그, KBL 공식 마케팅 대행 경험",
      "국내 Fortune 500 기업 30개사 스포츠 마케팅 실행",
      "SNS 챌린지 캠페인 누적 UGC 생성 500만 건",
      "스포츠 선수 앰배서더 계약 및 매니지먼트 역량"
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

// 기획서 HTML 파일 내보내기 (독립 실행형)
function exportProposalHTML(company) {
  const proposal = generateProposal(company);
  const bodyHtml = renderProposal(proposal);

  const css = `
:root{--primary:#0052cc;--primary-dark:#003d99;--accent:#ff6b00;--accent-light:#fff3e8;--success:#00875a;--bg:#f4f5f7;--border:#dfe1e6;--text:#172b4d;--text-muted:#5e6c84}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Apple SD Gothic Neo','Noto Sans KR',sans-serif;background:var(--bg);color:var(--text);line-height:1.6;padding:40px}
.proposal-doc{background:white;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,50,.08);overflow:hidden;max-width:900px;margin:0 auto}
.proposal-cover{background:linear-gradient(145deg,#0a1628 0%,#0052cc 100%);color:white;padding:60px 56px;min-height:380px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.proposal-cover::after{content:'';position:absolute;bottom:-80px;right:-80px;width:300px;height:300px;background:rgba(255,255,255,.04);border-radius:50%}
.cover-badge{display:inline-block;border:1px solid rgba(255,107,0,.6);color:var(--accent);font-size:11px;font-weight:700;padding:4px 12px;border-radius:4px;letter-spacing:2px;margin-bottom:32px;width:fit-content}
.cover-logo{font-size:13px;font-weight:600;opacity:.7;margin-bottom:12px}
.cover-title{font-size:30px;font-weight:800;line-height:1.3;margin-bottom:12px}
.cover-subtitle{font-size:15px;opacity:.7;margin-bottom:32px}
.cover-divider{width:60px;height:3px;background:var(--accent);border-radius:2px;margin-bottom:28px}
.cover-meta{display:flex;flex-direction:column;gap:8px}
.cover-meta-item{display:flex;gap:16px;font-size:13px}
.meta-label{opacity:.5;min-width:60px}
.meta-value{font-weight:600}
.proposal-body{padding:40px 56px}
.proposal-section{margin-bottom:48px;padding-bottom:40px;border-bottom:1px solid var(--border)}
.proposal-section:last-child{border-bottom:none}
.section-title{font-size:18px;font-weight:800;color:var(--primary);margin-bottom:16px;padding-bottom:10px;border-bottom:2px solid var(--primary)}
.section-content{font-size:14px;line-height:1.8;color:var(--text)}
.subsection{margin:20px 0}
.subsection-title{font-size:15px;font-weight:700;color:var(--text);margin-bottom:8px}
.subsection-content{font-size:14px;line-height:1.8;color:var(--text);padding-left:16px;border-left:3px solid var(--border)}
.objective-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
.objective-card{background:var(--bg);border-radius:8px;padding:14px 16px;border:1px solid var(--border)}
.obj-label{font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-muted);letter-spacing:.5px}
.obj-target{font-size:13px;font-weight:600;color:var(--primary);margin-top:4px}
.program-card{background:var(--bg);border-radius:8px;padding:16px 20px;margin-bottom:12px;border:1px solid var(--border)}
.program-header{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.program-name{font-size:14px;font-weight:700;color:var(--text);flex:1}
.program-period{font-size:11px;background:#e3f0ff;color:var(--primary);padding:2px 8px;border-radius:4px;font-weight:600}
.program-budget-ratio{font-size:11px;background:var(--accent-light);color:var(--accent);padding:2px 8px;border-radius:4px;font-weight:700}
.program-desc{font-size:13px;color:var(--text-muted);margin-bottom:8px}
.program-kpi{font-size:12px;font-weight:600;color:var(--success);background:#e3fff4;display:inline-block;padding:3px 10px;border-radius:4px}
.timeline{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:12px}
.timeline-item{background:var(--bg);border-radius:8px;padding:16px;border:1px solid var(--border);border-top:3px solid var(--primary)}
.timeline-phase{font-size:12px;font-weight:800;color:var(--primary);text-transform:uppercase}
.timeline-period{font-size:11px;color:var(--text-muted);margin:4px 0 10px}
.timeline-tasks{list-style:none;font-size:12px;color:var(--text);line-height:1.8}
.timeline-tasks li::before{content:'• ';color:var(--accent);font-weight:700}
.budget-header{font-size:14px;margin-bottom:16px;color:var(--text-muted)}
.budget-header strong{color:var(--primary);font-size:16px}
.budget-table{display:flex;flex-direction:column;gap:8px}
.budget-row{display:grid;grid-template-columns:140px 1fr 50px 1fr;align-items:center;gap:12px;font-size:13px}
.budget-item{font-weight:600}
.budget-bar-wrap{background:var(--border);border-radius:4px;height:8px;overflow:hidden}
.budget-bar{height:100%;background:linear-gradient(90deg,var(--primary),#4d88ff);border-radius:4px}
.budget-ratio{font-weight:700;color:var(--primary)}
.budget-note{color:var(--text-muted);font-size:12px}
.roi-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:12px}
.roi-card{background:var(--bg);border-radius:8px;padding:16px 20px;border:1px solid var(--border)}
.roi-category{font-size:12px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px}
.roi-desc{font-size:13px;color:var(--text-muted);margin-bottom:10px}
.roi-value{font-size:13px;font-weight:700;color:var(--success)}
.credentials-list{list-style:none;display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:16px}
.credentials-list li{font-size:13px;padding:10px 14px;background:var(--bg);border-radius:6px;border-left:3px solid var(--success);color:var(--text)}
@media print{body{padding:0}}.proposal-doc{page-break-inside:avoid}
`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${proposal.meta.title}</title>
  <style>${css}</style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
}

// 이메일 초안 생성
function generateEmailDraft(company) {
  const today = new Date();
  const dateStr = today.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });

  return `제목: [스포츠 마케팅 파트너십 제안] ${company.name} ${company.contact} 귀중

안녕하세요, ${company.contact} 담당자님.

저희는 스포츠 마케팅 전문 에이전시입니다.

${company.name}의 "${company.key_message}" 목표 달성을 위한 스포츠 마케팅 파트너십을 제안드리고자 연락드립니다.

■ 핵심 제안
${company.proposal_angle}

■ 관심 종목
${company.sports.join(', ')}

■ 예상 투자 규모
${company.budget_range}

■ 주요 해결 과제
${company.pain_points.map((p, i) => `${i + 1}. ${p}`).join('\n')}

첨부된 기획서를 검토해 주시면 감사하겠습니다.
미팅 일정을 조율하여 더 자세한 내용을 말씀드리고 싶습니다.

감사합니다.

${dateStr}
스포츠마케팅 에이전시 드림`;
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
