/**
 * 스포츠 마케팅 기획서 대상 기업 데이터베이스
 * 매일 1개 기업씩 순환하며 기획서 제출
 */
const COMPANIES = [
  {
    id: 1,
    name: "삼성전자",
    industry: "전자/IT",
    category: "대기업",
    contact: "마케팅 기획팀",
    sports: ["축구", "농구", "e스포츠"],
    budget_range: "5억~20억",
    key_message: "글로벌 브랜드 인지도 강화 및 MZ세대 타겟 마케팅",
    pain_points: ["젊은층 브랜드 친밀도 하락", "경쟁사 대비 스포츠 마케팅 약화"],
    proposal_angle: "e스포츠 + 전통 스포츠 융합 캠페인으로 전세대 아우르는 브랜드 전략"
  },
  {
    id: 2,
    name: "현대자동차",
    industry: "자동차",
    category: "대기업",
    contact: "브랜드전략팀",
    sports: ["축구", "골프", "모터스포츠"],
    budget_range: "10억~50억",
    key_message: "친환경 미래 모빌리티 이미지 구축",
    pain_points: ["전기차 전환 이미지 메이킹 필요", "글로벌 스포츠 후원 ROI 측정 어려움"],
    proposal_angle: "친환경 스포츠 이벤트 연계 EV 브랜드 체험 마케팅"
  },
  {
    id: 3,
    name: "KB국민은행",
    industry: "금융",
    category: "대기업",
    contact: "마케팅부",
    sports: ["야구", "농구", "피겨스케이팅"],
    budget_range: "3억~15억",
    key_message: "신뢰와 친근함을 동시에 전달하는 금융 브랜드",
    pain_points: ["디지털 금융 경쟁 심화", "청년층 고객 유입 필요"],
    proposal_angle: "스포츠 선수 연계 청년 금융 리터러시 캠페인"
  },
  {
    id: 4,
    name: "롯데칠성음료",
    industry: "식음료",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["야구", "축구", "마라톤"],
    budget_range: "2억~10억",
    key_message: "스포츠와 함께하는 활력 있는 라이프스타일",
    pain_points: ["탄산음료 건강 이슈 대응", "스포츠 음료 시장 점유율 확대"],
    proposal_angle: "마라톤·트레일러닝 공식 음료 파트너십 + SNS 챌린지 연동"
  },
  {
    id: 5,
    name: "나이키코리아",
    industry: "스포츠용품",
    category: "외국계",
    contact: "마케팅팀",
    sports: ["육상", "농구", "축구", "테니스"],
    budget_range: "5억~30억",
    key_message: "Just Do It - 도전과 영감의 스포츠 문화",
    pain_points: ["로컬 브랜드 성장에 따른 시장 방어", "한국 특화 콘텐츠 부족"],
    proposal_angle: "한국 로컬 선수/인플루언서 중심 커뮤니티 스포츠 마케팅"
  },
  {
    id: 6,
    name: "CJ ENM",
    industry: "미디어/엔터",
    category: "대기업",
    contact: "스포츠콘텐츠팀",
    sports: ["e스포츠", "격투기", "농구"],
    budget_range: "3억~20억",
    key_message: "엔터테인먼트와 스포츠의 경계를 허무는 콘텐츠",
    pain_points: ["OTT 경쟁 심화", "스포츠 콘텐츠 IP 확보 필요"],
    proposal_angle: "e스포츠 리그 + 리얼리티 콘텐츠 결합 오리지널 IP 기획"
  },
  {
    id: 7,
    name: "SK텔레콤",
    industry: "통신",
    category: "대기업",
    contact: "마케팅그룹",
    sports: ["e스포츠", "농구", "축구"],
    budget_range: "5억~25억",
    key_message: "5G 기술로 더 가까워지는 스포츠 경험",
    pain_points: ["5G 킬러콘텐츠 부재", "브랜드 차별화 어려움"],
    proposal_angle: "5G·XR 기술 활용 스포츠 라이브 몰입 체험 플랫폼"
  },
  {
    id: 8,
    name: "농심",
    industry: "식품",
    category: "대기업",
    contact: "마케팅실",
    sports: ["야구", "씨름", "e스포츠"],
    budget_range: "1억~8억",
    key_message: "한국인의 든든한 에너지, 스포츠와 함께",
    pain_points: ["건강식 트렌드 대응", "젊은층 소비 감소"],
    proposal_angle: "한국 전통 스포츠(씨름) + e스포츠 팬덤 공략 한국 정체성 마케팅"
  },
  {
    id: 9,
    name: "카카오",
    industry: "IT/플랫폼",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["e스포츠", "골프", "러닝"],
    budget_range: "3억~15억",
    key_message: "모두와 함께하는 디지털 스포츠 라이프",
    pain_points: ["카카오 게임/스포츠 플랫폼 활성화", "B2C 브랜드 호감도 회복"],
    proposal_angle: "카카오 서비스 연계 생활 스포츠 챌린지 플랫폼 캠페인"
  },
  {
    id: 10,
    name: "GS리테일",
    industry: "유통",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["마라톤", "자전거", "등산"],
    budget_range: "1억~5억",
    key_message: "일상 속 건강한 습관, GS25와 함께",
    pain_points: ["편의점 차별화", "건강 트렌드 연계 필요"],
    proposal_angle: "전국 GS25 거점 활용 생활 스포츠 스탬프 투어 & 운동 챌린지"
  },
  {
    id: 11,
    name: "한국야쿠르트(hy)",
    industry: "식품/음료",
    category: "중견기업",
    contact: "마케팅팀",
    sports: ["테니스", "배드민턴", "사이클"],
    budget_range: "5000만~3억",
    key_message: "건강한 발효 과학으로 스포츠 퍼포먼스 지원",
    pain_points: ["브랜드 이미지 현대화", "젊은층 타겟 확장"],
    proposal_angle: "테니스·배드민턴 아마추어 리그 공식 후원 + 건강 챌린지 연동"
  },
  {
    id: 12,
    name: "현대해상",
    industry: "보험",
    category: "대기업",
    contact: "브랜드홍보팀",
    sports: ["골프", "마라톤", "수영"],
    budget_range: "2억~10억",
    key_message: "안전하고 건강한 삶을 지키는 파트너",
    pain_points: ["보험 부정적 이미지 탈피", "건강보험 시장 확대"],
    proposal_angle: "건강 마라톤 대회 후원 + 완주 연계 보험 혜택 캠페인"
  },
  {
    id: 13,
    name: "네이버",
    industry: "IT/플랫폼",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["e스포츠", "골프", "러닝"],
    budget_range: "5억~25억",
    key_message: "연결을 통해 더 넓어지는 스포츠 세계",
    pain_points: ["플랫폼 내 스포츠 콘텐츠 경쟁력 강화 필요", "글로벌 대비 스포츠 데이터 서비스 약화"],
    proposal_angle: "네이버 스포츠 데이터·중계·커뮤니티 통합 팬 플랫폼 론칭 마케팅"
  },
  {
    id: 14,
    name: "LG전자",
    industry: "전자/가전",
    category: "대기업",
    contact: "글로벌마케팅팀",
    sports: ["축구", "골프", "올림픽"],
    budget_range: "5억~30억",
    key_message: "LG OLED와 함께하는 최고의 스포츠 관람 경험",
    pain_points: ["프리미엄 TV 시장 점유율 경쟁 심화", "스포츠 시청 경험과 제품 연계 부족"],
    proposal_angle: "OLED TV 프리미엄 스포츠 시청 체험 캠페인 + 경기장 LG 체험존 운영"
  },
  {
    id: 15,
    name: "기아",
    industry: "자동차",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["테니스", "축구", "e스포츠"],
    budget_range: "8억~40억",
    key_message: "Movement that inspires - 영감을 주는 스포츠와 모빌리티",
    pain_points: ["현대차 그룹 내 브랜드 차별화", "글로벌 스포츠 후원 성과 가시화"],
    proposal_angle: "글로벌 테니스 메이저 대회 연계 전기차 체험 마케팅 + 한국 선수 앰배서더"
  },
  {
    id: 16,
    name: "신한은행",
    industry: "금융",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "골프", "마라톤"],
    budget_range: "3억~15억",
    key_message: "함께 성장하는 금융, 스포츠로 연결되는 신뢰",
    pain_points: ["디지털 뱅킹 전환 가속화 필요", "MZ세대 신규 고객 유치 강화"],
    proposal_angle: "프로야구 시즌 연계 신한 SOL 앱 신규 가입 이벤트 + 골프 아마추어 대회 후원"
  },
  {
    id: 17,
    name: "이마트",
    industry: "유통/리테일",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["마라톤", "자전거", "수영"],
    budget_range: "2억~10억",
    key_message: "건강한 라이프스타일의 시작, 이마트와 함께",
    pain_points: ["온라인 유통 경쟁 대응", "오프라인 매장 집객력 강화 필요"],
    proposal_angle: "전국 이마트 거점 트라이애슬론·생활 스포츠 대회 운영 + 건강식품 연계 마케팅"
  },
  {
    id: 18,
    name: "CJ제일제당",
    industry: "식품/생활",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "배구", "헬스"],
    budget_range: "3억~15억",
    key_message: "최고의 퍼포먼스를 위한 최고의 식품",
    pain_points: ["건강 기능 식품 시장 경쟁 심화", "스포츠 선수·팬 연계 브랜드 인지도 강화"],
    proposal_angle: "프로 구단 공식 영양 파트너십 + 선수 밀착 식단 콘텐츠 시리즈"
  },
  {
    id: 19,
    name: "아모레퍼시픽",
    industry: "뷰티/화장품",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["테니스", "수영", "요가"],
    budget_range: "3억~20억",
    key_message: "스포츠 뷰티, 활동적인 삶을 아름답게",
    pain_points: ["액티브 뷰티 시장 신규 카테고리 공략", "MZ세대 스포츠 라이프스타일 연계 브랜드 확장"],
    proposal_angle: "액티브 뷰티 라인 런칭 연계 스포츠 인플루언서 챌린지 + 테니스 코트 팝업"
  },
  {
    id: 20,
    name: "쿠팡",
    industry: "이커머스",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["e스포츠", "야구", "축구"],
    budget_range: "5억~30억",
    key_message: "로켓배송으로 만나는 스포츠 쇼핑의 새 기준",
    pain_points: ["스포츠용품 카테고리 점유율 확대", "쿠팡플레이 스포츠 중계 콘텐츠 활성화"],
    proposal_angle: "쿠팡플레이 스포츠 중계 연계 쇼핑 이벤트 + 스포츠 유니폼 할인 라이브커머스"
  },
  {
    id: 21,
    name: "KT",
    industry: "통신",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["e스포츠", "야구", "농구"],
    budget_range: "5억~20억",
    key_message: "KT 5G로 완성되는 몰입형 스포츠 경험",
    pain_points: ["5G 서비스 차별화 콘텐츠 부족", "KT위즈 구단 시너지 마케팅 필요"],
    proposal_angle: "KT위즈 구단 연계 5G AR 경기장 체험 + KBO 공식 데이터 파트너십"
  },
  {
    id: 22,
    name: "한국타이어",
    industry: "타이어/모빌리티",
    category: "대기업",
    contact: "글로벌마케팅팀",
    sports: ["모터스포츠", "사이클", "마라톤"],
    budget_range: "3억~15억",
    key_message: "더 빠르고, 더 안전하게 - 한국타이어와 스포츠",
    pain_points: ["글로벌 타이어 브랜드와의 인지도 격차", "모터스포츠 팬덤 연계 브랜드 강화"],
    proposal_angle: "국제 모터스포츠 공식 타이어 파트너 + 사이클 아마추어 대회 후원 패키지"
  },
  {
    id: 23,
    name: "풀무원",
    industry: "식품/건강",
    category: "중견기업",
    contact: "마케팅팀",
    sports: ["마라톤", "요가", "수영"],
    budget_range: "1억~7억",
    key_message: "자연·건강·스포츠 - 풀무원이 추구하는 건강한 삶",
    pain_points: ["건강식 브랜드 포지셔닝 강화", "액티브 시니어·MZ 동시 공략 필요"],
    proposal_angle: "건강 마라톤 공식 식품 파트너 + 비건 스포츠 영양식 챌린지 캠페인"
  },
  {
    id: 24,
    name: "배달의민족",
    industry: "IT/플랫폼",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["e스포츠", "농구", "축구"],
    budget_range: "3억~20억",
    key_message: "경기 직관은 배민으로, 스포츠와 배달의 완벽한 조합",
    pain_points: ["플랫폼 이용자 스포츠 시즌 집중 프로모션 필요", "경쟁 배달 플랫폼 대비 차별화"],
    proposal_angle: "스포츠 시즌 경기장 주변 배달 특화 서비스 + 팬 파티 배달 챌린지"
  },
  {
    id: 25,
    name: "신세계",
    industry: "유통/백화점",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["골프", "테니스", "피겨스케이팅"],
    budget_range: "3억~15억",
    key_message: "프리미엄 라이프스타일과 스포츠의 만남",
    pain_points: ["프리미엄 스포츠 용품 카테고리 강화", "VIP 고객 스포츠 체험 이벤트 부족"],
    proposal_angle: "신세계 프리미엄 골프·테니스 라운지 운영 + 스포츠 명품 브랜드 팝업"
  },
  {
    id: 26,
    name: "하나금융그룹",
    industry: "금융",
    category: "대기업",
    contact: "브랜드전략팀",
    sports: ["축구", "골프", "배구"],
    budget_range: "3억~15억",
    key_message: "하나가 되는 순간, 스포츠와 금융의 연결",
    pain_points: ["글로벌 금융 브랜드 인지도 강화", "스포츠 팬덤과 금융 서비스 연결 부족"],
    proposal_angle: "K리그 공식 금융 파트너십 + 글로벌 축구 클럽 연계 하나카드 이벤트"
  },
  {
    id: 27,
    name: "오뚜기",
    industry: "식품",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "마라톤", "씨름"],
    budget_range: "1억~6억",
    key_message: "오뚜기와 함께라면, 스포츠도 맛있다",
    pain_points: ["브랜드 이미지 스포츠 연계 부족", "젊은층 타겟 캠페인 필요"],
    proposal_angle: "프로야구 경기장 '오뚜기 라면존' 운영 + 마라톤 완주 후 라면 이벤트"
  },
  {
    id: 28,
    name: "LG U+",
    industry: "통신",
    category: "대기업",
    contact: "마케팅그룹",
    sports: ["e스포츠", "야구", "배구"],
    budget_range: "3억~15억",
    key_message: "U+만의 스포츠 콘텐츠, 더 가깝게 더 생생하게",
    pain_points: ["이동통신 3위 이미지 극복", "스포츠 콘텐츠 플랫폼 차별화 필요"],
    proposal_angle: "U+ e스포츠 아레나 운영 + 프로야구 인터랙티브 중계 서비스 마케팅"
  },
  {
    id: 29,
    name: "POSCO",
    industry: "철강/소재",
    category: "대기업",
    contact: "홍보마케팅팀",
    sports: ["축구", "역도", "씨름"],
    budget_range: "2억~10억",
    key_message: "강철 같은 의지, 스포츠와 함께 더 강하게",
    pain_points: ["B2B 기업 이미지의 일반 소비자 친밀도 강화", "ESG 스포츠 후원 활동 가시화"],
    proposal_angle: "포항 스틸러스 연계 지역 스포츠 생태계 조성 + 철강 소재 스포츠용품 기술 홍보"
  },
  {
    id: 30,
    name: "삼성생명",
    industry: "보험/금융",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["농구", "마라톤", "수영"],
    budget_range: "2억~10억",
    key_message: "건강한 삶의 든든한 동반자, 삼성생명",
    pain_points: ["생명보험 브랜드 친근감 제고", "건강관리 서비스와 스포츠 연계 필요"],
    proposal_angle: "삼성생명 블루팡스 농구단 연계 건강검진 캠페인 + 마라톤 완주 보험 혜택"
  }
];

