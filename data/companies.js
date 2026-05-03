/**
 * 스포츠 마케팅 기획서 대상 기업 데이터베이스
 * 매일 1개 기업씩 순환하며 기획서 제출 (24일 주기)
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
    name: "LG전자",
    industry: "전자/가전",
    category: "대기업",
    contact: "HE마케팅팀",
    sports: ["야구", "골프", "배드민턴"],
    budget_range: "3억~15억",
    key_message: "Life's Good - 스포츠와 함께하는 더 나은 삶의 기술",
    pain_points: ["삼성 대비 브랜드 인지도 격차", "가전 신규 카테고리 인지도 제고"],
    proposal_angle: "가전 체험과 스포츠 이벤트 결합 'Life's Good Sports Experience' 캠페인"
  },
  {
    id: 14,
    name: "신세계백화점",
    industry: "유통/리테일",
    category: "대기업",
    contact: "마케팅전략팀",
    sports: ["골프", "테니스", "피트니스"],
    budget_range: "2억~12억",
    key_message: "프리미엄 라이프스타일, 스포츠로 완성하다",
    pain_points: ["온라인 전환에 따른 오프라인 매장 방문 감소", "MZ세대 프리미엄 소비 유도"],
    proposal_angle: "백화점 공간 활용 프리미엄 스포츠 팝업 + VIP 스포츠 체험 프로그램"
  },
  {
    id: 15,
    name: "아모레퍼시픽",
    industry: "뷰티/화장품",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["요가", "러닝", "수영"],
    budget_range: "2억~10억",
    key_message: "아름다움과 건강, 스포츠 뷰티의 새로운 기준",
    pain_points: ["K-뷰티 글로벌 경쟁 심화", "액티브 뷰티 트렌드 대응"],
    proposal_angle: "여성 스포츠·웰니스 이벤트 공식 뷰티 파트너십 + 선수 앰배서더 협업"
  },
  {
    id: 16,
    name: "하이트진로",
    industry: "주류/음료",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["야구", "축구", "e스포츠"],
    budget_range: "3억~15억",
    key_message: "승리의 순간, 하이트진로와 함께",
    pain_points: ["주류 광고 규제 강화로 마케팅 제한", "저도주·비알코올 트렌드 대응"],
    proposal_angle: "스포츠 경기장 공식 음료 파트너 + 비알코올 라인업 스포츠 에너지 캠페인"
  },
  {
    id: 17,
    name: "크래프톤",
    industry: "게임/IT",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["e스포츠", "배드민턴", "사이클"],
    budget_range: "3억~20억",
    key_message: "게임과 현실을 잇는 스포츠 마케팅의 진화",
    pain_points: ["PUBG 이외 IP 다변화 필요", "e스포츠 생태계 확장"],
    proposal_angle: "PUBG 글로벌 e스포츠 리그와 현실 스포츠 크로스오버 캠페인"
  },
  {
    id: 18,
    name: "쿠팡",
    industry: "이커머스",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "배구", "마라톤"],
    budget_range: "5억~30억",
    key_message: "로켓배송처럼 빠른 스포츠 팬 경험",
    pain_points: ["쿠팡플레이 스포츠 콘텐츠 경쟁력 강화", "커머스·스포츠 연계 시너지 창출"],
    proposal_angle: "쿠팡플레이 스포츠 중계 연계 로켓배송 스포츠 굿즈 라이브커머스"
  },
  {
    id: 19,
    name: "토스(비바리퍼블리카)",
    industry: "핀테크",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["러닝", "자전거", "e스포츠"],
    budget_range: "2억~10억",
    key_message: "쉽고 빠른 금융처럼, 스포츠의 즐거움을 모두에게",
    pain_points: ["금융 앱 이탈률 감소", "20대 핵심 사용자 브랜드 락인"],
    proposal_angle: "러닝·챌린지 기반 금융 리워드 연동 '토스 스포츠 머니' 캠페인"
  },
  {
    id: 20,
    name: "제주항공",
    industry: "항공/여행",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["서핑", "마라톤", "골프"],
    budget_range: "1억~8억",
    key_message: "스포츠 여행의 새로운 날개, 제주항공",
    pain_points: ["저가항공 경쟁 심화", "국제선 노선 다변화 이미지 구축"],
    proposal_angle: "스포츠 투어리즘 연계 해외 마라톤·서핑 패키지 + 마일리지 스포츠 리워드"
  },
  {
    id: 21,
    name: "포스코",
    industry: "철강/소재",
    category: "대기업",
    contact: "홍보마케팅실",
    sports: ["야구", "축구", "배구"],
    budget_range: "2억~10억",
    key_message: "강철 같은 의지, 포스코가 응원합니다",
    pain_points: ["B2B 기업 소비자 브랜드 인지도 저하", "ESG 경영 이미지 가시화 필요"],
    proposal_angle: "포항·광양 지역 스포츠팀 후원 + 청소년 스포츠 인프라 ESG 캠페인"
  },
  {
    id: 22,
    name: "네이버",
    industry: "IT/플랫폼",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["e스포츠", "골프", "러닝"],
    budget_range: "3억~20억",
    key_message: "검색에서 스포츠까지, 네이버가 연결합니다",
    pain_points: ["네이버 스포츠 콘텐츠 플랫폼 차별화", "유튜브 대비 동영상 콘텐츠 경쟁력"],
    proposal_angle: "네이버 스포츠 라이브·클립 콘텐츠 기반 팬덤 커머스 마케팅"
  },
  {
    id: 23,
    name: "한화생명",
    industry: "보험/금융",
    category: "대기업",
    contact: "브랜드홍보팀",
    sports: ["야구", "e스포츠", "마라톤"],
    budget_range: "3억~15억",
    key_message: "당신의 미래를 지키는 파트너, 한화생명",
    pain_points: ["한화 이글스 구단주 스포츠 마케팅 시너지 극대화", "MZ세대 보험 관심도 제고"],
    proposal_angle: "한화 이글스 연계 통합 스포츠 마케팅 + e스포츠 후원으로 젊은층 공략"
  },
  {
    id: 24,
    name: "빙그레",
    industry: "식품/음료",
    category: "중견기업",
    contact: "마케팅팀",
    sports: ["마라톤", "수영", "배드민턴"],
    budget_range: "5000만~5억",
    key_message: "활기찬 스포츠 라이프, 빙그레가 함께합니다",
    pain_points: ["여름 시즌 외 매출 다변화", "건강 기능식품 이미지 구축"],
    proposal_angle: "마라톤·수영 대회 공식 후원 + 스포츠 웰니스 라이프스타일 브랜드 리브랜딩"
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
