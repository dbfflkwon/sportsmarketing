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
    name: "LG전자",
    industry: "전자/가전",
    category: "대기업",
    contact: "마케팅커뮤니케이션팀",
    sports: ["e스포츠", "배구", "골프"],
    budget_range: "5억~25억",
    key_message: "혁신 기술로 더 나은 삶, 스포츠로 더 가까운 LG",
    pain_points: ["프리미엄 가전 브랜드 포지셔닝 강화 필요", "글로벌 스포츠 마케팅 현지화 과제"],
    proposal_angle: "OLED TV 등 프리미엄 제품 연계 스포츠 경기장 몰입 체험 마케팅"
  },
  {
    id: 14,
    name: "신세계백화점",
    industry: "유통/리테일",
    category: "대기업",
    contact: "마케팅전략팀",
    sports: ["골프", "테니스", "승마"],
    budget_range: "2억~12억",
    key_message: "프리미엄 라이프스타일의 중심, 신세계",
    pain_points: ["백화점 방문객 감소 대응", "럭셔리 스포츠 연계 VIP 마케팅 필요"],
    proposal_angle: "골프·테니스 프리미엄 리그 공식 후원 + VIP 고객 초청 체험 이벤트"
  },
  {
    id: 15,
    name: "아모레퍼시픽",
    industry: "뷰티/화장품",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["러닝", "요가", "수영"],
    budget_range: "2억~10억",
    key_message: "아름다움과 건강을 함께, 액티브 뷰티 라이프",
    pain_points: ["건강·웰니스 트렌드 연계 브랜드 확장 필요", "MZ세대 뷰티 패러다임 변화 대응"],
    proposal_angle: "여성 러닝 크루·요가 커뮤니티 공식 뷰티 파트너 캠페인"
  },
  {
    id: 16,
    name: "하이트진로",
    industry: "주류",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "축구", "e스포츠"],
    budget_range: "3억~15억",
    key_message: "스포츠와 함께하는 즐거운 응원 문화",
    pain_points: ["주류 광고 규제 속 마케팅 돌파구 필요", "젊은층 소비 트렌드 변화 대응"],
    proposal_angle: "프로야구·K리그 공식 맥주 파트너십 + 응원 문화 UGC 콘텐츠 마케팅"
  },
  {
    id: 17,
    name: "쿠팡",
    industry: "이커머스",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["배구", "축구", "클라이밍"],
    budget_range: "5억~30억",
    key_message: "쿠팡과 함께 더 빠르게, 스포츠처럼",
    pain_points: ["쿠팡플레이 스포츠 콘텐츠 경쟁력 강화", "충성 고객 락인 전략 필요"],
    proposal_angle: "쿠팡플레이 스포츠 중계 연계 커머스 통합 팬 마케팅 플랫폼 구축"
  },
  {
    id: 18,
    name: "기아자동차",
    industry: "자동차",
    category: "대기업",
    contact: "글로벌마케팅팀",
    sports: ["테니스", "축구", "골프"],
    budget_range: "10억~40억",
    key_message: "Movement that inspires - 스포츠와 함께 달리는 기아",
    pain_points: ["글로벌 스포츠 후원 브랜드 일관성 유지 과제", "EV 전환 이미지 구축 필요"],
    proposal_angle: "테니스 4대 그랜드슬램 파트너십 + EV 코트사이드 모빌리티 체험관"
  },
  {
    id: 19,
    name: "LG유플러스",
    industry: "통신",
    category: "대기업",
    contact: "마케팅그룹",
    sports: ["e스포츠", "야구", "농구"],
    budget_range: "3억~20억",
    key_message: "U+로 연결되는 스포츠의 새로운 차원",
    pain_points: ["5G 프리미엄 서비스 차별화 필요", "MZ세대 통신사 선택 기준 변화 대응"],
    proposal_angle: "프로야구 공식 통신 파트너십 + U+ 스포츠 AR/VR 팬 서비스 론칭"
  },
  {
    id: 20,
    name: "오비맥주",
    industry: "주류/음료",
    category: "대기업",
    contact: "스포츠마케팅팀",
    sports: ["야구", "축구", "럭비"],
    budget_range: "5억~20억",
    key_message: "카스와 함께 더 짜릿한 스포츠 응원",
    pain_points: ["경쟁사 대비 스포츠 스폰서십 차별화 필요", "건강 음료 트렌드 속 포지셔닝"],
    proposal_angle: "K리그 타이틀 스폰서십 + 경기장 응원 문화 공식 음료 캠페인 구축"
  }
];

// 오늘의 기업 계산 (날짜 기반 순환)
function getTodayCompany() {
  const today = new Date();
  const startDate = new Date('2026-01-01');
  const dayDiff = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
  const index = dayDiff % COMPANIES.length;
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
