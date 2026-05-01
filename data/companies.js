/**
 * 스포츠 마케팅 기획서 대상 기업 데이터베이스
 * 매일 1개 기업씩 순환하며 기획서 제출 (30개 기업 = 한 달 완전 순환)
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
    proposal_angle: "e스포츠 + 전통 스포츠 융합 캠페인으로 전세대 아우르는 브랜드 전략",
    market_size: "국내 전자제품 시장 약 42조원",
    target_event: "T1·젠지 프로게임단 공동 캠페인, K리그 공식 스폰서"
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
    proposal_angle: "친환경 스포츠 이벤트 연계 EV 브랜드 체험 마케팅",
    market_size: "국내 자동차 시장 약 180만대/년",
    target_event: "FIFA 월드컵 스폰서십 연장, 전기차 E-Prix 레이싱 연계"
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
    proposal_angle: "스포츠 선수 연계 청년 금융 리터러시 캠페인",
    market_size: "국내 리테일 금융 고객 5,000만 명",
    target_event: "KBO 리그 공식 후원, 동계올림픽 국가대표팀 지원"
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
    proposal_angle: "마라톤·트레일러닝 공식 음료 파트너십 + SNS 챌린지 연동",
    market_size: "국내 스포츠음료 시장 약 5,500억원",
    target_event: "서울마라톤 공식 음료, 롯데 자이언츠 연계 야구 팬 이벤트"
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
    proposal_angle: "한국 로컬 선수/인플루언서 중심 커뮤니티 스포츠 마케팅",
    market_size: "국내 스포츠용품 시장 약 7조원",
    target_event: "한국 국가대표팀 기어 파트너십, 서울 나이키 런 클럽"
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
    proposal_angle: "e스포츠 리그 + 리얼리티 콘텐츠 결합 오리지널 IP 기획",
    market_size: "국내 스포츠 미디어 시장 약 1.2조원",
    target_event: "LCK 공식 중계 파트너, UFC 코리아 독점 방영권"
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
    proposal_angle: "5G·XR 기술 활용 스포츠 라이브 몰입 체험 플랫폼",
    market_size: "국내 통신 가입자 5,700만 회선",
    target_event: "T1 e스포츠 모기업 연계 마케팅, 5G 스타디움 기술 시연"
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
    proposal_angle: "한국 전통 스포츠(씨름) + e스포츠 팬덤 공략 한국 정체성 마케팅",
    market_size: "국내 라면 시장 약 2.5조원",
    target_event: "KBO 구장 내 너구리 챌린지, 씨름 전국대회 타이틀 스폰서"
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
    proposal_angle: "카카오 서비스 연계 생활 스포츠 챌린지 플랫폼 캠페인",
    market_size: "카카오 월간 활성 사용자 4,500만 명",
    target_event: "카카오VX 골프 예약 연계 투어 스폰서, 카카오페이 러닝 리워드"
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
    proposal_angle: "전국 GS25 거점 활용 생활 스포츠 스탬프 투어 & 운동 챌린지",
    market_size: "GS25 전국 점포 수 17,000개 이상",
    target_event: "GS25 러닝크루 전국 대회, 한국자전거연맹 파트너십"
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
    proposal_angle: "테니스·배드민턴 아마추어 리그 공식 후원 + 건강 챌린지 연동",
    market_size: "국내 프로바이오틱스 시장 약 6,000억원",
    target_event: "hy컵 전국 아마추어 테니스 대회 창설, 배드민턴 동호회 연계"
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
    proposal_angle: "건강 마라톤 대회 후원 + 완주 연계 보험 혜택 캠페인",
    market_size: "국내 손해보험 시장 약 110조원",
    target_event: "현대해상 마라톤 대회 창설, KLPGA 공식 파트너"
  },
  {
    id: 13,
    name: "LG생활건강",
    industry: "뷰티/생활",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["수영", "피트니스", "요가"],
    budget_range: "2억~12억",
    key_message: "건강한 아름다움과 액티브 라이프스타일의 만남",
    pain_points: ["뷰티 + 스포츠 라이프스타일 연결 부재", "남성 시장 확장 필요"],
    proposal_angle: "액티브 뷰티 컨셉 피트니스 인플루언서 연계 캠페인",
    market_size: "국내 뷰티 시장 약 15조원",
    target_event: "국제 수영 대회 공식 뷰티 파트너, 피트니스 엑스포 참여"
  },
  {
    id: 14,
    name: "오뚜기",
    industry: "식품",
    category: "대기업",
    contact: "홍보팀",
    sports: ["야구", "마라톤", "배구"],
    budget_range: "1억~6억",
    key_message: "오뚜기와 함께하는 힘찬 도전 정신",
    pain_points: ["브랜드 이미지 현대화 필요", "젊은 소비자 접점 확대"],
    proposal_angle: "국민 식품 브랜드 감성 스포츠 마케팅 - 끝까지 일어서는 오뚝이 정신",
    market_size: "국내 가공식품 시장 약 20조원",
    target_event: "V리그 배구 대회 공식 후원, 마라톤 완주 지원 먹거리 파트너"
  },
  {
    id: 15,
    name: "KIA타이거즈",
    industry: "스포츠구단",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "e스포츠", "축구"],
    budget_range: "3억~15억",
    key_message: "최강 팬덤과 함께 만드는 승리의 문화",
    pain_points: ["팬 참여형 마케팅 강화", "비시즌 팬덤 유지 전략 필요"],
    proposal_angle: "야구 + e스포츠 팬 크로스오버 마케팅으로 연중 팬덤 활성화",
    market_size: "KBO 리그 연간 관중 수 800만 명",
    target_event: "KIA타이거즈 e스포츠 팀 창단 지원, 광주 팬 페스티벌 기획"
  },
  {
    id: 16,
    name: "신세계그룹",
    industry: "유통/리테일",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["골프", "테니스", "피겨스케이팅"],
    budget_range: "5억~25억",
    key_message: "프리미엄 라이프스타일과 스포츠의 격조 있는 만남",
    pain_points: ["프리미엄 브랜드 이미지 강화", "VIP 고객 충성도 제고"],
    proposal_angle: "신세계 프리미엄 스포츠 클럽 창설 - 골프·테니스 VIP 라운지 연계",
    market_size: "국내 백화점 시장 약 33조원",
    target_event: "신세계 오픈 골프 토너먼트 창설, 프리미엄 테니스 리그 타이틀"
  },
  {
    id: 17,
    name: "하이트진로",
    industry: "주류",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "축구", "e스포츠"],
    budget_range: "3억~18억",
    key_message: "진짜 남자의 스포츠, 진짜 맛의 맥주",
    pain_points: ["주류 광고 규제 대응", "젊은층 맥주 소비 감소"],
    proposal_angle: "스포츠 관람 문화 자체를 브랜드화 - 경기장 팬 존 하이트 경험 마케팅",
    market_size: "국내 맥주 시장 약 3.5조원",
    target_event: "K리그 공식 맥주 파트너, 야구 경기장 하이트존 운영"
  },
  {
    id: 18,
    name: "네이버",
    industry: "IT/플랫폼",
    category: "대기업",
    contact: "마케팅그룹",
    sports: ["e스포츠", "러닝", "자전거"],
    budget_range: "3억~20억",
    key_message: "네이버와 함께 더 스마트하게 즐기는 스포츠",
    pain_points: ["네이버 스포츠 플랫폼 차별화", "유튜브 대비 스포츠 콘텐츠 경쟁력"],
    proposal_angle: "네이버 스포츠 라이브 + AI 분석 서비스 강화 마케팅 캠페인",
    market_size: "네이버 스포츠 월간 방문자 2,000만 명",
    target_event: "네이버 스포츠 오리지널 다큐 제작, AI 분석 LCK 독점 중계"
  },
  {
    id: 19,
    name: "코카콜라코리아",
    industry: "음료",
    category: "외국계",
    contact: "마케팅팀",
    sports: ["올림픽", "축구", "야구"],
    budget_range: "5억~30억",
    key_message: "스포츠와 함께하는 순간의 행복",
    pain_points: ["건강 음료 트렌드 대응", "제로 칼로리 라인 홍보 강화"],
    proposal_angle: "코카콜라 제로 × 스포츠 파트너십으로 건강한 브랜드 이미지 전환",
    market_size: "국내 탄산음료 시장 약 1.8조원",
    target_event: "2026 FIFA 월드컵 공식 스폰서 연계, KBO 공식 음료 갱신"
  },
  {
    id: 20,
    name: "삼성화재",
    industry: "보험",
    category: "대기업",
    contact: "브랜드홍보팀",
    sports: ["배구", "골프", "마라톤"],
    budget_range: "3억~15억",
    key_message: "든든한 보호막으로 스포츠처럼 도전을 응원합니다",
    pain_points: ["브랜드 신선도 제고", "디지털 MZ세대 접근 강화"],
    proposal_angle: "삼성화재 블루팡스 배구단 연계 스포츠 생태계 통합 마케팅",
    market_size: "국내 생명보험 시장 약 120조원",
    target_event: "KOVO V리그 타이틀 스폰서십, 삼성화재배 월드컵 배구대회 홍보"
  },
  {
    id: 21,
    name: "쿠팡",
    industry: "이커머스",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["야구", "e스포츠", "농구"],
    budget_range: "5억~30억",
    key_message: "로켓처럼 빠른 쿠팡, 스포츠처럼 강력한 경쟁력",
    pain_points: ["브랜드 이미지 고급화 필요", "쿠팡플레이 스포츠 콘텐츠 확대"],
    proposal_angle: "쿠팡플레이 스포츠 스트리밍 + 당일배송 시너지 팬 경험 마케팅",
    market_size: "국내 이커머스 시장 약 210조원",
    target_event: "쿠팡플레이 시리즈 축구대회 확대, NBA 코리아 게임 독점 중계"
  },
  {
    id: 22,
    name: "LG전자",
    industry: "전자/가전",
    category: "대기업",
    contact: "마케팅커뮤니케이션팀",
    sports: ["e스포츠", "골프", "테니스"],
    budget_range: "5억~25억",
    key_message: "LG의 혁신 기술로 스포츠를 더 즐겁게",
    pain_points: ["프리미엄 가전 이미지 강화", "OLED TV 스포츠 시청 경험 마케팅"],
    proposal_angle: "LG OLED × 스포츠 중계 혁신 체험 팝업 및 경기장 Giant Screen 마케팅",
    market_size: "국내 TV 시장 약 4조원",
    target_event: "LG OLED 스포츠 시청 팝업 스토어, 테니스 코트사이드 기술 전시"
  },
  {
    id: 23,
    name: "아디다스코리아",
    industry: "스포츠용품",
    category: "외국계",
    contact: "마케팅팀",
    sports: ["축구", "러닝", "트레이닝"],
    budget_range: "3억~20억",
    key_message: "Impossible is Nothing - 한국 스포츠 문화를 이끈다",
    pain_points: ["나이키 대비 브랜드 인지도 격차", "한국 특화 로컬 캠페인 부재"],
    proposal_angle: "K리그 공식 유니폼 파트너십 + 한국 로컬 아티스트 콜라보 스포츠 컬렉션",
    market_size: "국내 스포츠웨어 시장 약 5조원",
    target_event: "K리그 유니폼 파트너십 갱신, 아디다스 러너스 서울 클럽 확대"
  },
  {
    id: 24,
    name: "포스코",
    industry: "철강/소재",
    category: "대기업",
    contact: "홍보실",
    sports: ["축구", "역도", "씨름"],
    budget_range: "2억~15억",
    key_message: "강철 같은 의지, 포스코가 함께합니다",
    pain_points: ["B2B 기업 대중 이미지 강화 필요", "ESG 연계 스포츠 마케팅 요구"],
    proposal_angle: "포스코 청암상 연계 청소년 스포츠 육성 + 지역 스포츠 클럽 지원 ESG 캠페인",
    market_size: "글로벌 철강 시장 1,800조원",
    target_event: "포항 스틸러스 지역 연고 마케팅 강화, 청소년 역도 선수 후원"
  },
  {
    id: 25,
    name: "한화생명",
    industry: "금융/보험",
    category: "대기업",
    contact: "브랜드마케팅팀",
    sports: ["야구", "e스포츠", "수영"],
    budget_range: "3억~20억",
    key_message: "한화생명과 함께하면 인생도 스포츠도 WIN",
    pain_points: ["한화이글스 연계 마케팅 시너지 부족", "젊은층 보험 가입 유도"],
    proposal_angle: "한화이글스 × 한화생명 생애주기 보험 연계 - 야구 팬 전환 마케팅",
    market_size: "국내 생명보험 시장 약 120조원",
    target_event: "한화생명 e스포츠 팀 LCK 성적 연동 보험 혜택, 이글스 선수 앰배서더"
  },
  {
    id: 26,
    name: "빙그레",
    industry: "식품/유제품",
    category: "중견기업",
    contact: "마케팅팀",
    sports: ["야구", "배드민턴", "수영"],
    budget_range: "5000만~4억",
    key_message: "빙그레와 함께하는 시원하고 즐거운 스포츠",
    pain_points: ["아이스크림 계절성 극복", "건강 유제품 이미지 강화"],
    proposal_angle: "바나나맛우유 × 운동 후 회복 음료 포지셔닝 스포츠 마케팅",
    market_size: "국내 아이스크림 시장 약 1.8조원",
    target_event: "전국 수영대회 공식 음료 파트너, 배드민턴 아마추어 리그 타이틀 스폰서"
  },
  {
    id: 27,
    name: "KT",
    industry: "통신",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["e스포츠", "야구", "축구"],
    budget_range: "5억~20억",
    key_message: "KT 5G가 연결하는 스포츠의 새로운 세계",
    pain_points: ["SKT 대비 e스포츠 마케팅 열세", "KT 위즈 연계 마케팅 고도화 필요"],
    proposal_angle: "KT 위즈 + KT 롤스터 e스포츠팀 양방향 팬덤 교류 크로스 마케팅",
    market_size: "국내 통신 가입자 5,700만 회선",
    target_event: "KT 위즈 파크 스마트 경기장 업그레이드, 5G AR 야구 중계 서비스"
  },
  {
    id: 28,
    name: "동원그룹",
    industry: "식품/수산",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["수영", "서핑", "요트"],
    budget_range: "1억~7억",
    key_message: "바다의 에너지로 스포츠를 응원합니다",
    pain_points: ["참치캔 브랜드 현대화", "MZ세대 해양 스포츠 문화 연결"],
    proposal_angle: "해양 스포츠(수영·서핑·요트) 공식 파트너로 '바다 브랜드' 이미지 구축",
    market_size: "국내 수산식품 시장 약 6조원",
    target_event: "동원 오픈 수영 대회 창설, 서핑 대회 공식 스폰서십"
  },
  {
    id: 29,
    name: "이마트",
    industry: "유통",
    category: "대기업",
    contact: "마케팅본부",
    sports: ["마라톤", "자전거", "등산"],
    budget_range: "2억~10억",
    key_message: "이마트에서 시작하는 건강한 스포츠 생활",
    pain_points: ["오프라인 유통 경쟁력 강화", "가족 단위 고객 유입 활성화"],
    proposal_angle: "전국 이마트 주차장 활용 가족 스포츠 데이 이벤트 + 스포츠 용품 특가 연계",
    market_size: "이마트 전국 점포 수 157개",
    target_event: "이마트 패밀리 스포츠 페스티벌, 스포츠 용품 전문관 이마트스포츠 론칭"
  },
  {
    id: 30,
    name: "BGF리테일(CU)",
    industry: "유통/편의점",
    category: "대기업",
    contact: "마케팅팀",
    sports: ["러닝", "자전거", "등산"],
    budget_range: "1억~5억",
    key_message: "CU와 함께하는 일상 속 스포츠 에너지",
    pain_points: ["GS25 대비 스포츠 마케팅 열세", "운동 후 음식·음료 소비 연계 필요"],
    proposal_angle: "CU 운동 후 나들이 패키지 - 러닝·등산 스탬프 투어 + 스포츠 특화 상품 론칭",
    market_size: "CU 전국 점포 수 17,000개 이상",
    target_event: "CU컵 전국 아마추어 러닝 대회, 등산로 거점 CU 운동 스탬프 캠페인"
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

// ── 제출 상태 관리 (localStorage) ──
const STORAGE_KEY = 'sports_proposal_status';

function getStatusData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch { return {}; }
}

function saveStatusData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getDateKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function getProposalStatus(date) {
  const data = getStatusData();
  const key = getDateKey(date);
  return data[key] || { sent: false, note: '' };
}

function setProposalSent(date, sent) {
  const data = getStatusData();
  const key = getDateKey(date);
  data[key] = { ...getProposalStatus(date), sent };
  saveStatusData(data);
}

function setProposalNote(date, note) {
  const data = getStatusData();
  const key = getDateKey(date);
  data[key] = { ...getProposalStatus(date), note };
  saveStatusData(data);
}

function getTodayStatus() {
  return getProposalStatus(new Date());
}
