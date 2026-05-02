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
    name: "신세계",
    industry: "유통/백화점",
    category: "대기업",
    contact: "마케팅전략팀",
    sports: ["피겨스케이팅", "골프", "배드민턴"],
    budget_range: "2억~12억",
    key_message: "프리미엄 라이프스타일과 스포츠의 품격 있는 만남",
    pain_points: ["프리미엄 이미지 강화 필요", "MZ세대 오프라인 방문 유도"],
    proposal_angle: "프리미엄 스포츠 VIP 체험 패키지 + 백화점 내 스포츠 팝업 스토어"
  },
  {
    id: 14,
    name: "LG전자",
    industry: "전자/가전",
    category: "대기업",
    contact: "글로벌마케팅팀",
    sports: ["축구", "테니스", "골프"],
    budget_range: "5억~25억",
    key_message: "LG 기술로 더 스마트하게 즐기는 스포츠",
    pain_points: ["삼성 대비 스포츠 마케팅 존재감 부족", "TV·가전 스포츠 연계 콘텐츠 필요"],
    proposal_angle: "LG OLED TV 연계 스포츠 중계 체험존 + 스마트홈 스포츠 라이프 캠페인"
  },
  {
    id: 15,
    name: "아디다스코리아",
    industry: "스포츠용품",
    category: "외국계",
    contact: "마케팅팀",
    sports: ["축구", "러닝", "트레이닝", "스트리트"],
    budget_range: "3억~20억",
    key_message: "Impossible is Nothing - 한계를 넘는 한국 스포츠 정신",
    pain_points: ["나이키 대비 한국 시장 점유율 회복", "한국 청년 커뮤니티 재연결"],
    proposal_angle: "한국 로컬 스트리트 스포츠 문화 발굴 + 청년 선수 육성 스토리 캠페인"
  },
  {
    id: 16,
    name: "하이트진로",
    industry: "주류/음료",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "축구", "볼링"],
    budget_range: "2억~10억",
    key_message: "승리의 순간, 함께하는 하이트진로",
    pain_points: ["스포츠 후원 고객 경험 차별화", "건강 트렌드 대응 이미지 변신"],
    proposal_angle: "야구 시즌 공식 후원 + 경기 후 '승리의 한 잔' 팬 파티 이벤트"
  },
  {
    id: 17,
    name: "한국타이어앤테크놀로지",
    industry: "자동차부품",
    category: "대기업",
    contact: "글로벌브랜드팀",
    sports: ["모터스포츠", "사이클", "트라이애슬론"],
    budget_range: "3억~15억",
    key_message: "도로 위 모든 도전을 지지하는 기술",
    pain_points: ["B2C 브랜드 인지도 부족", "프리미엄 타이어 이미지 구축"],
    proposal_angle: "F1/WRC 공식 후원사 한국 캠페인 연계 + 모터스포츠 팬덤 체험 이벤트"
  },
  {
    id: 18,
    name: "넷마블",
    industry: "게임",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["e스포츠", "배구", "농구"],
    budget_range: "2억~12억",
    key_message: "게임과 스포츠, 새로운 엔터테인먼트의 경계",
    pain_points: ["e스포츠 외 일반 스포츠 팬 접근 필요", "게임사 이미지 다양화"],
    proposal_angle: "게임 IP 활용 스포츠 콜라보 이벤트 + e스포츠 아마추어 토너먼트 개최"
  },
  {
    id: 19,
    name: "우아한형제들",
    industry: "플랫폼/배달",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["마라톤", "사이클", "러닝"],
    budget_range: "2억~10억",
    key_message: "배달이 있는 곳에 스포츠의 에너지가 있다",
    pain_points: ["배달앱 과잉 경쟁 속 차별화", "건강·활동적 브랜드 이미지 구축"],
    proposal_angle: "배달 라이더 응원 마라톤 + 건강 음식 파트너 레이스 스폰서십"
  },
  {
    id: 20,
    name: "아모레퍼시픽",
    industry: "뷰티/화장품",
    category: "대기업",
    contact: "마케팅전략팀",
    sports: ["마라톤", "요가", "여성 스포츠"],
    budget_range: "2억~12억",
    key_message: "건강한 아름다움을 응원하는 스포츠 뷰티 캠페인",
    pain_points: ["MZ 여성 스포츠 라이프스타일 트렌드 연계", "브랜드 신선도 제고"],
    proposal_angle: "여성 마라톤·요가 대회 공식 뷰티 파트너 + 스포츠 뷰티 루틴 콘텐츠 캠페인"
  },
  {
    id: 21,
    name: "이마트",
    industry: "유통/마트",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["야구", "마라톤", "생활 스포츠"],
    budget_range: "1억~8억",
    key_message: "이마트와 함께하는 건강한 스포츠 생활",
    pain_points: ["온라인 쇼핑 전환 방어", "가족 고객 오프라인 방문 유도"],
    proposal_angle: "전국 이마트 주차장 활용 가족 스포츠 페스티벌 + 스포츠 용품 할인 연동"
  },
  {
    id: 22,
    name: "두산에너빌리티",
    industry: "중공업/에너지",
    category: "대기업",
    contact: "홍보팀",
    sports: ["야구", "축구"],
    budget_range: "3억~15억",
    key_message: "두산의 에너지로 대한민국 스포츠를 응원합니다",
    pain_points: ["그룹 이미지 현대화", "두산 베어스 팬덤 활용 브랜드 시너지"],
    proposal_angle: "두산 베어스 공식 파트너십 강화 + 친환경 에너지 테마 스포츠 CSR 캠페인"
  },
  {
    id: 23,
    name: "한화생명",
    industry: "보험/금융",
    category: "대기업",
    contact: "브랜드팀",
    sports: ["야구", "농구", "테니스"],
    budget_range: "2억~12억",
    key_message: "한화생명과 함께, 더 건강하고 안전한 인생 게임",
    pain_points: ["한화 이글스 팬덤 브랜드 연결", "젊은층 생명보험 인식 제고"],
    proposal_angle: "한화 이글스 공식 생명보험 파트너 + 야구팬 건강 캠페인 연동"
  },
  {
    id: 24,
    name: "KT",
    industry: "통신",
    category: "대기업",
    contact: "마케팅전략팀",
    sports: ["농구", "e스포츠", "야구"],
    budget_range: "5억~20억",
    key_message: "KT 네트워크로 연결되는 스포츠 팬 커뮤니티",
    pain_points: ["KT 위즈·KT 소닉붐 팬덤 활성화", "5G 스포츠 서비스 차별화"],
    proposal_angle: "KT 스포츠단 통합 팬 플랫폼 구축 + 5G 기반 경기장 몰입 서비스"
  },
  {
    id: 25,
    name: "LG유플러스",
    industry: "통신",
    category: "대기업",
    contact: "스포츠마케팅팀",
    sports: ["e스포츠", "축구", "아이스하키"],
    budget_range: "3억~18억",
    key_message: "U+가 있어 스포츠가 더 즐겁다",
    pain_points: ["SKT 대비 스포츠 마케팅 차별화", "U+ 스포츠 콘텐츠 서비스 홍보"],
    proposal_angle: "e스포츠 독점 중계 + 아이스하키 국가대표 후원 언더독 스토리 마케팅"
  },
  {
    id: 26,
    name: "포스코인터내셔널",
    industry: "철강/무역",
    category: "대기업",
    contact: "홍보팀",
    sports: ["축구", "사이클", "트라이애슬론"],
    budget_range: "2억~10억",
    key_message: "강철같은 의지로 도전하는 스포츠 정신",
    pain_points: ["B2B 기업 이미지 대중 친화도 향상", "그룹 브랜드 통합 캠페인"],
    proposal_angle: "전남 드래곤즈 후원 연계 지역사회 스포츠 인프라 지원 캠페인"
  },
  {
    id: 27,
    name: "오리온",
    industry: "식품/제과",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["야구", "농구", "볼링"],
    budget_range: "1억~6억",
    key_message: "오리온 초코파이, 팬들의 달콤한 응원간식",
    pain_points: ["스낵 시장 경쟁 심화", "스포츠 관람 문화와 브랜드 연결"],
    proposal_angle: "KBO·KBL 경기장 공식 스낵 파트너 + 팬들의 '응원 간식' UGC 캠페인"
  },
  {
    id: 28,
    name: "스타벅스코리아",
    industry: "F&B/커피",
    category: "외국계",
    contact: "마케팅팀",
    sports: ["러닝", "사이클", "요가"],
    budget_range: "2억~10억",
    key_message: "스타벅스와 함께하는 액티브 라이프",
    pain_points: ["커피 시장 경쟁 심화", "건강·라이프스타일 브랜드 포지셔닝"],
    proposal_angle: "전국 러닝 크루 공식 After-Run Café 파트너 + 스타벅스 러닝 챌린지 앱 연동"
  },
  {
    id: 29,
    name: "쿠팡",
    industry: "이커머스",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["e스포츠", "야구", "축구"],
    budget_range: "5억~30억",
    key_message: "로켓배송처럼 빠른 스포츠 팬 서비스",
    pain_points: ["쿠팡플레이 스포츠 콘텐츠 홍보", "스포츠 용품 카테고리 성장"],
    proposal_angle: "쿠팡플레이 K리그 중계 연계 팬 경험 캠페인 + 스포츠 굿즈 로켓배송 프로모션"
  },
  {
    id: 30,
    name: "비바리퍼블리카(토스)",
    industry: "핀테크",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["e스포츠", "골프", "테니스"],
    budget_range: "3억~15억",
    key_message: "토스로 간편하게, 스포츠는 더 즐겁게",
    pain_points: ["간편결제 경쟁 심화", "스포츠 팬 결제 경험 접점 확보"],
    proposal_angle: "경기장 공식 간편결제 파트너 + 스포츠 티켓·굿즈 토스 결제 혜택 캠페인"
  }
];

