/**
 * 스포츠 마케팅 기획서 생성 엔진
 */

// 산업별 맞춤 전략 데이터
const INDUSTRY_STRATEGY = {
  '전자/IT': {
    market_context: '국내 전자/IT 시장은 글로벌 경쟁이 심화되며 브랜드 경험(BX) 마케팅 투자가 급증 중입니다. 스포츠 이벤트를 통한 제품 직접 체험은 온라인 구매 전환율을 높이는 핵심 채널로 부상하고 있습니다.',
    competitive: '삼성·LG 양강 구도 속 e스포츠·프로스포츠 스폰서십 경쟁이 치열해지고 있습니다. 글로벌 스포츠 무대 진출을 통한 해외 브랜드 인지도 강화가 동시에 요구됩니다.',
    program_focus: ['신제품 체험존 스포츠 이벤트 연동', 'e스포츠 리그 타이틀 스폰서십', '선수 앰배서더 제품 리뷰 콘텐츠'],
    roi_highlight: '스포츠 현장 직접 체험 후 온라인 구매 전환율 업계 평균 대비 2.3배 달성 사례 보유'
  },
  '자동차': {
    market_context: '전기차 전환 가속화와 함께 자동차 브랜드의 스포츠 마케팅은 친환경·퍼포먼스 이미지 구축의 핵심 수단입니다. 모터스포츠 성적은 EV 기술력 증명의 상징적 플랫폼으로 활용됩니다.',
    competitive: '글로벌 완성차 브랜드들의 F1·월드컵 스폰서십 투자가 연 30% 성장 중입니다. 현지화된 스포츠 파트너십이 한국 시장 차별화의 열쇠입니다.',
    program_focus: ['친환경 마라톤·사이클 이벤트 전기차 체험 존', 'K리그 공식 차량 파트너', '골프 투어 VIP 호스피탈리티'],
    roi_highlight: '스포츠 이벤트 연계 시승 신청 전환율 일반 광고 대비 4배 이상 기록'
  },
  '금융': {
    market_context: '디지털 금융 경쟁 심화로 기존 은행의 브랜드 차별화가 시급합니다. 스포츠 마케팅은 신뢰성과 친근함을 동시에 전달하는 최적의 커뮤니케이션 채널로, 특히 청년층 신규 고객 유입에 탁월한 효과를 보입니다.',
    competitive: '토스·카카오페이 등 핀테크의 공격적 마케팅에 대응해 전통 금융사의 스포츠 스폰서십 투자가 증가하는 추세입니다.',
    program_focus: ['청년 금융 교육 스포츠 캠페인', '야구/농구 리그 공식 금융 파트너', '아마추어 스포츠 대출 혜택 연동'],
    roi_highlight: '스포츠 팬덤 연계 금융 상품 가입률 일반 캠페인 대비 1.8배 달성'
  },
  '식음료': {
    market_context: '건강 트렌드와 스포츠 음료 시장 확대로 식음료 브랜드의 스포츠 마케팅 효율이 높아지고 있습니다. 공식 음료 파트너십은 현장 직접 판매와 브랜드 노출을 동시에 달성하는 최적의 투자처입니다.',
    competitive: '레드불·게토레이 등 글로벌 브랜드의 익스트림 스포츠 마케팅 공세에 대응해 국내 브랜드의 로컬 스포츠 밀착 전략이 차별화 포인트로 떠오르고 있습니다.',
    program_focus: ['마라톤·철인3종 공식 음료 파트너', '편의점 스포츠 이벤트 연계 프로모션', 'SNS 운동 챌린지 제품 증정'],
    roi_highlight: '스포츠 이벤트 현장 판매 및 브랜드 노출 대비 미디어 가치 환산 3.5배'
  },
  '스포츠용품': {
    market_context: '국내 스포츠용품 시장은 연 8% 성장 중이며 퍼포먼스·라이프스타일 복합 제품이 주도합니다. 실제 스포츠 현장에서의 제품 노출이 구매 의도에 직결되어 스폰서십 효과가 특히 높습니다.',
    competitive: '글로벌 브랜드의 한국 시장 마케팅 투자가 증가하는 동시에 토종 스포츠 브랜드가 빠르게 성장하고 있습니다. 진정성 있는 커뮤니티 마케팅이 핵심 차별화 포인트입니다.',
    program_focus: ['선수 앰배서더 장기 파트너십', '아마추어 스포츠 커뮤니티 지원', 'SNS 챌린지 UGC 마케팅'],
    roi_highlight: '스포츠 선수 앰배서더 콘텐츠 노출 대비 신규 구매자 전환 ROAS 350% 달성'
  },
  '미디어/엔터': {
    market_context: 'OTT 경쟁 속에서 스포츠 IP는 최고의 킬러 콘텐츠입니다. 스포츠 마케팅이 콘텐츠 플랫폼 사업과 시너지를 내는 구조로 투자 효율이 매우 높으며, 스포츠 팬덤은 구독 전환율이 가장 높은 고객군입니다.',
    competitive: '넷플릭스·디즈니플러스 등 글로벌 OTT의 스포츠 중계권 경쟁 참여로 국내 미디어 사업자의 차별화된 스포츠 IP 전략이 시급합니다.',
    program_focus: ['스포츠 다큐 오리지널 IP 제작', 'e스포츠 리그 중계 독점 계약', '스포츠 리얼리티 예능 포맷 개발'],
    roi_highlight: '스포츠 IP 연계 플랫폼 신규 구독자 유입 일반 콘텐츠 대비 2.8배'
  },
  '통신': {
    market_context: '5G 상용화 이후 통신사의 스포츠 마케팅은 기술 체험과 엔터테인먼트를 결합한 새로운 소비자 접점 창출에 집중되고 있습니다. 스포츠 현장에서의 AR/VR 경험은 5G 킬러콘텐츠로 각광받습니다.',
    competitive: 'KT·LG유플러스와의 5G 기술 마케팅 경쟁이 심화되는 가운데 스포츠를 통한 기술 체험 기회 선점이 중요한 과제입니다.',
    program_focus: ['5G AR/VR 스포츠 현장 체험', 'e스포츠 데이터 인사이트 서비스', '스포츠 중계 UHD·다시보기 서비스'],
    roi_highlight: '스포츠 5G 체험 캠페인 이후 요금제 업그레이드 전환율 18% 증가'
  },
  '식품': {
    market_context: '건강 기능 식품과 전통 식품 브랜드의 이미지 현대화가 핵심 과제입니다. 스포츠 연계 마케팅은 에너지·퍼포먼스 이미지를 자연스럽게 부여하며, 특히 아마추어 스포츠 지원을 통한 커뮤니티 브랜딩이 효과적입니다.',
    competitive: '수입 프리미엄 식품 브랜드의 국내 시장 공세에 대응해 국내 식품 브랜드의 스포츠 마케팅 투자가 증가하고 있습니다. 국내 정체성을 활용한 차별화가 중요합니다.',
    program_focus: ['스포츠 선수 영양 공식 파트너십', '마라톤·헬스 커뮤니티 제품 후원', 'K-푸드 스포츠 문화 연계 캠페인'],
    roi_highlight: '스포츠 이벤트 현장 제품 체험 후 온라인 재구매율 45%'
  },
  'IT/플랫폼': {
    market_context: '플랫폼 기업의 스포츠 마케팅은 서비스 인지도 확대와 사용자 유입에 직결됩니다. 스포츠 팬덤과의 연결은 플랫폼의 소셜 가치를 강화하고 월간 활성 사용자(MAU) 성장을 견인하는 핵심 채널입니다.',
    competitive: '카카오·네이버·쿠팡 등 플랫폼 사업자의 스포츠 콘텐츠 경쟁이 심화되고 있습니다. 독점 IP 확보와 팬 커뮤니티 형성이 차별화 핵심입니다.',
    program_focus: ['스포츠 라이브 스트리밍 서비스 연동', '팬 커뮤니티 플랫폼 기능 스포츠 특화', '스포츠 데이터 기반 맞춤 서비스 개발'],
    roi_highlight: '스포츠 콘텐츠 론칭 후 플랫폼 월간 활성 사용자(MAU) 23% 증가'
  },
  '유통': {
    market_context: '오프라인 유통 채널의 생존 전략으로 스포츠 이벤트를 통한 매장 방문 유도가 주목받고 있습니다. 스포츠 팬덤과 지역 밀착 마케팅의 결합이 고객 체류 시간과 구매 전환율을 동시에 높입니다.',
    competitive: '온라인 쇼핑몰의 공세에 대응해 오프라인 유통 채널이 스포츠·체험 마케팅에 투자를 강화하는 흐름이 가속화되고 있습니다.',
    program_focus: ['전국 거점 스포츠 스탬프 투어', '매장 내 스포츠 체험존 운영', '스포츠 굿즈 리미티드 에디션 판매'],
    roi_highlight: '스포츠 이벤트 연계 매장 방문 고객 구매 전환율 일반 방문 대비 1.6배'
  },
  '식품/음료': {
    market_context: '건강 트렌드 속에서 식음료 브랜드의 스포츠 연계 마케팅은 제품 이미지 개선과 신규 고객 유치에 효과적입니다. 생활 스포츠 후원은 브랜드 호감도를 높이는 가장 비용 효율적인 수단 중 하나입니다.',
    competitive: '글로벌 식음료 브랜드의 스포츠 마케팅 투자에 대응해 국내 중견 브랜드도 타겟 스포츠 스폰서십을 강화하는 추세입니다.',
    program_focus: ['생활 스포츠 대회 공식 후원', '선수 영양 파트너십 PR', '운동 챌린지 제품 증정 이벤트'],
    roi_highlight: '생활 스포츠 이벤트 후원 후 브랜드 호감도 15% 상승, 재구매율 12% 증가'
  },
  '보험': {
    market_context: '보험사의 스포츠 마케팅은 건강·안전 이미지와 자연스럽게 연결됩니다. 마라톤·건강 관련 스포츠 스폰서십은 보험 상품 관심도를 높이는 효과적인 접근법으로, 보험 가입 전환율이 높은 40대 타겟에게 특히 효과적입니다.',
    competitive: '디지털 보험사의 등장으로 전통 보험사의 브랜드 차별화가 과제입니다. 스포츠를 통한 건강한 라이프스타일 지원 이미지가 경쟁 우위의 핵심 요인입니다.',
    program_focus: ['건강 마라톤 대회 후원 + 완주 보험 혜택', '스포츠 선수 상해 보험 파트너십', '운동 습관 기반 보험 할인 캠페인'],
    roi_highlight: '건강 스포츠 캠페인 참여 고객의 보험 상품 가입 전환율 22% 향상'
  },
  '전자/가전': {
    market_context: '가전 시장은 프리미엄화와 함께 라이프스타일 마케팅이 핵심 전략으로 부상했습니다. 스포츠와 홈 피트니스 트렌드의 결합이 가전 제품 연계 마케팅의 새로운 기회를 창출하고 있습니다.',
    competitive: '삼성전자와의 경쟁에서 스포츠 마케팅을 통한 브랜드 친밀도 제고가 중요합니다. 독창적인 스포츠 체험 마케팅이 차별화 포인트입니다.',
    program_focus: ['홈 피트니스 가전 스포츠 이벤트 연동', '골프·배드민턴 대회 가전 체험 프로그램', '스포츠 선수 라이프스타일 콘텐츠 시리즈'],
    roi_highlight: '스포츠 이벤트 가전 체험 참가자 구매 전환율 28%'
  },
  '유통/리테일': {
    market_context: '백화점·프리미엄 리테일은 스포츠를 통한 VIP 경험과 라이프스타일 큐레이션에 집중하고 있습니다. 골프·테니스 등 프리미엄 스포츠와의 연계가 고소득 타겟 고객층에 효과적입니다.',
    competitive: '온라인 명품 플랫폼의 성장에 대응해 오프라인 백화점은 스포츠·체험 중심의 차별화된 방문 이유 제공이 필수적입니다.',
    program_focus: ['프리미엄 스포츠 팝업 스토어', 'VIP 스포츠 투어 패키지', '스포츠 라이프스타일 큐레이션 서비스'],
    roi_highlight: '스포츠 팝업 참여 고객 평균 구매액 일반 고객 대비 2.4배'
  },
  '뷰티/화장품': {
    market_context: '액티브 뷰티와 스포츠 코스메틱 시장이 빠르게 성장하고 있습니다. 여성 스포츠 이벤트와의 파트너십은 타겟 고객층과의 진정성 있는 연결을 만들어내며 브랜드 충성도를 높이는 데 탁월합니다.',
    competitive: '글로벌 뷰티 브랜드의 스포츠 스폰서십 공세에 대응해 K-뷰티만의 스포츠 마케팅 정체성 구축이 필요합니다.',
    program_focus: ['여성 마라톤·러닝 대회 공식 뷰티 파트너', '스포츠 선수 뷰티 라인 협업', '운동 전후 스킨케어 캠페인 콘텐츠'],
    roi_highlight: '여성 스포츠 이벤트 참가자 브랜드 체험 후 구매 전환율 35%'
  },
  '주류/음료': {
    market_context: '주류 광고 규제 속에서 스포츠 후원은 제한된 범위 내에서 합법적으로 브랜드 노출이 가능한 핵심 채널입니다. 비알코올 음료 라인 확대와 스포츠 에너지 이미지 연계가 새로운 성장 동력이 되고 있습니다.',
    competitive: '글로벌 주류 브랜드의 스포츠 스폰서십과 경쟁하면서 국내 브랜드의 로컬 스포츠 밀착 마케팅이 차별화 전략으로 부상하고 있습니다.',
    program_focus: ['스포츠 경기장 공식 음료 파트너', '승리 기념 한정판 제품 출시', '비알코올 제품 스포츠 에너지 캠페인'],
    roi_highlight: '스포츠 경기장 공식 음료 파트너십 계약 후 해당 제품 매출 40% 증가'
  },
  '게임/IT': {
    market_context: '게임 산업과 e스포츠 생태계의 성장으로 게임 기업의 스포츠 마케팅은 팬덤 확장과 글로벌 시장 진출에 핵심 역할을 합니다. 현실 스포츠와 게임의 경계를 허무는 크로스오버 캠페인이 특히 주목받고 있습니다.',
    competitive: '글로벌 게임사의 e스포츠 투자 확대에 대응해 한국 게임사의 독창적인 스포츠 융합 마케팅이 필요합니다.',
    program_focus: ['글로벌 e스포츠 리그 타이틀 스폰서십', '현실 스포츠 × 게임 크로스오버 이벤트', '스포츠 선수 게임 앰배서더 캠페인'],
    roi_highlight: '스포츠 연계 e스포츠 캠페인 신규 게임 다운로드 2.1배 증가'
  },
  '이커머스': {
    market_context: '이커머스 플랫폼의 스포츠 마케팅은 콘텐츠 커머스와 팬 굿즈 커머스의 결합으로 높은 시너지를 창출합니다. 스포츠 중계와 쇼핑의 실시간 연계가 구매 전환율을 극대화하는 핵심 전략입니다.',
    competitive: '네이버·카카오 등 플랫폼과의 이커머스 경쟁에서 스포츠 독점 콘텐츠와 굿즈 커머스 연계가 차별화 요인으로 부상하고 있습니다.',
    program_focus: ['스포츠 중계 동시 쇼핑 스포츠커머스', '팬 굿즈 공식 판매 채널 독점 계약', '스포츠 선수 라이브커머스 정기 진행'],
    roi_highlight: '스포츠 라이브커머스 시청자 구매 전환율 일반 라이브커머스 대비 1.7배'
  },
  '핀테크': {
    market_context: '핀테크 기업의 스포츠 마케팅은 앱 기반 금융 서비스와 스포츠 활동 데이터 연계를 통해 혁신적인 사용자 경험을 제공하는 방향으로 발전하고 있습니다. 건강과 금융을 연결하는 서비스가 MZ세대에 강력히 어필합니다.',
    competitive: '카카오페이·네이버파이낸셜 등과의 경쟁에서 스포츠 기반 생활 금융 서비스 차별화가 필요합니다.',
    program_focus: ['운동 챌린지 금융 리워드 서비스', '스포츠 이벤트 간편결제 공식 파트너', 'e스포츠 팬덤 맞춤 금융 상품 출시'],
    roi_highlight: '스포츠 챌린지 금융 리워드 참여 후 앱 잔존율 34% 향상'
  },
  '항공/여행': {
    market_context: '스포츠 투어리즘 시장이 연 15% 성장하며 항공사의 스포츠 연계 마케팅 기회가 확대되고 있습니다. 해외 스포츠 이벤트 여행 패키지는 높은 객단가와 재구매율을 자랑하는 프리미엄 상품군입니다.',
    competitive: '대형 항공사 대비 저가 항공사의 스포츠 파트너십 경쟁이 치열해지고 있습니다. 독특한 스포츠 여행 경험 제공이 핵심 차별화 포인트입니다.',
    program_focus: ['해외 마라톤·서핑 여행 패키지 공식 파트너', '스포츠 선수 공식 항공사 파트너십', '스포츠 팬 단체 여행 프로모션'],
    roi_highlight: '스포츠 투어 패키지 판매 후 고객 재구매율 52%로 일반 패키지 대비 2배'
  },
  '철강/소재': {
    market_context: 'B2B 기업의 스포츠 마케팅은 기업 이미지 제고와 지역사회 공헌을 통한 ESG 경영 가시화에 효과적입니다. 지역 밀착 스포츠 지원이 지역사회와의 신뢰를 강화하고 인재 유치에도 긍정적인 영향을 미칩니다.',
    competitive: '글로벌 철강·소재 기업의 스포츠 스폰서십이 증가하는 가운데, 한국 기업의 지역사회 기반 스포츠 마케팅이 차별화 전략으로 효과적입니다.',
    program_focus: ['지역 스포츠팀 공식 파트너십', 'ESG 연계 청소년 스포츠 인프라 투자', '산업 현장 안전·체력 스포츠 캠페인'],
    roi_highlight: 'ESG 스포츠 프로그램 참여 후 지역 기반 B2B 신규 계약 15% 증가'
  },
  '보험/금융': {
    market_context: '스포츠 마케팅은 보험·금융사의 신뢰 이미지와 건강·안전 메시지를 자연스럽게 연결합니다. 프로스포츠 스폰서십은 대중적 브랜드 인지도 제고에 가장 효율적인 수단이며, 특히 구단 보유 기업은 통합 마케팅 시너지가 큽니다.',
    competitive: '기존 보험사들의 프로야구 스폰서십 경쟁이 치열합니다. 차별화된 e스포츠 및 신흥 스포츠 투자로 MZ세대에 새롭게 접근하는 전략이 주목받고 있습니다.',
    program_focus: ['프로야구 구단 연계 통합 마케팅 극대화', 'e스포츠 젊은층 보험 인식 개선 캠페인', '건강 마라톤 완주 연계 보험 혜택 이벤트'],
    roi_highlight: '프로야구 스폰서십 연계 보험 상품 인지도 35% 향상, 온라인 가입 전환 12% 증가'
  }
};