// 오늘의 기업 계산 (날짜 기반 순환)
function getTodayCompany() {
  const today = new Date();
  const startDate = new Date('2026-01-01');
  const dayDiff = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
  const index = ((dayDiff % COMPANIES.length) + COMPANIES.length) % COMPANIES.length;
  return COMPANIES[index];
}

// 특정 날짜의 기업
function getCompanyByDate(date) {
  const startDate = new Date('2026-01-01');
  const dayDiff = Math.floor((date - startDate) / (1000 * 60 * 60 * 24));
  const index = ((dayDiff % COMPANIES.length) + COMPANIES.length) % COMPANIES.length;
  return COMPANIES[index];
}

// 향후 N일의 스케줄
function getSchedule(days = 7) {
  const schedule = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    schedule.push({
      date: date,
      company: getCompanyByDate(date)
    });
  }
  return schedule;
}

// ── 제출 현황 추적 (localStorage) ──
const SUBMISSION_KEY = 'sportsmarketing_submissions';

function getSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(SUBMISSION_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveSubmissions(data) {
  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(data));
}

function markSubmitted(dateStr, company) {
  const submissions = getSubmissions();
  submissions[dateStr] = {
    companyId: company.id,
    companyName: company.name,
    industry: company.industry,
    budget_range: company.budget_range,
    submittedAt: new Date().toISOString()
  };
  saveSubmissions(submissions);
}

function cancelSubmission(dateStr) {
  const submissions = getSubmissions();
  delete submissions[dateStr];
  saveSubmissions(submissions);
}

function getSubmission(dateStr) {
  return getSubmissions()[dateStr] || null;
}

function isSubmitted(dateStr) {
  return !!getSubmissions()[dateStr];
}

function getSubmittedCountThisMonth() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  return Object.entries(getSubmissions()).filter(([dateStr]) => {
    const d = new Date(dateStr);
    return d.getFullYear() === year && d.getMonth() === month;
  }).length;
}

function getSubmittedCountThisYear() {
  const year = new Date().getFullYear();
  return Object.entries(getSubmissions()).filter(([dateStr]) => {
    return new Date(dateStr).getFullYear() === year;
  }).length;
}

function toDateStr(date) {
  return date.toISOString().slice(0, 10);
}