// ── 제출 이력 관리 (localStorage) ──
const SUBMIT_KEY = 'sportsmarketing_submitted';

function getSubmittedDates() {
  try { return JSON.parse(localStorage.getItem(SUBMIT_KEY) || '[]'); }
  catch { return []; }
}

function isDateSubmitted(dateStr) {
  return getSubmittedDates().includes(dateStr);
}

function toggleDateSubmitted(dateStr) {
  let dates = getSubmittedDates();
  if (dates.includes(dateStr)) {
    dates = dates.filter(d => d !== dateStr);
  } else {
    dates.push(dateStr);
  }
  localStorage.setItem(SUBMIT_KEY, JSON.stringify(dates));
  return !dates.includes(dateStr) ? false : true; // return new state
}

function getSubmittedCountThisMonth() {
  const now = new Date();
  const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  return getSubmittedDates().filter(d => d.startsWith(prefix)).length;
}

function getSubmittedCountTotal() {
  return getSubmittedDates().length;
}

// ── 날짜 기반 기업 순환 ──
function getTodayCompany() {
  const today = new Date();
  const startDate = new Date('2026-01-01');
  const dayDiff = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
  const index = ((dayDiff % COMPANIES.length) + COMPANIES.length) % COMPANIES.length;
  return COMPANIES[index];
}

function getCompanyByDate(date) {
  const startDate = new Date('2026-01-01');
  const dayDiff = Math.floor((date - startDate) / (1000 * 60 * 60 * 24));
  const index = ((dayDiff % COMPANIES.length) + COMPANIES.length) % COMPANIES.length;
  return COMPANIES[index];
}

function getDateStrForDay(date) {
  return date.toISOString().slice(0, 10);
}

function getSchedule(days = 7) {
  const schedule = [];
  const today = new Date();
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    schedule.push({ date, company: getCompanyByDate(date) });
  }
  return schedule;
}