// 산업별 전략 데이터 조회 (fallback 포함)
function getIndustryStrategy(industry) {
  return INDUSTRY_STRATEGY[industry] || {
    market_context: `국내 ${industry} 산업 내 스포츠 마케팅 투자가 지속 증가하고 있으며, 소비자들은 브랜드의 진정성 있는 스포츠 참여를 요구하고 있습니다.`,
    competitive: `${industry} 업계 선도 기업들이 스포츠 스폰서십을 통한 브랜드 인지도 강화에 집중하고 있어 선제적 대응이 필요한 시점입니다.`,
    program_focus: ['스포츠 이벤트 브랜드 노출', 'SNS 스포츠 챌린지 캠페인', '아마추어 스포츠 커뮤니티 지원'],
    roi_highlight: '스포츠 마케팅 투자 대비 미디어 노출 가치 3~5배 환산 효과'
  };
}

// 기획서 섹션 템플릿
const PROPOSAL_SECTIONS = {
  executiveSummary: (company) => {
    const strategy = getIndustryStrategy(company.industry);
    return {
      title: "요약 (Executive Summary)",
      content: `본 기획서는 **${company.name}**의 ${company.industry} 산업 내 브랜드 경쟁력 강화를 위한 스포츠 마케팅 파트너십 제안입니다.

**핵심 전략:** ${company.proposal_angle}

**예상 투자 규모:** ${company.budget_range}
**기대 효과:** 브랜드 인지도 향상, ${company.category === '대기업' ? 'MZ세대 타겟 강화' : '시장 점유율 확대'}, 소비자 참여 증대

**차별화 포인트:** ${strategy.program_focus[0]}, ${strategy.program_focus[1]} 중심의 통합 스포츠 마케팅`
    };
  },

  situation: (company) => {
    const strategy = getIndustryStrategy(company.industry);
    return {
      title: "1. 현황 분석",
      subsections: [
        {
          subtitle: "1.1 시장 현황",
          content: strategy.market_context + ` 특히 **${company.sports[0]}·${company.sports[1]}** 분야의 기업 스폰서십 경쟁이 심화되고 있으며, 단순 로고 노출을 넘어 팬 경험 창출에 투자하는 기업이 높은 ROI를 기록하고 있습니다.`
        },
        {
          subtitle: "1.2 귀사 현황 및 과제",
          content: company.pain_points.map((p, i) => `**과제 ${i + 1}:** ${p}`).join('\n')
        },
        {
          subtitle: "1.3 경쟁사 분석",
          content: strategy.competitive + ` 귀사가 선제적으로 차별화된 스포츠 마케팅을 실행할 최적의 시기입니다.`
        }
      ]
    };
  },

  objective: (company) => ({
    title: "2. 마케팅 목표",
    content: null,
    items: [
      { label: "브랜드 인지도", target: "캠페인 기간 내 브랜드 회상률 15% 향상" },
      { label: "소비자 참여", target: "SNS 챌린지 참여자 50만 명 달성" },
      { label: "미디어 노출", target: "총 노출 임프레션 3억 회 이상" },
      { label: "신규 고객", target: `${['금융','보험','보험/금융','핀테크'].includes(company.industry) ? '앱 신규 가입' : '신규 구매 전환'} 10% 증대` },
      { label: "브랜드 호감도", target: "타겟 연령층(20~40대) 호감도 20% 향상" }
    ]
  }),

  strategy: (company) => {
    const industryData = getIndustryStrategy(company.industry);
    const programList = industryData.program_focus.map(p => `• **${p}**`).join('\n');
    return {
      title: "3. 전략 방향",
      content: `**핵심 전략:** ${company.proposal_angle}

**키 메시지:** "${company.key_message}"`,
      subsections: [
        {
          subtitle: "3.1 타겟 오디언스",
          content: `• **Primary:** 20~35세 스포츠 관심 MZ세대\n• **Secondary:** 35~50세 ${company.industry} 핵심 소비층\n• **관심 종목:** ${company.sports.join(', ')}`
        },
        {
          subtitle: "3.2 핵심 실행 방향",
          content: `${company.industry} 업계에 최적화된 스포츠 마케팅 접근법:\n${programList}`
        },
        {
          subtitle: "3.3 채널 전략",
          content: `• **디지털:** 인스타그램, 유튜브, TikTok 숏폼 콘텐츠\n• **오프라인:** 경기장 브랜딩, 팬 존 운영\n• **미디어:** 스포츠 중계 협찬, 스포츠 전문 매체 광고\n• **PR:** 선수 앰배서더 스토리텔링, 보도자료 배포`
        }
      ]
    };
  },

  program: (company) => {
    const industryData = getIndustryStrategy(company.industry);
    return {
      title: "4. 세부 실행 프로그램",
      programs: [
        {
          name: `프로그램 A: ${company.sports[0]} 공식 파트너십`,
          period: "연간",
          description: `국내 주요 ${company.sports[0]} 리그/대회 공식 스폰서로서 경기장 내 브랜드 노출, VIP 호스피탈리티, 디지털 콘텐츠 제작 권한 확보. ${industryData.program_focus[0]}을 중심으로 타겟 고객과의 접점 극대화`,
          kpi: "경기당 평균 노출 500만 임프레션",
          budget_ratio: "40%"
        },
        {
          name: "프로그램 B: SNS 스포츠 챌린지",
          period: "분기별 시즌",
          description: `#${company.name.replace(/[\s\(\)]/g, '')}챌린지 해시태그 캠페인. 스포츠 선수·인플루언서 연계 UGC 콘텐츠 생산 유도. ${industryData.program_focus[1]} 방식으로 참여자 경품 이벤트 연동`,
          kpi: "참여 게시물 10만 건, 리치 1억",
          budget_ratio: "25%"
        },
        {
          name: "프로그램 C: 아마추어 스포츠 지원",
          period: "연간",
          description: `${company.sports[1]} 아마추어 대회 개최 지원 및 저변 확대. 청소년·일반인 참가 대회 운영으로 커뮤니티 브랜딩 강화. ${industryData.program_focus[2]}`,
          kpi: "대회 참가자 5,000명, 지역 미디어 노출 200건",
          budget_ratio: "20%"
        },
        {
          name: "프로그램 D: 디지털 스포츠 콘텐츠",
          period: "월별",
          description: "선수 밀착 다큐, 훈련 비하인드, 팬 Q&A 등 오리지널 콘텐츠 시리즈 제작. 유튜브·OTT 배포로 지속적 브랜드 노출 확보",
          kpi: "월평균 조회수 300만, 구독자 증가 10만",
          budget_ratio: "15%"
        }
      ]
    };
  },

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

  roi: (company) => {
    const industryData = getIndustryStrategy(company.industry);
    return {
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
          value: "투자 대비 미디어 노출 가치 3~5배"
        },
        {
          category: "업계 성과 사례",
          description: industryData.roi_highlight,
          value: `${company.industry} 업계 벤치마크 적용 시`
        },
        {
          category: "비즈니스 성과",
          description: `캠페인 기간 ${company.industry} 주요 KPI 개선`,
          value: "매출/가입/전환 +10~15% 기여"
        }
      ]
    };
  },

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

// 간단한 마크다운 → HTML 변환
function markdownToHtml(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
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
