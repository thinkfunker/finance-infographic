const BASE_NODES = [
  {id:'boj',
   label:'BOJ 금리인상', labelB:'🏦 이자율 상승',
   sub:'금리 정상화',
   x:130, y:210, w:178, h:62,
   fill:'#ffffff', bC:'#6b7280', type:'macro', badge:'정책',
   bB:'rgba(107,114,128,.08)',
   d:{
     b:{ emoji:'🏦', title:'일본 중앙은행이 이자율을 올렸어요 (2025년 12월)',
       body:'이자율이란 돈을 빌리는 비용이에요. 중앙은행이 이자율을 올리면, 은행은 예금자에게 이자를 더 주고, 대출 이자도 높아져요. 2025년 12월 인상으로 30년 만의 높은 수준이 됐어요.',
       cards:[{pos:true,icon:'✅',title:'은행 주가 올라요',desc:'이자 수익이 늘어나서 은행 실적 개선'},{pos:false,icon:'⚠️',title:'집 살 때 대출 이자 부담 증가',desc:'부동산 가격 하락 압력'}]},
     m:{ badge:'정책', body:'BOJ 2025.12 금리 25bp 인상(0.75%). 인플레이션 44개월 연속 2% 초과. 2026년 중반 1.0% 목표. 은행주 NIM 확대 수혜, 부동산·수출주 비용 부담.',
       impact:'<span class="pos">▲ 은행株 NIM 확대</span>　<span class="neg">▼ 부동산·수출주 비용 증가</span>'},
     e:{ badge:'정책', metrics:[['금리','0.75%'],['인상폭','+25bp'],['CPI','2.9%'],['탱칸','DI 17']],
       body:'Ueda BOJ 2025.12 25bp 인상→0.75%(30년 최고). Core CPI 2.9%. 탱칸 제조업 DI 17. 2026H1 1.0% 전망. 미일 금리차 축소→USD/JPY 하락 압력. QT 병행.',
       impact:'<span class="pos">▲ 은행株 NIM 구조적 개선</span>　<span class="neg">▼ 엔고 리스크, JGB 26년 최고</span>'}}},

  {id:'tariff',
   label:'트럼프 관세', labelB:'🚧 미국 수입세',
   sub:'관세 압력',
   x:355, y:210, w:178, h:62,
   fill:'#ffffff', bC:'#991b1b', type:'macro', badge:'리스크',
   bB:'rgba(153,27,27,.07)',
   d:{
    b:{ emoji:'🚧', title:'지난주에 이어 일본 물건에 세금이 유지되고 있어요',
      body:'관세는 수입 물건에 붙는 세금이에요. 지난주에 이어 자동차에 25% 세금이 유지되면, 3,000만원짜리 차가 3,750만원이 돼서 덜 팔려요. 반도체 장비에도 100% 관세 위협이 계속되고 있어요.',
       cards:[{pos:false,icon:'⚠️',title:'자동차·반도체 회사 주가 하락',desc:'미국 수출이 줄어들 수 있어요'},{pos:true,icon:'💡',title:'관세가 일시 멈추면 주가 반등',desc:'협상 상황에 따라 크게 오르내려요'}]},
     m:{ badge:'리스크', body:'트럼프 2025~ 반도체 100% 관세 위협, 자동차 25% 관세 부과. TEL -8% 충격 후 반등. 토요타·혼다 연간 이익 수조엔 타격. 관세 유예 시 반등 패턴.',
       impact:'<span class="neg">▼ 수출주 전반 타격</span>'},
     e:{ badge:'리스크', metrics:[['자동차 관세','25%'],['반도체','100% 위협'],['토요타 영향','~4,000억엔/엔'],['유예기간','협상 중']],
       body:'Section 232/301 기반. 토요타 미국 매출 ~50% → 영업이익 ~4,000억엔/엔 감소. TEL 수출규제 중복 우려. 공급망 재편(멕시코 우회) 진행 중.',
       impact:'<span class="neg">▼ 자동차·반도체 수출 직격탄</span>'}}},

  {id:'ai_boom',
   label:'AI 투자 붐', labelB:'🤖 AI 열풍',
   sub:'AI 투자 확대',
   x:600, y:210, w:178, h:62,
   fill:'#ffffff', bC:'#2563eb', type:'macro', badge:'기회',
   bB:'rgba(37,99,235,.07)',
   d:{
     b:{ emoji:'🤖', title:'AI 열풍이 반도체 회사를 키웠어요',
       body:'ChatGPT 같은 AI를 만들려면 엄청난 반도체가 필요해요. 반도체를 만들려면 또 특수 장비가 필요한데, 일본 기업들이 그 장비를 만들어요. 일본 정부도 지원 예산을 4배나 늘렸어요.',
       cards:[{pos:true,icon:'✅',title:'반도체 장비 회사 주가 2배 급등',desc:'어드반테스트 2025년 한 해에만 +102%'},{pos:true,icon:'✅',title:'소프트뱅크도 AI 투자로 주목받아',desc:'ARM이라는 AI칩 설계 회사를 보유'}]},
     m:{ badge:'기회', body:'글로벌 AI 인프라 투자 폭증. 일본 정부 반도체·AI 예산 1.23조엔(4배). 어드반테스트 2025년 +102% 급등. 소프트뱅크 ARM 통해 AI 생태계 주도.',
       impact:'<span class="pos">▲ 반도체 장비·부품주 수혜</span>'},
     e:{ badge:'기회', metrics:[['정부예산','1.23조엔'],['어드반','2025 +102%'],['ARM 점유율','AI칩 설계 90%+'],['capex 사이클','상단 논쟁']],
       body:'미국 빅테크 AI capex → HBM·CoWoS 수요 폭발. TEL 코터/현상기, 어드반테스트 SLT 수혜. 소프트뱅크 미국 AI 인프라 1,000억달러 투자 공약(OAI 파트너십).',
       impact:'<span class="pos">▲ HBM/CoWoS 장비 발주 사이클</span>'}}},

  {id:'geopolitic',
   label:'지정학 리스크', labelB:'⚔️ 전쟁·에너지 위기',
   sub:'전쟁·에너지',
   x:858, y:210, w:178, h:62,
   fill:'#ffffff', bC:'#991b1b', type:'macro', badge:'리스크',
   bB:'rgba(153,27,27,.07)',
   d:{
     b:{ emoji:'⚔️', title:'전쟁이 일본 주식시장을 흔들었어요',
       body:'이란에서 전쟁이 나면서 석유 값이 올랐어요. 일본은 석유의 90%를 외국에서 사오기 때문에 기업들 비용이 많이 늘었어요. 3월에 닛케이가 한 달에 13%나 떨어지는 충격도 있었어요.',
       cards:[{pos:false,icon:'⚠️',title:'기름값 상승 → 기업 비용 증가',desc:'에너지 많이 쓰는 공장들이 특히 힘들어요'},{pos:true,icon:'✅',title:'방위·자원 회사는 오히려 이익',desc:'군사 장비, 석유 거래 회사들 주가 상승'}]},
     m:{ badge:'리스크', body:'이란 분쟁 → 3월 닛케이 -13.2%(2008 이후 최악). 에너지 비용 상승 → 기업 마진 압박. 방위비 GDP 2% 목표 상향.',
       impact:'<span class="neg">▼ 에너지 수입 부담</span>　<span class="pos">▲ 방산·자원株</span>'},
     e:{ badge:'리스크', metrics:[['닛케이 낙폭','-13.2% (3월)'],['에너지 의존도','90%+'],['방위예산','43조엔(5개년)'],['LNG 조달','장기계약']],
       body:'이란 Strait of Hormuz 봉쇄 리스크 → Brent 급등. 일본 LNG·원유 의존도 90%+. JMSDF 역할 확대. F-X 차기 전투기 참여.',
       impact:'<span class="neg">▼ 경상수지 악화</span>　<span class="pos">▲ 방산 수주 급증</span>'}}},

  {id:'policy',
   label:'정책·규제', labelB:'📜 정책·규제',
   sub:'규제·지원',
   x:1080, y:210, w:178, h:62,
   fill:'#ffffff', bC:'#6b7280', type:'macro', badge:'정책',
   bB:'rgba(107,114,128,.08)',
   d:{
     b:{ emoji:'📜', title:'정책과 규제가 시장 흐름을 바꿔요',
       body:'정부 정책이나 규제 변화는 기업의 투자와 수익에 직접 영향을 줍니다.',
       cards:[]},
     m:{ badge:'정책', body:'세제·보조금·규제 완화/강화가 섹터별 흐름을 좌우.',
       impact:''},
     e:{ badge:'정책', metrics:[],
       body:'정책 변화는 밸류체인 전반에 파급.',
       impact:''}}},

  {id:'supply_chain',
   label:'공급망 리스크', labelB:'🚢 공급망 리스크',
   sub:'물류·부품',
   x:130, y:130, w:178, h:62,
   fill:'#ffffff', bC:'#991b1b', type:'macro', badge:'리스크',
   bB:'rgba(153,27,27,.07)',
   d:{
     b:{ emoji:'🚢', title:'부품·물류가 막히면 생산이 흔들려요',
       body:'공급망 문제가 생기면 생산 차질과 비용 상승이 발생합니다.',
       cards:[]},
     m:{ badge:'리스크', body:'부품·물류 병목은 제조업 수익성에 악영향.',
       impact:''},
     e:{ badge:'리스크', metrics:[],
       body:'글로벌 물류/부품 차질이 지속되면 생산 차질 가능.',
       impact:''}}},

  {id:'yen',
   label:'엔화 약세', labelB:'💴 엔화 가치 하락',
   sub:'USD/JPY 145~157',
   x:130, y:390, w:162, h:54,
   fill:'#ffffff', bC:'#6b7280', type:'macro2', badge:'FX',
   bB:'rgba(107,114,128,.08)',
   d:{
     b:{ emoji:'💴', title:'엔화 가치가 떨어지면 어떻게 될까요?',
       body:'엔화 가치가 낮아지면 일본 물건이 외국에서 더 싸게 팔리지만, 반대로 일본이 외국에서 사오는 물건(석유, 식품 등)은 더 비싸져요.',
       cards:[{pos:true,icon:'✅',title:'수출 기업: 같은 달러 수입이 더 많은 엔으로',desc:'기업 이익이 자동으로 늘어날 수 있어요'},{pos:false,icon:'⚠️',title:'수입 기업·소비자: 물가 상승 부담',desc:'에너지·식품 수입 가격이 올라가요'}]},
     m:{ badge:'FX', body:'USD/JPY 145~157 박스권. BOJ 금리인상에도 미일 금리차로 엔저 지속. 2026년 140~145엔 전망. 엔강세 시 자동차 실적 직격.',
       impact:'<span class="neg">▼ 수출주 엔고 리스크</span>　<span class="pos">▲ 내수·방어주</span>'},
     e:{ badge:'FX', metrics:[['현재','145~157엔'],['2026전망','140~145엔'],['미일금리차','~4.5%p'],['BOJ YCC','완전 철폐']],
       body:'USD/JPY 금리차 driven. BOJ 0.75% vs Fed 5.25% → 스프레드 축소 진행. YCC 완전 철폐 후 JGB 10년물 1.0%(26년 최고). 투기 포지션 주목.',
       impact:'<span class="neg">▼ 엔고 전환 시 자동차·전자 실적 쇼크</span>'}}},

  {id:'wage',
   label:'임금 인상 5.25%', labelB:'💰 월급 인상',
   sub:'춘투 · 30년 만의 최대',
   x:348, y:390, w:162, h:54,
   fill:'#ffffff', bC:'#6b7280', type:'macro2', badge:'소비',
   bB:'rgba(107,114,128,.08)',
   d:{
     b:{ emoji:'💰', title:'월급이 30년 만에 가장 많이 올랐어요',
       body:'일본 회사원들의 월급이 평균 5.25% 올랐어요. 30년 만에 가장 큰 인상이에요. 돈을 더 받으면 더 많이 쓰게 되니까, 백화점·음식점 같은 내수 기업들이 혜택을 받아요.',
       cards:[{pos:true,icon:'✅',title:'내수·소비 기업 매출 증가',desc:'백화점, 음식점, 여행 등 소비 관련 기업'},{pos:false,icon:'⚠️',title:'인건비 상승으로 기업 부담 증가',desc:'직원이 많은 기업은 비용이 올라가요'}]},
     m:{ badge:'소비', body:'2025년 춘투 5.25% 임금 인상. 30년 만의 최대. 소비심리 회복 → 내수·소비주 수혜. 인건비 상승 → 기업 마진 압박.',
       impact:'<span class="pos">▲ 내수·소비주</span>　<span class="neg">▼ 노동집약 기업</span>'},
     e:{ badge:'소비', metrics:[['임금인상','5.25%'],['기본급','3.41%'],['실질임금','전환점 주목'],['렌고 타결','사상 최대']],
       body:'렌고(連合) 2025 춘투 타결 5.25%(기본급 3.41%). 실질임금 플러스 전환점 주목. BOJ 임금-물가 선순환 확인 → 추가 인상 명분 강화.',
       impact:'<span class="pos">▲ 소비 사이클 회복 신호</span>　<span class="neg">▼ 노동집약 섹터 마진 압박</span>'}}},

  {id:'etf_sell',
   label:'BOJ ETF 매각', labelB:'📉 중앙은행 주식 처분',
   sub:'83조엔 처분 개시',
   x:574, y:390, w:162, h:54,
   fill:'#ffffff', bC:'#6b7280', type:'macro2', badge:'수급',
   bB:'rgba(107,114,128,.08)',
   d:{
     b:{ emoji:'📉', title:'중앙은행이 갖고 있던 주식을 팔아요',
       body:'일본 중앙은행은 예전에 주식시장을 살리려고 ETF(주식 펀드)를 많이 사뒀어요. 이제 그 주식을 팔기 시작했는데, 이렇게 물량이 많이 나오면 주가에 부담이 생길 수 있어요.',
       cards:[{pos:false,icon:'⚠️',title:'시장에 팔 물량이 많아짐',desc:'중앙은행이 팔면 주가 하락 압력이 생겨요'},{pos:false,icon:'⚠️',title:'예전처럼 중앙은행이 주가 떠받치지 않음',desc:'시장 지지 역할이 사라지는 신호'}]},
     m:{ badge:'수급', body:'BOJ 83조엔(5,000억달러) ETF 2026.1 매각 개시. 기존 주가 지지 메커니즘 종료. 인덱스 수급에 중장기 하방 압력.',
       impact:'<span class="neg">▼ 인덱스 수급 부담</span>'},
     e:{ badge:'수급', metrics:[['잔액','~83조엔'],['시가총액 비중','TOPIX ~7%'],['매각 방식','미확정'],['업종 편중','소비재·IT']],
       body:'BOJ 보유 ETF 잔액 ~83조엔(TOPIX 시가총액 ~7%). 매각 방식·속도 미확정 → 시장 불확실성. 패시브 펀드 수급 교란 우려.',
       impact:'<span class="neg">▼ 중장기 인덱스 수급 압박</span>'}}},

  {id:'energy_rise',
   label:'에너지 비용 상승', labelB:'⛽ 기름값 상승',
   sub:'원유·LNG 공급 불안',
   x:854, y:390, w:162, h:54,
   fill:'#ffffff', bC:'#6b7280', type:'macro2', badge:'원자재',
   bB:'rgba(107,114,128,.08)',
   d:{
     b:{ emoji:'⛽', title:'기름값이 오르면 일본은 힘들어요',
       body:'일본은 석유, 천연가스 등 에너지를 90% 이상 외국에서 사와요. 중동에서 전쟁이 나면 기름값이 올라 공장, 물류, 난방 비용이 모두 올라가요. 단, 석유를 사고파는 종합상사는 오히려 이익이에요.',
       cards:[{pos:false,icon:'⚠️',title:'제조업·물류 비용 상승',desc:'공장 운영비가 올라가요'},{pos:true,icon:'✅',title:'에너지 거래 회사(종합상사)는 이익',desc:'기름값이 오를수록 거래 이익도 커져요'}]},
     m:{ badge:'원자재', body:'이란 분쟁발 원유·LNG 공급 불안. 일본 에너지 수입 의존도 90%+. 종합상사 트레이딩 이익 확대. 에너지 다소비 제조업 마진 압박.',
       impact:'<span class="neg">▼ 에너지 다소비 제조업</span>　<span class="pos">▲ 종합상사</span>'},
     e:{ badge:'원자재', metrics:[['에너지 의존도','90%+'],['LNG 조달','장기계약'],['WTI','지정학 프리미엄'],['전력보조금','정부 지속 여부']],
       body:'WTI/Brent 지정학 프리미엄. 일본 LNG 장기계약(Qatar, Australia) 단기 완충. 전력요금 상승 → 정부 보조금 지속 여부 변수.',
       impact:'<span class="neg">▼ 경상수지 악화 우려</span>　<span class="pos">▲ 상사 트레이딩 이익</span>'}}},

  {id:'banking',
   label:'은행 / 금융', labelB:'🏦 은행주 (수혜)',
   sub:'메가뱅크 · 증권사',
   x:95, y:567, w:158, h:66,
   fill:'#ffffff', bC:'#1e40af', type:'sp', badge:'수혜',
   bB:'rgba(30,64,175,.08)',
   d:{
     b:{ emoji:'🏦', title:'이자율 오르면 은행이 제일 먼저 웃어요',
       body:'은행은 예금자에게 이자를 주고, 대출자에게 더 높은 이자를 받아요. 이 차이가 클수록 은행이 더 많이 벌어요. 지금 일본은 이자율이 계속 올라가고 있어서 은행들이 30년 만의 좋은 환경을 만나고 있어요.',
       cards:[{pos:true,icon:'✅',title:'은행 이익이 계속 늘어나는 구조',desc:'이자율이 높을수록 은행 수익 증가'},{pos:true,icon:'✅',title:'해외 사업도 잘 돼요',desc:'동남아·미국 등 글로벌 수익도 기여'}]},
     m:{ badge:'수혜', body:'NIM 확대 → 메가뱅크 실적 개선. 미쓰비시UFJ·미즈호·스미토모 강세. BOJ 금리인상 지속 시 수혜 구조 유지.',
       impact:'<span class="pos">▲ 금리인상 직접 수혜</span>'},
     e:{ badge:'수혜', metrics:[['NIM','확대 구조'],['PBR','0.8~1.0배'],['배당','확대 추세'],['CET1','안정']],
       body:'BOJ +25bp → NIM 확대 구조적 수혜. 미쓰비시UFJ 해외 M&A 성장. 자사주 매입·배당 확대 여지.',
       impact:'<span class="pos">▲ 금리 정상화 최대 수혜</span>'}}},

  {id:'semicon',
   label:'반도체 장비', labelB:'🔬 반도체 기계',
   sub:'도쿄일렉트론·어드반테스트',
   x:290, y:567, w:158, h:66,
   fill:'#ffffff', bC:'#1e40af', type:'sp', badge:'수혜',
   bB:'rgba(30,64,175,.08)',
   d:{
     b:{ emoji:'🔬', title:'반도체를 만드는 기계를 만드는 회사들',
       body:'스마트폰·AI에 쓰이는 반도체를 만들려면 특수한 기계가 필요해요. 일본 기업들은 이 기계를 전 세계에 팔아요. AI 열풍으로 반도체 수요가 폭발하면서 이 기계들도 엄청 많이 팔리고 있어요.',
       cards:[{pos:true,icon:'✅',title:'어드반테스트: 1년에 주가 2배 급등',desc:'반도체 검사 장비 세계 1위'},{pos:true,icon:'✅',title:'도쿄일렉트론도 강세',desc:'반도체 제조 장비 세계 3위'}]},
     m:{ badge:'수혜', body:'어드반테스트 2025년 +102%. TEL 관세 충격 후 반등. AI 반도체 수요로 장비 수요 급증. 정부 반도체 예산 4배.',
       impact:'<span class="pos">▲ AI 설비투자 장기 수혜</span>'},
     e:{ badge:'수혜', metrics:[['TEL 시장점유율','코터/현상기 90%+'],['어드반','SLT 풀가동'],['TEL 매출가이던스','3조엔 목표'],['수출규제','AECA 모니터링']],
       body:'HBM·CoWoS 수요 증가 → TEL 장비·어드반 SLT 수혜. TSMC/Samsung capex 확대 → 발주 증가. capex 사이클 상단 논쟁.',
       impact:'<span class="pos">▲ HBM/CoWoS 장비 수혜 지속</span>'}}},

  {id:'defense',
   label:'방위 / 우주', labelB:'✈️ 방위산업',
   sub:'IHI · 미쓰비시중공업',
   x:490, y:567, w:158, h:66,
   fill:'#ffffff', bC:'#1e40af', type:'sp', badge:'수혜',
   bB:'rgba(30,64,175,.08)',
   d:{
     b:{ emoji:'✈️', title:'세계가 불안할수록 방위산업이 커져요',
       body:'전쟁 위협이 늘어나면서 일본도 군사 예산을 크게 늘렸어요. 군함, 미사일, 전투기를 만드는 회사들에 주문이 폭주하고 있어요. 우주 개발 예산도 같이 늘어났어요.',
       cards:[{pos:true,icon:'✅',title:'방산 기업 수주 폭발적 증가',desc:'IHI, 미쓰비시중공업 등 군사 장비 회사'},{pos:true,icon:'✅',title:'H3 로켓 등 우주 사업도 성장',desc:'우주 개발 예산 동반 확대'}]},
     m:{ badge:'수혜', body:'방위비 GDP 2% 목표 상향. IHI·미쓰비시중공업·가와사키重 수주 급증. 2024~2028 방위예산 43조엔.',
       impact:'<span class="pos">▲ 방위예산 확대 수혜</span>'},
     e:{ badge:'수혜', metrics:[['5개년예산','43조엔'],['F-X전투기','영·이탈리아 공동개발'],['IHI','XF9-1 엔진'],['수출','규제 완화 수혜']],
       body:'방위 예산 43조엔(5개년). F-X 차기 전투기 참여. IHI XF9-1 엔진, 미쓰비시重 유도탄. H3 로켓 상업화.',
       impact:'<span class="pos">▲ 방산 수주 구조적 성장</span>'}}},

  {id:'trading_co',
   label:'종합상사', labelB:'🌏 자원 거래',
   sub:'이토추 · 미쓰비시상사',
   x:690, y:567, w:158, h:66,
   fill:'#ffffff', bC:'#1e40af', type:'sp', badge:'수혜',
   bB:'rgba(30,64,175,.08)',
   d:{
     b:{ emoji:'🌏', title:'전 세계 자원을 사고파는 회사들',
       body:'종합상사는 석유, 철광석, 곡물 같은 자원을 전 세계에서 사고팔아요. 자원 가격이 오르면 더 많이 벌어요. 세계 최고의 투자자 워런 버핏도 이 회사들에 투자했어요.',
       cards:[{pos:true,icon:'✅',title:'에너지·자원 가격 상승으로 이익 증가',desc:'기름·철강 등 가격이 오를수록 더 벌어요'},{pos:true,icon:'✅',title:'워런 버핏도 선택한 회사들',desc:'이토추·미쓰비시·미쓰이·스미토모 등'}]},
     m:{ badge:'수혜', body:'버핏 일본 종합상사 지분 지속 확대. 에너지·자원 가격 상승 → 트레이딩 이익 확대. 2026년 사상 최대 이익 전망.',
       impact:'<span class="pos">▲ 자원가격 상승 + 배당 매력</span>'},
     e:{ badge:'수혜', metrics:[['버핏 지분','각 7~9%'],['밸류','EV/EBITDA 7~9배'],['PER','~8배'],['배당CAGR','10%+']],
       body:'버크셔 해서웨이 5대 상사 최대 9.9%까지 확대 허용. 비자원 비중 60%(이토추) → 방어력 높음. shareholder return 강화.',
       impact:'<span class="pos">▲ 자원 사이클 + 저평가 매력</span>'}}},

  {id:'auto',
   label:'자동차 / 수출주', labelB:'🚗 자동차 (타격)',
   sub:'토요타 · 혼다',
   x:893, y:567, w:158, h:66,
   fill:'#ffffff', bC:'#991b1b', type:'sn', badge:'피해',
   bB:'rgba(153,27,27,.07)',
   d:{
     b:{ emoji:'🚗', title:'관세와 엔화 강세, 두 가지 악재가 겹쳤어요',
       body:'토요타·혼다는 미국에서 차를 많이 팔아요. 그런데 미국이 관세를 올리면 차값이 올라서 덜 팔려요. 게다가 엔화 가치가 오르면 달러로 번 돈이 엔화로 바꿀 때 줄어들어요. 두 가지 나쁜 일이 동시에 일어나고 있어요.',
       cards:[{pos:false,icon:'⚠️',title:'관세 25% → 가격 경쟁력 약화',desc:'미국에서 차가 더 비싸져서 덜 팔릴 수 있어요'},{pos:false,icon:'⚠️',title:'엔화 강세 시 환율 손해까지',desc:'엔화 10엔 오르면 토요타 이익 4,000억엔 감소'}]},
     m:{ badge:'피해', body:'미국 자동차 25% 관세 → 수익 수조엔 감소. 엔강세 시 실적 악화. 토요타·혼다 미국 매출 50%+.',
       impact:'<span class="neg">▼ 관세 직격탄</span>　<span class="neg">▼ 엔고 리스크</span>'},
     e:{ badge:'피해', metrics:[['미국 매출비중','~50%'],['관세','25%'],['영업이익 민감도','~4,000억엔/엔'],['현지생산','65→75% 목표']],
       body:'토요타 북미 현지화율 확대(켄터키·텍사스). 그러나 부품 조달 일본 의존 → 완전 현지화 한계. Honda BEV 전환 비용 이중 부담.',
       impact:'<span class="neg">▼ 관세·엔고 이중 악재</span>'}}},

  {id:'transport',
   label:'운송 / 물류', labelB:'🚚 운송·물류 (피해)',
   sub:'항공·해운·물류',
   x:1085, y:567, w:158, h:66,
   fill:'#ffffff', bC:'#991b1b', type:'sn', badge:'피해',
   bB:'rgba(153,27,27,.07)',
   d:{
     b:{ emoji:'🚚', title:'연료비가 오르면 운송비가 바로 올라요',
       body:'운송·물류는 연료비 비중이 커서 유가 상승이 비용 압박으로 이어집니다.',
       cards:[{pos:false,icon:'',title:'연료비 부담 확대',desc:'항공·해운·물류 비용 증가'},{pos:false,icon:'',title:'운임 인상 난항',desc:'수요 둔화 시 가격 전가 어려움'}]},
     m:{ badge:'피해', body:'유가 상승과 공급망 불안이 운송·물류 비용에 직접 부담.',
       impact:'<span class="neg">▼ 운송 마진 압박</span>'},
     e:{ badge:'피해', metrics:[],
       body:'연료비·운임·수요의 동시 변동이 리스크 요인.',
       impact:'<span class="neg">▼ 비용 변동성 확대</span>'}}}
,
  {id:'s_mufg',
   label:'미쓰비시 UFJ', labelB:'🏦 일본 최대 은행',
   sub:'8306.T',
   x:95, y:760, w:150, h:66,
   fill:'#ffffff', bC:'#1e40af', type:'stock', badge:'종목', live:'8306.T',
   bB:'rgba(30,64,175,.08)',
   d:{
     b:{ emoji:'🏦', title:'일본에서 제일 큰 은행이에요',
       body:'미쓰비시UFJ는 일본 최대 은행이에요. 이자율이 오를수록 더 많이 벌고, 미국·동남아에서도 사업을 해서 해외 수익도 있어요.',
       cards:[{pos:true,icon:'✅',title:'금리 오를수록 이익 증가',desc:'이자 수익 구조가 금리에 직접 연동'},{pos:true,icon:'✅',title:'해외 사업으로 안정성 높아',desc:'동남아·미국 사업으로 균형 잡힌 수익'}]},
     m:{ badge:'종목', body:'일본 최대 메가뱅크. NIM 확대로 실적 개선. 동남아·미국 해외 다각화. PBR 1배 회복 목표.',
       impact:'<span class="pos">▲ BOJ 추가 인상 시 상승 여력</span>'},
     e:{ badge:'종목', metrics:[['FY2025이익','1.5조엔+'],['해외대출','비중 50%+'],['자사주매입','5,000억엔'],['ROE목표','9%+']],
       body:'FY2025 당기이익 가이던스 1.5조엔+. 미국 MUFG Union Bank 매각 후 자본 여력 증가. CET1 9.5%+.',
       impact:'<span class="pos">▲ 금리 정상화 최대 수혜</span>　<span class="neg">▼ 미국 금리 하락 시 해외 NIM 역풍</span>'}}},

  {id:'s_tel',
   label:'도쿄일렉트론', labelB:'🔬 반도체 장비 1위',
   sub:'8035.T',
   x:290, y:760, w:150, h:66,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', live:'8035.T',
   bB:'rgba(37,99,235,.07)',
   d:{
     b:{ emoji:'🔬', title:'반도체 장비계의 삼성 같은 회사예요',
       body:'도쿄일렉트론(TEL)은 반도체를 만드는 특수 기계를 만들어요. 코터/현상기라는 장비는 세계 시장의 90%를 점유해요. AI 열풍으로 주문이 폭발적으로 늘었어요.',
       cards:[{pos:true,icon:'✅',title:'AI 덕분에 주문이 엄청 많아졌어요',desc:'반도체 생산이 늘수록 장비도 더 필요해요'},{pos:false,icon:'⚠️',title:'관세 위협 때 주가가 크게 흔들려요',desc:'하지만 유예 발표 때 빠르게 회복해요'}]},
     m:{ badge:'종목', body:'반도체 장비 글로벌 3위. 관세 충격 시 -8% → 유예 후 반등. AI 반도체 수요로 코터/현상기 수주 급증. 2026년 15~20% 성장.',
       impact:'<span class="pos">▲ AI 설비투자 장기 수혜</span>'},
     e:{ badge:'종목', metrics:[['점유율','코터/현상기 90%+'],['매출목표','3조엔'],['성장전망','15~20%'],['수출규제','AECA 모니터링']],
       body:'HBM 패키징 공정 수요 증가. CVD/ALD 장비 확대. CapEx 사이클 상단 여부 논쟁.',
       impact:'<span class="pos">▲ HBM 장비 사이클 수혜</span>'}}},

  {id:'s_softbank',
   label:'소프트뱅크', labelB:'🤖 AI 투자 회사',
   sub:'9984.T',
   x:490, y:760, w:150, h:66,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', live:'9984.T',
   bB:'rgba(37,99,235,.07)',
   d:{
     b:{ emoji:'🤖', title:'AI에 가장 많이 투자하는 회사예요',
       body:'손정의 회장이 이끄는 소프트뱅크는 AI 관련 회사에 큰 베팅을 하고 있어요. ARM이라는 회사를 갖고 있는데, 거의 모든 스마트폰에 ARM 칩이 들어가요. AI 열풍으로 ARM이 더욱 중요해졌어요.',
       cards:[{pos:true,icon:'✅',title:'ARM: 스마트폰·AI 칩의 핵심',desc:'AI 칩을 설계할 때 ARM 기술이 필요해요'},{pos:true,icon:'✅',title:'미국 AI 인프라에도 대규모 투자',desc:'AI 데이터센터 등에 1,000억달러 투자 계획'}]},
     m:{ badge:'종목', body:'ARM 재상장 후 AI칩 수혜 본격화. 손정의 미국 AI 인프라 1,000억달러 투자. Vision Fund 포트폴리오 회복.',
       impact:'<span class="pos">▲ AI 붐 핵심 수혜주</span>'},
     e:{ badge:'종목', metrics:[['ARM','AI칩 설계 라이선스'],['LTV','17% 재무안정'],['SVF1·2','AI 유니콘 회복'],['투자공약','$1,000억(미국)']],
       body:'ARM Holdings AI칩 라이선스 로열티 구조적 성장. OAI·Perplexity 등 AI 인프라 투자. 손정의 AGI 베팅.',
       impact:'<span class="pos">▲ AI 생태계 구조적 수혜</span>'}}},

  {id:'s_itochu',
   label:'이토추 상사', labelB:'🌏 워런버핏 선택',
   sub:'8001.T',
   x:690, y:760, w:150, h:66,
   fill:'#ffffff', bC:'#1e40af', type:'stock', badge:'종목', live:'8001.T',
   bB:'rgba(30,64,175,.08)',
   d:{
     b:{ emoji:'🌏', title:'워런 버핏이 좋아하는 일본 회사예요',
       body:'이토추는 전 세계에서 에너지, 식품, 섬유를 사고파는 회사예요. 세계 최고의 투자자 워런 버핏이 이 회사 주식을 계속 사고 있어요. 다양한 사업을 하기 때문에 한 가지 산업이 흔들려도 안정적이에요.',
       cards:[{pos:true,icon:'✅',title:'워런 버핏이 인정한 안정성',desc:'버크셔 해서웨이가 지분 계속 매입'},{pos:true,icon:'✅',title:'에너지 가격 올라도 수혜',desc:'자원 거래 사업이 있어서 오히려 이익'}]},
     m:{ badge:'종목', body:'버크셔 해서웨이 지속 매집. 섬유·식품·에너지 균형 포트폴리오. 2026년 사상 최대 이익 전망.',
       impact:'<span class="pos">▲ 자원가격 + 배당 매력</span>'},
     e:{ badge:'종목', metrics:[['버핏지분','~9%'],['비자원비중','60%+'],['PBR','1.3배'],['배당CAGR','10%+']],
       body:'비자원 비중 60%+ → 자원 사이클 방어력 높음. CITIC·CP Group 통해 중국·동남아 네트워크. PBR 1.3배, PER 8배.',
       impact:'<span class="pos">▲ 상사 중 프리미엄 + 저평가</span>'}}},

  {id:'s_toyota',
   label:'토요타자동차', labelB:'🚗 세계 최대 차 회사',
   sub:'7203.T',
   x:893, y:760, w:150, h:66,
   fill:'#ffffff', bC:'#991b1b', type:'stock', badge:'종목', live:'7203.T',
   bB:'rgba(153,27,27,.07)',
   d:{
     b:{ emoji:'🚗', title:'세계 1위 자동차 회사, 지금은 힘들어요',
       body:'토요타는 전 세계에서 가장 많은 차를 파는 회사예요. 하지만 미국에 파는 차에 높은 관세가 생기고, 엔화 가치도 올라가면서 이중으로 어려움을 겪고 있어요.',
       cards:[{pos:false,icon:'⚠️',title:'미국 관세 25% → 미국 판매 타격',desc:'미국에서 파는 차가 더 비싸져요'},{pos:false,icon:'⚠️',title:'엔화 강세 시 이익이 더 줄어요',desc:'달러로 번 돈을 엔화로 바꾸면 손해'}]},
     m:{ badge:'종목', body:'세계 최대 완성차. 미국 자동차 25% 관세 직격탄. 현지 생산 확대로 일부 상쇄. 엔 10엔 강세 시 영업이익 ~4,000억엔 감소.',
       impact:'<span class="neg">▼ 관세 · 엔화 이중 악재</span>'},
     e:{ badge:'종목', metrics:[['미국매출비중','~50%'],['현지화율','65→75% 목표'],['영업이익가이던스','4.3조엔'],['BEV전환','HEV 전략 분기점']],
       body:'북미 현지화율 확대(켄터키·텍사스). 부품 조달 일본 의존 → 한계. TPS → 공급망 재편. BEV vs HEV 전략 분기점.',
       impact:'<span class="neg">▼ 관세+엔고 구조적 리스크</span>'}}}
];

const BASE_LINKS = [
  {s:'boj',      t:'yen',    tp:'positive', w:3},
  {s:'boj',      t:'wage',   tp:'positive', w:2},
  {s:'boj',      t:'etf_sell',tp:'neutral', w:4},
  {s:'geopolitic',t:'energy_rise',tp:'positive',w:5},
  {s:'energy_rise',t:'transport',tp:'negative',w:4},
  {s:'supply_chain',t:'auto',tp:'negative',w:4},
  {s:'supply_chain',t:'semicon',tp:'negative',w:3},
  {s:'supply_chain',t:'transport',tp:'negative',w:3},
  {s:'policy',  t:'etf_sell',tp:'neutral', w:3},
  {s:'policy',  t:'banking', tp:'neutral', w:3},
  {s:'tariff',   t:'yen',    tp:'negative', w:2},
  {s:'boj',      t:'banking',tp:'positive', w:5},
  {s:'ai_boom',  t:'semicon',tp:'positive', w:5},
  {s:'tariff',   t:'semicon',tp:'negative', w:3},
  {s:'geopolitic',t:'defense',tp:'positive',w:4},
  {s:'energy_rise',t:'trading_co',tp:'positive',w:4},
  {s:'wage',     t:'trading_co',tp:'positive',w:2},
  {s:'tariff',   t:'auto',   tp:'negative', w:5},
  {s:'yen',      t:'auto',   tp:'negative', w:5},
  {s:'wage',     t:'trading_co',tp:'positive',w:2},
  {s:'etf_sell', t:'auto',   tp:'negative', w:2},
  {s:'banking',  t:'s_mufg', tp:'positive', w:5},
  {s:'semicon',  t:'s_tel',  tp:'positive', w:5},
  {s:'ai_boom',  t:'s_softbank',tp:'positive',w:4},
  {s:'trading_co',t:'s_itochu',tp:'positive',w:5},
  {s:'auto',     t:'s_toyota',tp:'negative',w:5}
];

const BASE_STORIES = [
  { id:'story-bank', icon:'', cause:'BOJ 이자율 인상', effect:'은행주 수혜 ↑', type:'pos',
    nodes:['boj','banking','s_mufg'],
    detail:{ emoji:'', title:'금리 오르면 은행이 돈 번다',
      body:'은행은 돈을 빌려주고 이자를 받아요. 이자율이 높아질수록 더 많은 이자를 받을 수 있어서 수익이 늘어납니다. 일본 중앙은행(BOJ)이 30년 만에 가장 높은 이자율을 책정하면서, 일본 은행들은 큰 혜택을 받고 있어요.',
      cards:[{pos:true,icon:'',title:'은행주 주가 상승',desc:'미쓰비시UFJ 등 메가뱅크 실적 개선'},{pos:true,icon:'',title:'예금 이자 증가',desc:'일반인도 저축 이자를 더 받을 수 있어요'}]}},
  { id:'story-ai', icon:'', cause:'전 세계 AI 투자 폭증', effect:'반도체 장비 급등 ↑', type:'pos',
    nodes:['ai_boom','semicon','s_tel','s_softbank'],
    detail:{ emoji:'', title:'AI 열풍이 일본 반도체를 키운다',
      body:'ChatGPT 같은 AI를 만들려면 엄청난 양의 반도체(컴퓨터 두뇌)가 필요해요. 일본 기업들은 그 반도체를 만드는 장비를 제조합니다. AI가 인기를 끌수록, 일본 장비 회사들은 주문이 폭주해요.',
      cards:[{pos:true,icon:'',title:'도쿄일렉트론 +급등',desc:'반도체 장비 수주가 엄청 늘었어요'},{pos:true,icon:'',title:'소프트뱅크 수혜',desc:'AI에 투자하는 회사라 AI 열풍과 함께 성장'}]}},
  { id:'story-tariff', icon:'', cause:'미국 자동차 관세 25%', effect:'자동차株 타격 ↓', type:'neg',
    nodes:['tariff','yen','auto','s_toyota'],
    detail:{ emoji:'', title:'관세가 일본 자동차를 때렸다',
      body:'지난주에 이어 일본 자동차에 25% 관세가 유지되고 있어요. 예를 들어, 3,000만원짜리 차가 3,750만원이 되면 사람들이 덜 사겠죠? 토요타·혼다는 판매의 절반 이상이 미국이라 피해가 커요.',
      cards:[{pos:false,icon:'',title:'토요타 이익 크게 줄 수 있음',desc:'관세 때문에 매년 수조원 손해 가능성'},{pos:false,icon:'',title:'엔화 강세까지 겹치면 이중 타격',desc:'달러로 번 돈이 엔화로 환전 시 줄어듦'}]}},
  { id:'story-geo', icon:'', cause:'이란 전쟁·에너지 위기', effect:'방위산업 수혜 ↑', type:'pos',
    nodes:['geopolitic','energy_rise','defense','trading_co'],
    detail:{ emoji:'', title:'세계가 불안할수록 방위산업이 뜬다',
      body:'중동에서 전쟁이 일어나면서 석유 값이 올랐어요. 일본은 석유를 90% 이상 수입에 의존하기 때문에 기업 비용이 많이 늘었어요. 하지만 군사 장비 회사들은 주문이 폭증하고, 자원을 거래하는 종합상사도 이익이 늘었어요.',
      cards:[{pos:true,icon:'',title:'방위산업 수주 급증',desc:'IHI·미쓰비시중공업 등 군사 장비 회사'},{pos:false,icon:'',title:'에너지 비용 상승',desc:'공장·물류 비용 증가로 일반 기업 부담'}]}},
];

const BASE_ARROW_LABELS = [
  {s:'boj',       t:'banking',      text:'이자 수익 ↑'},
  {s:'ai_boom',   t:'semicon',      text:'수요 폭증'},
  {s:'tariff',    t:'auto',         text:'가격 경쟁력 ↓'},
  {s:'yen',       t:'auto',         text:'환율 타격'},
  {s:'geopolitic',t:'energy_rise',  text:'석유값 ↑'},
  {s:'energy_rise',t:'transport',   text:'연료비 부담'},
  {s:'policy',    t:'banking',      text:'규제 영향'}
];

const PERIODS = {
  last: {
    mood: "bullish",
    headline: "지난주: 엔화 약세 흐름과 은행주 강세",
    activeFlow: ["yen","auto","s_toyota"],
    heatMap: {
      yen: 1.19,
      banking: 5.87,
      ai_boom: 12.52,
      trading_co: 5.26,
      auto: 4.83,
      s_mufg: 5.87,
      s_tel: 2.59,
      s_softbank: 12.52,
      s_itochu: 5.26,
      s_toyota: 4.83
    },
    topStory: {
      cause: "엔화 약세",
      effect: "수출·자동차 심리 개선",
      type: "pos",
      icon: "",
      detail: "엔화 약세 흐름이 이어지며 수출주 심리가 개선됐어요."
    },
    dateLabel: "지난주",
    overrides: {
      nodes: {
        yen: { sub: "엔화 약세 흐름" },
        banking: { sub: "은행주 강세" },
        semicon: { sub: "반도체 혼조" },
        ai_boom: { sub: "AI 투자 기대" },
        trading_co: { sub: "자원·상사 견조" },
        auto: { sub: "수출주 방어" },
        s_mufg: { sub: "은행 대표주" },
        s_tel: { sub: "반도체 장비" },
        s_softbank: { sub: "AI 투자" },
        s_itochu: { sub: "종합상사" },
        s_toyota: { sub: "자동차" }
      },
      stories: [
        { id:'last-bank', icon:'', cause:'은행주 강세', effect:'금융 섹터 견조', type:'pos',
          nodes:['boj','banking','s_mufg'],
          detail:{ emoji:'', title:'은행주가 주간 강세',
            body:'금리 정상화 흐름이 이어지며 은행주 심리가 강했어요.',
            cards:[{pos:true,icon:'',title:'NIM 기대 강화',desc:'금리 상승은 은행 수익에 우호적'}]}},
        { id:'last-ai', icon:'', cause:'AI 테마 강세', effect:'AI 투자 기대 확대', type:'pos',
          nodes:['ai_boom','s_softbank'],
          detail:{ emoji:'', title:'지난주에도 AI 열풍이 강세 흐름을 이어갔어요',
            body:'AI 투자 기대가 이어지며 관련주 심리가 강했어요.',
            cards:[{pos:true,icon:'',title:'AI 모멘텀 재점화',desc:'테마주 중심의 강세'}]}},
        { id:'last-auto', icon:'', cause:'엔화 약세', effect:'수출주 심리 개선', type:'pos',
          nodes:['yen','auto','s_toyota'],
          detail:{ emoji:'', title:'엔화 약세가 수출주 방어',
            body:'엔화 약세가 수출주 심리에 긍정적으로 작용했어요.',
            cards:[{pos:true,icon:'',title:'수출주 수혜',desc:'환율 방향이 실적에 우호적'}]}}
      ]
    }
  },
  this: {
    mood: "mixed",
    headline: "이번주: 환율 관망 속 금융주 주도",
    activeFlow: ["boj","banking","s_mufg"],
    heatMap: {
      yen: -0.09,
      banking: 5.36,
      semicon: 0.97,
      ai_boom: -2.25,
      trading_co: 2.36,
      auto: 0.96,
      s_mufg: 5.36,
      s_tel: -1.08,
      s_softbank: -2.25,
      s_itochu: 2.36,
      s_toyota: 0.96
    },
    topStory: {
      cause: "은행주 강세 지속",
      effect: "금융 섹터 주도",
      type: "pos",
      icon: "",
      detail: "은행주 강세 흐름이 이어지며 금융 섹터가 시장을 주도했어요."
    },
    dateLabel: "이번주",
    overrides: {
      nodes: {
        yen: { sub: "환율 방향성 관망" },
        banking: { sub: "금융주 중심 흐름" },
        semicon: { sub: "종목별 혼조" },
        ai_boom: { sub: "테마 조정" },
        trading_co: { sub: "자원·상사 견조" },
        auto: { sub: "수출주 관망" },
        s_mufg: { sub: "은행 대표주" },
        s_tel: { sub: "반도체 장비" },
        s_softbank: { sub: "AI 투자" },
        s_itochu: { sub: "종합상사" },
        s_toyota: { sub: "자동차" }
      },
      stories: [
        { id:'this-bank', icon:'', cause:'금융주 주도', effect:'은행주 강세 흐름', type:'pos',
          nodes:['boj','banking','s_mufg'],
          detail:{ emoji:'', title:'은행주가 시장 상승을 주도',
            body:'은행주가 강세 흐름을 유지하며 금융 섹터가 견조했어요.',
            cards:[{pos:true,icon:'',title:'금리 정상화 기대',desc:'은행 수익성 개선 기대 지속'}]}},
        { id:'this-semi', icon:'', cause:'반도체 변동성', effect:'종목별 혼조', type:'neu',
          nodes:['ai_boom','semicon','s_tel'],
          detail:{ emoji:'', title:'반도체는 방향성 엇갈림',
            body:'반도체 업종은 종목별로 흐름이 엇갈렸어요.',
            cards:[{pos:true,icon:'',title:'AI 수요 유지',desc:'수요는 견조하나 변동성 확대'}]}},
        { id:'this-ai', icon:'', cause:'AI 테마 조정', effect:'단기 숨 고르기', type:'neg',
          nodes:['ai_boom','s_softbank'],
          detail:{ emoji:'', title:'AI 테마는 단기 조정',
            body:'AI 테마가 단기 숨 고르기에 들어가며 변동성이 커졌어요.',
            cards:[{pos:false,icon:'',title:'변동성 확대',desc:'테마주 중심 조정 지속 가능'}]}}
      ]
    }
  },
  next: {
    mood: "mixed",
    headline: "다음주 예상: 변동성 확대 가능성",
    activeFlow: ["tariff","yen","auto","s_toyota"],
    heatMap: {
      yen: 0.73,
      banking: 7.7,
      semicon: -2.4,
      ai_boom: 2.9,
      trading_co: 4.2,
      auto: 0.1
    },
    topStory: {
      cause: "관세·환율 변수",
      effect: "수출주 변동성",
      type: "neg",
      icon: "",
      detail: "관세와 환율 변수가 이어질 경우 수출주 변동성이 커질 수 있어요."
    },
    dateLabel: "다음주 예상",
    overrides: {
      nodes: {
        yen: { sub: "환율 방향성 주시" },
        banking: { sub: "금융주 과열 점검" },
        semicon: { sub: "업종 변동성" },
        ai_boom: { sub: "AI 투자 기대" },
        trading_co: { sub: "자원·상사 견조" },
        auto: { sub: "수출주 민감" },
        s_mufg: { sub: "은행 대표주" },
        s_tel: { sub: "반도체 장비" },
        s_softbank: { sub: "AI 투자" },
        s_itochu: { sub: "종합상사" },
        s_toyota: { sub: "자동차" }
      },
      stories: [
        { id:'next-vol', icon:'', cause:'상승 이후 구간', effect:'변동성 확대 예상', type:'neu',
          nodes:['boj','yen'],
          detail:{ emoji:'', title:'상승 후 변동성 구간',
            body:'상승 이후 구간에서는 차익실현 압력이 커질 수 있어요.',
            cards:[{pos:false,icon:'',title:'단기 변동성',desc:'이벤트 대응 필요'}]}},
        { id:'next-fx', icon:'', cause:'환율 변수', effect:'수출주 민감', type:'neu',
          nodes:['yen','auto','s_toyota'],
          detail:{ emoji:'', title:'환율이 핵심 변수',
            body:'환율 방향성에 따라 수출주 민감도가 높아질 수 있어요.',
            cards:[{pos:false,icon:'',title:'환율 방향성 주시',desc:'작은 변동에도 실적 영향'}]}},
        { id:'next-semi', icon:'', cause:'반도체 변동성', effect:'종목별 차별화', type:'neu',
          nodes:['ai_boom','semicon','s_tel'],
          detail:{ emoji:'', title:'반도체는 종목별 차별화',
            body:'반도체 업종은 종목별 흐름이 달라질 수 있어요.',
            cards:[{pos:false,icon:'',title:'선별 대응 필요',desc:'지표·가이던스 확인'}]}}
      ]
    }
  }
};

const EVIDENCE_SOURCES = {
  boj_20260319: { title:"BOJ Statement on Monetary Policy (Mar 19, 2026)", url:"https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260319a.pdf" },
  seaj_20260115: { title:"SEAJ Market Forecast Report (Jan 15, 2026)", url:"https://www.seaj.or.jp/english/file/jan2026seajforecastforpress_e.pdf" },
  mufg_fx_20260330: { title:"MUFG FX Weekly (Mar 30, 2026)", url:"https://www.mufgresearch.com/fx/fx-weekly-30-march-2026/" },
  ap_auto_2025: { title:"AP: Honda profits hit by 25% auto tariffs (2025)", url:"https://apnews.com/article/4995ef098e91d164c1887b0ae621ab3a" }
};

const EVIDENCE_MAP = {
  "geopolitic->energy_rise": ["boj_20260319"],
  "ai_boom->semicon": ["seaj_20260115"],
  "tariff->auto": ["ap_auto_2025"]
};

const PERIOD_GRAPHS = {
  last: {
    links: [
      {s:'wage',     t:'trading_co',tp:'positive',w:2},
      {s:'supply_chain',t:'auto',tp:'negative',w:4},
      {s:'supply_chain',t:'semicon',tp:'negative',w:3},
      {s:'supply_chain',t:'transport',tp:'negative',w:3},
      {s:'policy',  t:'etf_sell',tp:'neutral', w:3},
      {s:'geopolitic',t:'energy_rise',tp:'positive',w:5},
      {s:'energy_rise',t:'transport',tp:'negative',w:4},
      {s:'energy_rise',t:'boj',tp:'positive',w:3},
      {s:'boj',      t:'yen',    tp:'positive', w:3},
      {s:'ai_boom',  t:'semicon',tp:'positive', w:4},
      {s:'energy_rise',t:'trading_co',tp:'positive',w:4},
      {s:'tariff',   t:'auto',   tp:'negative', w:5},
      {s:'banking',  t:'s_mufg', tp:'positive', w:4},
      {s:'semicon',  t:'s_tel',  tp:'positive', w:4},
      {s:'ai_boom',  t:'s_softbank',tp:'positive',w:4},
      {s:'trading_co',t:'s_itochu',tp:'positive',w:5},
      {s:'auto',     t:'s_toyota',tp:'negative',w:5}
    ],
    activeFlow: ["yen","auto","s_toyota"]
  },
  this: {
    links: [
      {s:'wage',     t:'trading_co',tp:'positive',w:2},
      {s:'supply_chain',t:'auto',tp:'negative',w:4},
      {s:'supply_chain',t:'semicon',tp:'negative',w:3},
      {s:'supply_chain',t:'transport',tp:'negative',w:3},
      {s:'policy',  t:'etf_sell',tp:'neutral', w:3},
      {s:'energy_rise',t:'boj',tp:'positive',w:3},
      {s:'energy_rise',t:'transport',tp:'negative',w:4},
      {s:'boj',      t:'yen',    tp:'positive', w:3},
      {s:'boj',      t:'banking',tp:'positive', w:5},
      {s:'ai_boom',  t:'semicon',tp:'positive', w:5},
      {s:'tariff',   t:'auto',   tp:'negative', w:5},
      {s:'tariff',   t:'semicon',tp:'negative', w:3},
      {s:'banking',  t:'s_mufg', tp:'positive', w:5},
      {s:'semicon',  t:'s_tel',  tp:'positive', w:5},
      {s:'ai_boom',  t:'s_softbank',tp:'positive',w:4},
      {s:'trading_co',t:'s_itochu',tp:'positive',w:5},
      {s:'auto',     t:'s_toyota',tp:'negative',w:5}
    ],
    activeFlow: ["boj","banking","s_mufg"]
  },
  next: {
    links: [
      {s:'wage',     t:'trading_co',tp:'positive',w:2},
      {s:'supply_chain',t:'auto',tp:'negative',w:4},
      {s:'supply_chain',t:'semicon',tp:'negative',w:3},
      {s:'supply_chain',t:'transport',tp:'negative',w:3},
      {s:'policy',  t:'etf_sell',tp:'neutral', w:3},
      {s:'energy_rise',t:'boj',tp:'positive',w:3},
      {s:'energy_rise',t:'transport',tp:'negative',w:4},
      {s:'boj',      t:'yen',    tp:'positive', w:3},
      {s:'yen',      t:'auto',   tp:'negative', w:5},
      {s:'tariff',   t:'auto',   tp:'negative', w:5},
      {s:'tariff',   t:'semicon',tp:'negative', w:3},
      {s:'ai_boom',  t:'semicon',tp:'positive', w:4},
      {s:'energy_rise',t:'trading_co',tp:'positive',w:4},
      {s:'banking',  t:'s_mufg', tp:'positive', w:4},
      {s:'semicon',  t:'s_tel',  tp:'positive', w:4},
      {s:'ai_boom',  t:'s_softbank',tp:'positive',w:4},
      {s:'trading_co',t:'s_itochu',tp:'positive',w:4},
      {s:'auto',     t:'s_toyota',tp:'negative',w:5}
    ],
    activeFlow: ["tariff","yen","auto","s_toyota"]
  }
};

const JP_DAILY = {
  "_updated": "2026-04-04",
  "byDate": {
    "2026-04-04": {
      "mood": "mixed",
      "headline": "오늘: 은행 강세 · 반도체 혼조",
      "activeFlow": ["boj","banking","s_mufg"],
      "heatMap": {
        "banking": 1.9,
        "semicon": -0.8,
        "ai_boom": 0.6,
        "auto": 0.2
      },
      "topStory": {
        "cause": "금리 정상화 기대",
        "effect": "은행주 강세",
        "type": "pos",
        "icon": "🏦",
        "detail": "오늘은 금리 정상화 기대가 부각되며 은행주가 상대적으로 강했어요."
      },
      "overrides": {
        "nodes": {
          "s_mufg": { "sub": "8306.T · 오늘 +1.9%" },
          "s_tel": { "sub": "8035.T · 오늘 -0.8%" },
          "s_softbank": { "sub": "9984.T · 오늘 +0.6%" },
          "s_itochu": { "sub": "8001.T · 오늘 +0.4%" },
          "s_toyota": { "sub": "7203.T · 오늘 +0.2%" }
        }
      },
      "changes": {
        "Nikkei225": 0.5,
        "TOPIX": 0.7,
        "USDJPY": -0.1,
        "8035.T": -0.8,
        "6857.T": 0.4,
        "8306.T": 1.9,
        "9984.T": 0.6,
        "8001.T": 0.4,
        "7203.T": 0.2
      }
    }
  }
};

const JP_LIVE = {
  "_updated": "2026-04-04 10:31 JST",
  "^N225": {
    "label": "닛케이 225",
    "price": null,
    "pct": null
  },
  "USDJPY=X": {
    "label": "달러/엔",
    "price": null,
    "pct": null
  },
  "8035.T": {
    "label": "도쿄일렉트론",
    "price": null,
    "pct": null
  },
  "6857.T": {
    "label": "어드반테스트",
    "price": null,
    "pct": null
  },
  "8306.T": {
    "label": "미쓰비시UFJ",
    "price": null,
    "pct": null
  },
  "9984.T": {
    "label": "소프트뱅크",
    "price": null,
    "pct": null
  },
  "8001.T": {
    "label": "이토추상사",
    "price": null,
    "pct": null
  },
  "7203.T": {
    "label": "토요타",
    "price": null,
    "pct": null
  }
};

const EXPERT = {
  _updated: "2026-04-04",
  // signals: add expert inputs here to influence next-week forecast
  // bias: 'pos' | 'neg' | 'neu', weight: 0~1
  signals: [
    // { id: 'boj_outlook', label: 'BOJ Outlook', bias: 'neu', weight: 0.4, scope: 'macro' },
    // { id: 'oecd_growth', label: 'OECD Growth', bias: 'neg', weight: 0.3, scope: 'macro' },
    // { id: 'tankan', label: 'BOJ Tankan', bias: 'pos', weight: 0.3, scope: 'risk' }
  ],
  // optional per-node adjustments for next-week forecast
  // impact: { key: signed weight } e.g., { nikkei: 0.2, yen: -0.1 }
  impact: {}
};

const US_BASE_NODES = [
  {id:'geo', label:'지정학 리스크', labelB:'중동 긴장', sub:'확전 우려', x:130, y:210, w:170, h:54,
   fill:'#ffffff', bC:'#b91c1c', type:'macro', badge:'리스크', bB:'rgba(185,28,28,.08)',
   d:{
     b:{ emoji:'', title:'중동 긴장이 금융시장 변동성을 키워요',
       body:'전쟁·확전 위험은 에너지 가격과 리스크 프리미엄을 동시에 끌어올립니다.',
       cards:[{pos:false,icon:'',title:'변동성 확대',desc:'위험회피 심리가 강해져요'},{pos:true,icon:'',title:'에너지/방산 수요',desc:'일부 업종 수혜 가능'}]},
     m:{ badge:'리스크', body:'지정학 리스크는 단기 위험자산 흐름을 좌우합니다.',
       impact:'<span class="neg">▼ 위험자산 변동성 확대</span>'},
     e:{ badge:'리스크', metrics:[], body:'확전 여부가 시장 심리를 좌우해요.',
       impact:'<span class="neg">▼ 리스크 프리미엄 상승</span>'}
   }},

  {id:'fed', label:'연준 금리 동결', labelB:'통화정책', sub:'동결 기조', x:330, y:210, w:175, h:54,
   fill:'#ffffff', bC:'#6b7280', type:'macro', badge:'정책', bB:'rgba(107,114,128,.08)',
   d:{
     b:{ emoji:'', title:'연준은 금리 동결 기조를 이어가고 있어요',
       body:'금리 경로 기대가 성장주와 금융주의 방향성을 좌우합니다.',
       cards:[{pos:true,icon:'',title:'인하 기대는 주가에 우호적',desc:'할인율 부담 완화'},{pos:false,icon:'',title:'인하 지연 시 변동성',desc:'실적·금리 기대 충돌'}]},
     m:{ badge:'정책', body:'동결 기조 속 인하 시점/속도가 핵심 변수예요.',
       impact:'<span class="pos">▲ 성장주 모멘텀</span>　<span class="neg">▼ 장기금리 부담</span>'},
     e:{ badge:'정책', metrics:[], body:'연준의 금리 동결 기조가 확인됐어요.',
       impact:'<span class="pos">▲ 리스크 자산 선호</span>　<span class="neg">▼ 긴축 장기화 리스크</span>'}
   }},

  {id:'inflation', label:'물가 둔화', labelB:'디스인플레', sub:'물가 둔화', x:520, y:210, w:175, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'macro', badge:'기회', bB:'rgba(37,99,235,.07)',
   d:{
     b:{ emoji:'', title:'물가 둔화 흐름이 이어지고 있어요',
       body:'물가 둔화는 금리 인하 기대를 키워 성장주에 우호적입니다.',
       cards:[{pos:true,icon:'',title:'물가 둔화는 안도 재료',desc:'인하 기대 확대'},{pos:false,icon:'',title:'재반등 시 부담',desc:'금리 인하 지연'}]},
     m:{ badge:'물가', body:'디스인플레이션 지속 여부가 핵심이에요.',
       impact:'<span class="pos">▲ 위험자산 선호</span>　<span class="neg">▼ 인플레 재상승 리스크</span>'},
     e:{ badge:'물가', metrics:[], body:'물가 둔화 흐름이 이어지고 있어요.',
       impact:'<span class="pos">▲ 인하 기대 확대</span>'}
   }},

  {id:'growth', label:'성장 둔화', labelB:'경기 둔화', sub:'성장 둔화', x:710, y:210, w:170, h:54,
   fill:'#ffffff', bC:'#b91c1c', type:'macro', badge:'리스크', bB:'rgba(185,28,28,.08)',
   d:{
     b:{ emoji:'', title:'성장 모멘텀이 둔화되는 흐름이에요',
       body:'성장 둔화는 실적 기대와 위험자산 선호에 부담을 줍니다.',
       cards:[{pos:false,icon:'',title:'성장 둔화는 방어 선호',desc:'경기민감주 부담'}]},
     m:{ badge:'경기', body:'소비 둔화가 실적에 반영될 수 있어요.',
       impact:'<span class="neg">▼ 경기 민감주</span>'},
     e:{ badge:'경기', metrics:[], body:'성장 둔화 흐름이 확인돼요.',
       impact:'<span class="neg">▼ 성장 둔화 리스크</span>'}
   }},

  {id:'earnings', label:'어닝 전망', labelB:'가이던스', sub:'실적 전망', x:900, y:210, w:180, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'macro', badge:'기회', bB:'rgba(37,99,235,.07)',
   d:{
     b:{ emoji:'', title:'실적 전망이 주가에 직접적인 영향',
       body:'가이던스 변화가 업종별 흐름을 좌우할 수 있어요.',
       cards:[{pos:true,icon:'',title:'이익 성장 기대는 밸류 지지',desc:'가이던스 상향 시 상승 탄력'},{pos:false,icon:'',title:'가이던스 하향 시 조정',desc:'실적 기대가 꺾이면 변동성 확대'}]},
     m:{ badge:'실적', body:'실적 전망이 유지되는지가 핵심이에요.',
       impact:'<span class="pos">▲ 이익 성장 기대</span>'},
     e:{ badge:'실적', metrics:[], body:'실적 전망의 방향성이 핵심이에요.',
       impact:'<span class="pos">▲ 밸류에이션 지지</span>'}
   }},

  {id:'tech', label:'빅테크', labelB:'기술주', sub:'성장주', x:160, y:560, w:150, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'sp', badge:'섹터', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'기술주는 금리와 AI에 민감', body:'금리가 높으면 부담, AI 투자는 호재.', cards:[]},
       m:{badge:'섹터', body:'AI·클라우드 성장 속도가 핵심.', impact:''},
       e:{badge:'섹터', metrics:[], body:'대형주 실적과 밸류에이션이 관건.', impact:''}}},
  {id:'financials', label:'금융', labelB:'금융주', sub:'은행/보험', x:360, y:560, w:140, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'sp', badge:'섹터', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'금융주는 금리 상승에 유리', body:'순이자마진이 개선돼요.', cards:[]},
       m:{badge:'섹터', body:'금리 방향성이 핵심 변수.', impact:''},
       e:{badge:'섹터', metrics:[], body:'대출 성장/신용비용 변화 주목.', impact:''}}},
  {id:'energy', label:'에너지', labelB:'에너지', sub:'유가 민감', x:540, y:560, w:140, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'sp', badge:'섹터', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'에너지주는 유가에 민감', body:'유가 상승이 수익을 끌어올려요.', cards:[]},
       m:{badge:'섹터', body:'유가/정제마진과 배당이 핵심.', impact:''},
       e:{badge:'섹터', metrics:[], body:'현금흐름과 주주환원이 중요.', impact:''}}},

  {id:'consumer', label:'소비재', labelB:'소비재', sub:'소비 민감', x:720, y:560, w:140, h:54,
   fill:'#ffffff', bC:'#b91c1c', type:'sn', badge:'피해', bB:'rgba(185,28,28,.08)',
   d:{ b:{emoji:'', title:'소비 둔화는 소비재에 부담', body:'금리와 물가가 소비를 압박할 수 있어요.', cards:[]},
       m:{badge:'피해', body:'소비 둔화가 민감하게 반영됩니다.', impact:''},
       e:{badge:'피해', metrics:[], body:'소비지표가 핵심 변수입니다.', impact:''}}},

  {id:'s_aapl', label:'애플', labelB:'Apple', sub:'AAPL', x:180, y:740, w:120, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'아이폰·서비스가 실적 핵심', body:'소비 심리에 민감하지만 생태계 충성도가 높아요.', cards:[]},
       m:{badge:'종목', body:'서비스 매출 비중과 신제품 사이클이 관건.', impact:''},
       e:{badge:'종목', metrics:[], body:'매출 다각화와 마진 추세가 핵심.', impact:''}}},
  {id:'s_msft', label:'마이크로소프트', labelB:'Microsoft', sub:'MSFT', x:330, y:740, w:140, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'클라우드와 AI가 성장 동력', body:'Azure 성장률과 AI 도입 속도가 핵심이에요.', cards:[]},
       m:{badge:'종목', body:'클라우드 수요 둔화 여부가 단기 변수.', impact:''},
       e:{badge:'종목', metrics:[], body:'AI 서비스 확장과 마진 개선이 관건.', impact:''}}},
  {id:'s_nvda', label:'엔비디아', labelB:'NVIDIA', sub:'NVDA', x:500, y:740, w:130, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'AI 가속기 수요가 실적을 견인', body:'데이터센터 투자 확대가 가장 큰 변수예요.', cards:[]},
       m:{badge:'종목', body:'AI 칩 수요와 공급능력의 균형이 핵심.', impact:''},
       e:{badge:'종목', metrics:[], body:'가이던스와 수주 추이가 변동성을 좌우.', impact:''}}},
  {id:'s_jpm', label:'JP모건', labelB:'JPM', sub:'JPM', x:660, y:740, w:120, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'미국 대표 은행주', body:'금리와 대출 수요가 실적을 좌우해요.', cards:[]},
       m:{badge:'종목', body:'NIM과 신용비용 변화가 관건.', impact:''},
       e:{badge:'종목', metrics:[], body:'대출 성장과 자본 환원이 핵심.', impact:''}}},
  {id:'s_xom', label:'엑슨모빌', labelB:'Exxon', sub:'XOM', x:800, y:740, w:120, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'유가와 정제마진에 민감', body:'유가 상승은 수익 개선으로 이어져요.', cards:[]},
       m:{badge:'종목', body:'CAPEX와 배당 정책이 중요.', impact:''},
       e:{badge:'종목', metrics:[], body:'현금흐름과 주주환원이 핵심.', impact:''}}}
 ,
  {id:'s_amzn', label:'아마존', labelB:'Amazon', sub:'AMZN', x:940, y:740, w:120, h:54,
   fill:'#ffffff', bC:'#2563eb', type:'stock', badge:'종목', bB:'rgba(37,99,235,.08)',
   d:{ b:{emoji:'', title:'소비와 클라우드가 핵심', body:'AWS와 리테일 수요가 실적을 좌우해요.', cards:[]},
       m:{badge:'종목', body:'AWS 성장률과 마진 회복이 관건.', impact:''},
       e:{badge:'종목', metrics:[], body:'AI 인프라 투자와 비용 효율화가 핵심.', impact:''}}}
 ,
  {id:'s_tgt', label:'타깃', labelB:'Target', sub:'TGT', x:1100, y:740, w:120, h:54,
   fill:'#ffffff', bC:'#b91c1c', type:'stock', badge:'피해', bB:'rgba(185,28,28,.08)',
   d:{ b:{emoji:'', title:'소비 둔화에 민감', body:'소비 위축은 매출과 마진에 부담이 될 수 있어요.', cards:[]},
       m:{badge:'피해', body:'소비 둔화가 실적에 직접 반영됩니다.', impact:''},
       e:{badge:'피해', metrics:[], body:'재고·할인 경쟁이 리스크 요인입니다.', impact:''}}}
];

const US_BASE_LINKS = [
  {s:'geo', t:'energy', tp:'positive', w:4},
  {s:'geo', t:'tech', tp:'negative', w:4},
  {s:'inflation', t:'fed', tp:'positive', w:4},
  {s:'inflation', t:'financials', tp:'negative', w:3},
  {s:'fed', t:'tech', tp:'negative', w:4},
  {s:'fed', t:'financials', tp:'positive', w:4},
  {s:'growth', t:'earnings', tp:'positive', w:3},
  {s:'growth', t:'consumer', tp:'negative', w:4},
  {s:'earnings', t:'tech', tp:'positive', w:4},
  {s:'growth', t:'tech', tp:'negative', w:3},
  {s:'tech', t:'s_aapl', tp:'positive', w:4},
  {s:'tech', t:'s_msft', tp:'positive', w:4},
  {s:'tech', t:'s_nvda', tp:'positive', w:5},
  {s:'tech', t:'s_amzn', tp:'positive', w:4},
  {s:'financials', t:'s_jpm', tp:'positive', w:4},
  {s:'energy', t:'s_xom', tp:'positive', w:4},
  {s:'consumer', t:'s_tgt', tp:'negative', w:4}
];

const US_BASE_STORIES = [];
const US_BASE_ARROW_LABELS = [
  {s:'geo', t:'energy', text:'에너지 수혜'},
  {s:'geo', t:'tech', text:'리스크 부담'},
  {s:'inflation', t:'fed', text:'물가 압력'},
  {s:'fed', t:'tech', text:'밸류 부담'},
  {s:'earnings', t:'tech', text:'실적 모멘텀'}
];

const US_PERIODS = {
  last: {
    mood: "mixed",
    headline: "지난주: 지정학 리스크 지속 · 물가 둔화 기대와 금리 관망",
    activeFlow: ["geo","fed","inflation","growth","earnings"],
    heatMap: {
      geo: -0.8,
      fed: -0.4,
      inflation: 0.6,
      growth: -0.5,
      earnings: 0.4,
      tech: 0.2,
      financials: 0.1,
      energy: 0.7,
      consumer: -0.4,
      s_aapl: 0.1,
      s_msft: 0.1,
      s_nvda: 0.2,
      s_jpm: 0.1,
      s_xom: 0.6,
      s_tgt: -0.3
    },
    dateLabel: "지난주",
    overrides: { nodes: {} }
  },
  this: {
    mood: "mixed",
    headline: "이번주: CPI/연준 기대 혼재 · 어닝 가이던스 주시",
    activeFlow: ["geo","fed","inflation","growth","earnings"],
    heatMap: {
      geo: -0.7,
      fed: -0.3,
      inflation: 0.5,
      growth: -0.4,
      earnings: 0.5,
      tech: 0.3,
      financials: 0.2,
      energy: 0.6,
      consumer: -0.3,
      s_aapl: 0.2,
      s_msft: 0.2,
      s_nvda: 0.3,
      s_jpm: 0.1,
      s_xom: 0.5,
      s_tgt: -0.3
    },
    dateLabel: "이번주",
    overrides: { nodes: {} }
  },
  next: {
    mood: "mixed",
    headline: "다음주 예상: CPI·어닝 가이던스에 따른 방향성",
    activeFlow: ["geo","fed","inflation","growth","earnings"],
    heatMap: {
      geo: -0.7,
      fed: -0.3,
      inflation: 0.4,
      growth: -0.4,
      earnings: 0.4,
      tech: 0.2,
      financials: 0.2,
      energy: 0.6,
      consumer: -0.3,
      s_aapl: 0.1,
      s_msft: 0.1,
      s_nvda: 0.2,
      s_jpm: 0.1,
      s_xom: 0.5,
      s_tgt: -0.3
    },
    dateLabel: "다음주 예상",
    overrides: { nodes: {} }
  }
};

const US_EVIDENCE_SOURCES = {};
const US_EVIDENCE_MAP = {};

const US_PERIOD_GRAPHS = {
  last: {
    links: [
      {s:'geo', t:'energy', tp:'positive', w:4},
      {s:'geo', t:'tech', tp:'negative', w:4},
      {s:'inflation', t:'fed', tp:'positive', w:4},
      {s:'fed', t:'tech', tp:'negative', w:4},
      {s:'fed', t:'financials', tp:'positive', w:4},
      {s:'growth', t:'earnings', tp:'positive', w:3},
      {s:'growth', t:'consumer', tp:'negative', w:4},
      {s:'earnings', t:'tech', tp:'positive', w:4},
      {s:'tech', t:'s_nvda', tp:'positive', w:5},
      {s:'energy', t:'s_xom', tp:'positive', w:4},
      {s:'consumer', t:'s_tgt', tp:'negative', w:4}
    ],
    activeFlow: ["geo","fed","inflation","growth","earnings"]
  },
  this: {
    links: [
      {s:'geo', t:'energy', tp:'positive', w:4},
      {s:'geo', t:'tech', tp:'negative', w:4},
      {s:'inflation', t:'fed', tp:'positive', w:4},
      {s:'fed', t:'tech', tp:'negative', w:4},
      {s:'fed', t:'financials', tp:'positive', w:4},
      {s:'growth', t:'earnings', tp:'positive', w:3},
      {s:'growth', t:'consumer', tp:'negative', w:4},
      {s:'earnings', t:'tech', tp:'positive', w:4},
      {s:'tech', t:'s_aapl', tp:'positive', w:4},
      {s:'tech', t:'s_msft', tp:'positive', w:4},
      {s:'consumer', t:'s_tgt', tp:'negative', w:4}
    ],
    activeFlow: ["geo","fed","inflation","growth","earnings"]
  },
  next: {
    links: [
      {s:'geo', t:'energy', tp:'positive', w:4},
      {s:'geo', t:'tech', tp:'negative', w:4},
      {s:'inflation', t:'fed', tp:'positive', w:4},
      {s:'fed', t:'tech', tp:'negative', w:4},
      {s:'fed', t:'financials', tp:'positive', w:4},
      {s:'growth', t:'earnings', tp:'positive', w:3},
      {s:'growth', t:'consumer', tp:'negative', w:4},
      {s:'earnings', t:'tech', tp:'positive', w:4},
      {s:'financials', t:'s_jpm', tp:'positive', w:4},
      {s:'energy', t:'s_xom', tp:'positive', w:4},
      {s:'consumer', t:'s_tgt', tp:'negative', w:4}
    ],
    activeFlow: ["geo","fed","inflation","growth","earnings"]
  }
};

const US_DAILY = {
  _updated: "2026-04-04",
  byDate: {}
};

const US_LIVE = { _updated: "2026-04-04 10:31 JST" };

const US_USER_SECTOR_MAP = {
  tech: ["AAPL","MSFT","NVDA","AMZN","GOOGL","META","TSLA","AVGO","AMD","CRM","ORCL","INTC","QCOM","ADBE"],
  financials: ["JPM","BAC","WFC","GS","MS","C","BK","SCHW"],
  energy: ["XOM","CVX","COP","SLB","OXY"],
  consumer: ["WMT","COST","HD","LOW","MCD","SBUX","NKE"],
  healthcare: ["UNH","JNJ","PFE","MRK","LLY","ABT"],
  industrials: ["CAT","BA","GE","HON","LMT"],
  utilities: ["NEE","DUK","SO"],
  materials: ["LIN","APD","FCX"],
  comms: ["NFLX","DIS","CMCSA","T","VZ"],
  realestate: ["PLD","AMT","EQIX"]
};

const state = {
  currentLevel: 0,
  currentMarket: 'jp',
  activeNode: null,
  currentPeriod: 'this',
  previousPeriod: null,
  currentNodes: [],
  currentLinks: [],
  currentArrowLabels: [],
  currentStories: [],
  nm: {},
  changeSummary: null,
  contextLine: null
};

const fp  = v => v == null ? 'N/A' : v >= 1000 ? v.toLocaleString('ja-JP',{maximumFractionDigits:0}) : v.toFixed(2);
const pctHtml = p => p == null
  ? `<span class="na">—</span>`
  : `<span class="${p>=0?'up':'dn'}">${p>=0?'▲':'▼'}${p>=0?'+':''}${p.toFixed(2)}%</span>`;

const deepClone = obj => JSON.parse(JSON.stringify(obj));

function getSharedNodeStyle(n){
  const type = n && n.type ? n.type : '';
  const badge = n && n.badge ? n.badge : '';
  const fillMap = {
    '피해':   '#dc2626',
    '리스크': '#dc2626',
    '수혜':   '#2563eb',
    '기회':   '#2563eb',
    '정책':   '#475569',
    '섹터':   '#1d4ed8',
    '종목':   '#1d4ed8',
    '관심':   '#1d4ed8',
    '정보':   '#475569'
  };
  const fill = fillMap[badge]
    ? fillMap[badge]
    : (type === 'sn' ? '#dc2626' : (type === 'sp' || type === 'stock' ? '#1d4ed8' : '#475569'));
  const toneMap = {
    '리스크': ['#b91c1c', 'rgba(185,28,28,.08)'],
    '기회':   ['#2563eb', 'rgba(37,99,235,.08)'],
    '정책':   ['#6b7280', 'rgba(107,114,128,.08)'],
    '섹터':   ['#2563eb', 'rgba(37,99,235,.08)'],
    '종목':   ['#2563eb', 'rgba(37,99,235,.08)'],
    '관심':   ['#2563eb', 'rgba(37,99,235,.08)'],
    '정보':   ['#6b7280', 'rgba(107,114,128,.08)']
  };
  let bC, bB;
  if(toneMap[badge]){
    [bC, bB] = toneMap[badge];
  } else if(type === 'sn'){
    [bC, bB] = ['#b91c1c', 'rgba(185,28,28,.08)'];
  } else if(type === 'sp' || type === 'stock'){
    [bC, bB] = ['#2563eb', 'rgba(37,99,235,.08)'];
  } else {
    [bC, bB] = ['#6b7280', 'rgba(107,114,128,.08)'];
  }
  return { fill, bC, bB };
}

function applySharedStyle(n){
  if(!n) return n;
  const st = getSharedNodeStyle(n);
  n.fill = st.fill;
  n.bC = st.bC;
  n.bB = st.bB;
  return n;
}

function mergeDeep(target, source){
  if(!source) return target;
  Object.keys(source).forEach(k => {
    const sv = source[k];
    const tv = target[k];
    if(sv && typeof sv === 'object' && !Array.isArray(sv) &&
       tv && typeof tv === 'object' && !Array.isArray(tv)){
      mergeDeep(tv, sv);
    } else {
      target[k] = sv;
    }
  });
  return target;
}

function buildPeriodState(period, base){
  const o = period.overrides || {};
  const nodes = base.nodes.map(n => mergeDeep(deepClone(n), (o.nodes && o.nodes[n.id]) || null));
  const arrowLabels = o.arrowLabels ? deepClone(o.arrowLabels) : deepClone(base.arrowLabels);
  const stories = o.stories ? deepClone(o.stories) : deepClone(base.stories);
  return {nodes, arrowLabels, stories};
}

function mergeOverrides(base, extra){
  const merged = deepClone(base || {});
  return mergeDeep(merged, extra || {});
}

const linkKey = l => `${l.s}->${l.t}`;

function buildLinksForPeriod(periodKey, periodGraphs, baseLinks){
  const cfg = periodGraphs[periodKey] || {};
  return deepClone(cfg.links || baseLinks);
}

function diffLinks(prevLinks, nextLinks){
  const prev = {}; const next = {};
  prevLinks.forEach(l => prev[linkKey(l)] = l);
  nextLinks.forEach(l => next[linkKey(l)] = l);
  const added = new Set();
  const removed = new Set();
  const changed = new Set();
  Object.keys(next).forEach(k => {
    if(!prev[k]) added.add(k);
    else {
      const a = prev[k], b = next[k];
      if(a.w !== b.w || a.tp !== b.tp) changed.add(k);
    }
  });
  Object.keys(prev).forEach(k => { if(!next[k]) removed.add(k); });
  return {added, removed, changed, prevMap:prev, nextMap:next};
}

function getDateKey(live){
  if(live && live._updated){
    const part = live._updated.split(' ')[0];
    if(/^\d{4}-\d{2}-\d{2}$/.test(part)) return part;
  }
  const d = new Date();
  return d.toISOString().slice(0,10);
}

function getDailyData(daily, live){
  const key = getDateKey(live);
  const data = daily.byDate && daily.byDate[key];
  if(!data) return null;
  if(!data.dateLabel) data.dateLabel = key;
  return data;
}

const ALERT_THRESHOLD = 3.0;
function getAlertItems(daily, threshold){
  if(!daily || !daily.changes) return [];
  const th = threshold == null ? ALERT_THRESHOLD : threshold;
  return Object.entries(daily.changes)
    .filter(([,v]) => typeof v === 'number' && Math.abs(v) >= th)
    .map(([k,v]) => ({ key:k, pct:v }));
}

function setAlertMeta(daily, threshold, win){
  const items = getAlertItems(daily, threshold);
  const target = win || window;
  target.__ALERTS__ = {
    date: daily ? (daily.dateLabel || getDateKey()) : getDateKey(),
    threshold: threshold == null ? ALERT_THRESHOLD : threshold,
    items
  };
}

function liveTag(live, sym){
  const d = live[sym]; if(!d || d.price==null) return '';
  const u = d.pct >= 0;
  return `${fp(d.price)} (${u?'▲':'▼'}${u?'+':''}${d.pct.toFixed(2)}%)`;
}


const W2SW = [0, 1.0, 1.9, 3.0, 4.4, 6.0];
const W = '#ffffff';
const BD = '#e3ddd5';
const TITLE_FONT = '600 10px "IBM Plex Sans","Noto Sans KR","Pretendard","Helvetica Neue",sans-serif';
const DEFAULT_NODE = {
  w: 150,
  h: 50,
  fill: '#ffffff',
  bC: '#6b7280',
  bB: 'rgba(107,114,128,.08)',
  type: 'macro2',
  badge: '정보'
};

function initSvgMarkers(defs){
  const MSIZES = [
    {ids:['ap-sm','an-sm','au-sm'], w:8,  h:6,  rx:7.5, ry:3,  pts:'0 0,8 3,0 6'},
    {ids:['ap-md','an-md','au-md'], w:12, h:8,  rx:11,  ry:4,  pts:'0 0,12 4,0 8'},
    {ids:['ap-lg','an-lg','au-lg'], w:16, h:10, rx:14.5,ry:5,  pts:'0 0,16 5,0 10'}
  ];
  const MCOL = {ap:'#1d4ed8', an:'#dc2626', au:'#64748b'};
  MSIZES.forEach(({ids,w,h,rx,ry,pts}) => ids.forEach(id => {
    const pfx = id.split('-')[0], col = MCOL[pfx];
    const m = document.createElementNS('http://www.w3.org/2000/svg','marker');
    m.setAttribute('id',id); m.setAttribute('markerUnits','userSpaceOnUse');
    m.setAttribute('markerWidth',w); m.setAttribute('markerHeight',h);
    m.setAttribute('refX',rx); m.setAttribute('refY',ry); m.setAttribute('orient','auto');
    const p = document.createElementNS('http://www.w3.org/2000/svg','polygon');
    p.setAttribute('points',pts); p.setAttribute('fill',col);
    m.appendChild(p); defs.appendChild(m);
  }));
}

const wToTier = w => w <= 2 ? 'sm' : w === 3 ? 'md' : 'lg';
const VIEW_W = 1000;
const MOBILE_BREAK = 680;
const MOBILE_CENTER_X = 500;
const NODE_PAD_X = 16;
const NODE_PAD_Y = 16;
const NODE_FONT_SIZE = 10;

function measureTextWidth(text){
  const canvas = measureTextWidth._c || (measureTextWidth._c = document.createElement('canvas'));
  const ctx = canvas.getContext('2d');
  ctx.font = TITLE_FONT;
  return ctx.measureText(text).width;
}

function sizeNodesToText(nodes){
  nodes.forEach(n => {
    const label = n.labelB || n.label || '';
    const w = Math.ceil(measureTextWidth(label) + (NODE_PAD_X * 2));
    n.w = w;
    n.h = NODE_FONT_SIZE + (NODE_PAD_Y * 2);
  });
}

function centerNodesX(nodes){
  if(!nodes.length) return;
  let minX = Infinity, maxX = -Infinity;
  nodes.forEach(n => {
    const left = n.x - n.w/2;
    const right = n.x + n.w/2;
    minX = Math.min(minX, left);
    maxX = Math.max(maxX, right);
  });
  const center = (minX + maxX) / 2;
  const dx = (VIEW_W / 2) - center;
  nodes.forEach(n => { n.x += dx; });
}

function clampToView(nodes, margin = 100){
  if(!nodes.length) return;
  let minX = Infinity, maxX = -Infinity;
  nodes.forEach(n => {
    const left = n.x - n.w/2;
    const right = n.x + n.w/2;
    minX = Math.min(minX, left);
    maxX = Math.max(maxX, right);
  });
  let dx = 0;
  if(minX < margin) dx = margin - minX;
  if(maxX > VIEW_W - margin) dx = (VIEW_W - margin) - maxX;
  if(dx !== 0) nodes.forEach(n => { n.x += dx; });
}


function resolveOverlaps(nodes){
  if(nodes.length < 2) return;
  const pad = 8;
  for(let pass = 0; pass < 6; pass++){
    let moved = false;
    const sorted = [...nodes].sort((a,b) => (a.y - b.y));
    for(let i = 0; i < sorted.length; i++){
      const a = sorted[i];
      const aTop = a.y - a.h/2;
      const aBot = a.y + a.h/2;
      const aL = a.x - a.w/2;
      const aR = a.x + a.w/2;
      for(let j = i + 1; j < sorted.length; j++){
        const b = sorted[j];
        const bTop = b.y - b.h/2;
        const bBot = b.y + b.h/2;
        const bL = b.x - b.w/2;
        const bR = b.x + b.w/2;
        const xOverlap = Math.min(aR, bR) - Math.max(aL, bL);
        const yOverlap = Math.min(aBot, bBot) - Math.max(aTop, bTop);
        if(xOverlap > 0 && yOverlap > 0){
          const push = yOverlap + pad;
          b.y += push;
          moved = true;
        }
      }
    }
    if(!moved) break;
  }
}

function resolveOverlapsX(nodes, rowY){
  if(nodes.length < 2) return;
  const pad = 16;
  const rows = {};
  nodes.forEach(n => {
    const y = rowY[n.id];
    if(y == null) return;
    (rows[y] ||= []).push(n);
  });
  Object.values(rows).forEach(list => {
    list.sort((a,b) => a.x - b.x);
    for(let i = 1; i < list.length; i++){
      const prev = list[i-1];
      const cur = list[i];
      const minDist = prev.w/2 + cur.w/2 + pad;
      if(cur.x - prev.x < minDist){
        cur.x = prev.x + minDist;
      }
    }
    for(let i = list.length - 2; i >= 0; i--){
      const next = list[i+1];
      const cur = list[i];
      const minDist = cur.w/2 + next.w/2 + pad;
      if(next.x - cur.x < minDist){
        cur.x = next.x - minDist;
      }
    }
    // Keep the whole row within view bounds
    let minX = Infinity, maxX = -Infinity;
    list.forEach(n => {
      const left = n.x - n.w/2;
      const right = n.x + n.w/2;
      minX = Math.min(minX, left);
      maxX = Math.max(maxX, right);
    });
    let dx = 0;
    if(minX < 100) dx = 100 - minX;
    if(maxX > VIEW_W - 100) dx = (VIEW_W - 100) - maxX;
    if(dx !== 0) list.forEach(n => { n.x += dx; });
  });
}

function centerRows(nodes, rowY){
  const rows = {};
  nodes.forEach(n => {
    const y = rowY[n.id];
    if(y == null) return;
    (rows[y] ||= []).push(n);
  });
  Object.values(rows).forEach(list => {
    if(list.length === 0) return;
    let minX = Infinity, maxX = -Infinity;
    list.forEach(n => {
      const left = n.x - n.w/2;
      const right = n.x + n.w/2;
      minX = Math.min(minX, left);
      maxX = Math.max(maxX, right);
    });
    const center = (minX + maxX) / 2;
    const dx = (VIEW_W / 2) - center;
    list.forEach(n => { n.x += dx; });
  });
}

function layerForType(t){
  if(t === 'macro') return 0;      // 1차 원인
  if(t === 'macro2') return 1;     // 2차 원인/중간 요인
  if(t === 'sp' || t === 'sn') return 2;
  if(t === 'stock') return 3;      // 최종 영향 종목
  return 1;
}

function filterAdjacentLinks(links, layerMap){
  return (links || []).filter(l => {
    const a = layerMap[l.s];
    const b = layerMap[l.t];
    if(a == null || b == null) return false;
    if(Math.abs(a - b) === 1) return true;
    // Allow 1행(원인) → 2행(섹터) 직결
    if(a === 0 && b === 2) return true;
    return false;
  });
}

function computeLayerMap(nodes, links, maxLayer = 3){
  const layer = {};
  const maxByType = { macro:0, macro2:1, sp:2, sn:2, stock:3 };
  nodes.forEach(n => { layer[n.id] = layerForType(n.type); });
  const ids = nodes.map(n => n.id);
  for(let iter = 0; iter < ids.length; iter++){
    let changed = false;
    (links || []).forEach(l => {
      const s = layer[l.s];
      const t = layer[l.t];
      if(s == null || t == null) return;
      const tNode = nodes.find(n => n.id === l.t);
      if(tNode && tNode.type === 'stock'){
        if(layer[l.t] !== 3){
          layer[l.t] = 3;
          changed = true;
        }
        return;
      }
      const tMax = tNode ? (maxByType[tNode.type] ?? maxLayer) : maxLayer;
      let next = Math.min(s + 1, maxLayer);
      if(s === 2) next = Math.max(next, 3);
      if(tNode && (tNode.type === 'sp' || tNode.type === 'sn')) next = Math.max(next, 2);
      next = Math.min(next, tMax);
      if(next > t){
        layer[l.t] = next;
        changed = true;
      } else if(t === s){
        const bumped = Math.min(t + 1, tMax);
        if(bumped > t){
          layer[l.t] = bumped;
          changed = true;
        }
      }
    });
    if(!changed) break;
  }
  return layer;
}

function optimizeLayout(nodes, links, importance){
  const isMobile = window.matchMedia && window.matchMedia(`(max-width:${MOBILE_BREAK}px)`).matches;
  const typeLayer = { macro:0, macro2:1, sp:2, sn:2, stock:3 };
  const maxLayer = 3;
  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  const imp = importance || {};
  const layer = {};
  const inAdj = {};
  const outAdj = {};
  const linkAdj = {};

  nodes.forEach(n => {
    layer[n.id] = typeLayer[n.type] ?? 0;
    inAdj[n.id] = [];
    outAdj[n.id] = [];
    linkAdj[n.id] = [];
  });

  (links || []).forEach(l => {
    if(!nodeMap.has(l.s) || !nodeMap.has(l.t)) return;
    outAdj[l.s].push(l.t);
    inAdj[l.t].push(l.s);
    linkAdj[l.s].push(l.t);
    linkAdj[l.t].push(l.s);
  });

  const ids = nodes.map(n => n.id);
  // Ensure linked nodes are placed on the next row (no same-row edges)
  for(let iter = 0; iter < ids.length; iter++){
    let changed = false;
    (links || []).forEach(l => {
      if(!nodeMap.has(l.s) || !nodeMap.has(l.t)) return;
      const tNode = nodeMap.get(l.t);
      if(tNode && tNode.type === 'stock'){
        if(layer[l.t] !== 3){
          layer[l.t] = 3;
          changed = true;
        }
        return;
      }
      const tMax = tNode ? (typeLayer[tNode.type] ?? maxLayer) : maxLayer;
      let next = Math.min(layer[l.s] + 1, maxLayer);
      if(layer[l.s] === 2) next = Math.max(next, 3);
      if(tNode && (tNode.type === 'sp' || tNode.type === 'sn')) next = Math.max(next, 2);
      next = Math.min(next, tMax);
      if(next > layer[l.t]){
        layer[l.t] = next;
        changed = true;
      } else if(layer[l.t] === layer[l.s]){
        const bumped = Math.min(layer[l.t] + 1, tMax);
        if(bumped > layer[l.t]){
          layer[l.t] = bumped;
          changed = true;
        }
      }
    });
    if(!changed) break;
  }

  // Fixed layer overrides (if needed)
  const fixedLayer = {};
  Object.keys(fixedLayer).forEach(id => {
    if(layer[id] != null) layer[id] = fixedLayer[id];
  });

  const layers = Array.from({length: maxLayer + 1}, () => []);
  nodes.forEach(n => {
    const ly = layer[n.id] ?? 0;
    layers[Math.max(0, Math.min(maxLayer, ly))].push(n);
  });

  const orderLayer = (list, prev, next) => {
    if(list.length < 2) return;
    const getCenter = (n) => {
      const prevNeighbors = (inAdj[n.id] || []).filter(id => prev.some(p => p.id === id));
      const nextNeighbors = (outAdj[n.id] || []).filter(id => next.some(p => p.id === id));
      const ref = [];
      prevNeighbors.forEach(id => ref.push(nodeMap.get(id)?.x ?? 0));
      nextNeighbors.forEach(id => ref.push(nodeMap.get(id)?.x ?? 0));
      if(ref.length === 0) return n.x ?? 0;
      return ref.reduce((a,b) => a + b, 0) / ref.length;
    };
    list.sort((a,b) => getCenter(a) - getCenter(b));
  };

  layers.forEach((list, i) => {
    const prev = i > 0 ? layers[i-1] : [];
    const next = i < maxLayer ? layers[i+1] : [];
    orderLayer(list, prev, next);
  });

  const layoutLayers = () => {
    const baseY = 150;
    const gapY = 150;
    const nonEmpty = layers
      .map((list, i) => ({ list, i }))
      .filter(x => x.list.length > 0);
    const idxMap = new Map();
    nonEmpty.forEach((x, vi) => idxMap.set(x.i, vi));
    layers.forEach((list, i) => {
      if(list.length === 0) return;
      const vi = idxMap.get(i) ?? i;
      const totalW = list.reduce((s,n) => s + (n.w || 150), 0);
      let gap = list.length > 1 ? 16 : 0;
      const maxGap = 30;
      const minGap = 8;
      let rowW = totalW + gap * (list.length - 1);
      if(rowW > VIEW_W - 120){
        gap = Math.max(minGap, Math.min(maxGap, (VIEW_W - 120 - totalW) / Math.max(1, list.length - 1)));
        rowW = totalW + gap * (list.length - 1);
      }
      const startX = (VIEW_W - rowW) / 2;
      let x = startX;
      list.forEach(n => {
        const w = n.w || 150;
        n.x = x + w/2;
        n.y = baseY + vi * gapY;
        x += w + gap;
      });
    });
  };

  const linkCost = (id) => {
    const n = nodeMap.get(id);
    if(!n) return 0;
    let cost = 0;
    (linkAdj[id] || []).forEach(o => {
      const on = nodeMap.get(o);
      if(on) cost += Math.abs(n.x - on.x);
    });
    return cost;
  };

  const crossingsBetween = (A, B) => {
    let crossings = 0;
    for(const a of A){
      const aIdx = A.indexOf(a);
      for(const b of (outAdj[a.id] || [])){
        const bNode = nodeMap.get(b);
        if(!bNode) continue;
        const bIdx = B.indexOf(bNode);
        if(bIdx < 0) continue;
        for(const a2 of A){
          const a2Idx = A.indexOf(a2);
          if(a2Idx <= aIdx) continue;
          for(const b2 of (outAdj[a2.id] || [])){
            const b2Node = nodeMap.get(b2);
            if(!b2Node) continue;
            const b2Idx = B.indexOf(b2Node);
            if(b2Idx < 0) continue;
            if((aIdx - a2Idx) * (bIdx - b2Idx) < 0) crossings++;
          }
        }
      }
    }
    return crossings;
  };

  const optimizeByCrossings = () => {
    for(let pass = 0; pass < 4; pass++){
      for(let i = 0; i < layers.length - 1; i++){
        const A = layers[i];
        const B = layers[i+1];
        if(A.length < 2 && B.length < 2) continue;
        for(let j = 0; j < B.length - 1; j++){
          const before = crossingsBetween(A, B);
          [B[j], B[j+1]] = [B[j+1], B[j]];
          const after = crossingsBetween(A, B);
          if(after > before){
            [B[j], B[j+1]] = [B[j+1], B[j]];
          }
        }
      }
    }
  };

  if(isMobile){
    const baseY = 130;
    const layerGapY = 46;
    const rowGapY = 18;
    const colGapX = 18;
    const maxCols = 2;

    let cursorY = baseY;
    const all = [];

    layers.forEach(list => {
      if(!list.length) return;
      const rows = [];
      let row = [];
      list.forEach(n => {
        row.push(n);
        if(row.length >= maxCols){
          rows.push(row);
          row = [];
        }
      });
      if(row.length) rows.push(row);

      const rowHeights = rows.map(r => Math.max(...r.map(n => n.h || 50), 50));
      const layerHeight = rowHeights.reduce((s,h) => s + h, 0) + rowGapY * Math.max(0, rows.length - 1);

      rows.forEach((r, ri) => {
        const totalW = r.reduce((s,n) => s + (n.w || 150), 0);
        const rowW = totalW + colGapX * Math.max(0, r.length - 1);
        let x = MOBILE_CENTER_X - rowW / 2;
        r.forEach(n => {
          const w = n.w || 150;
          const h = n.h || 50;
          n.w = w; n.h = h;
          n.x = x + w/2;
          n.y = cursorY + (ri === 0 ? 0 : rowHeights.slice(0, ri).reduce((s,h)=>s+h,0) + rowGapY*ri) + h/2;
          x += w + colGapX;
          all.push(n);
        });
      });

      cursorY += layerHeight + layerGapY;
    });

    centerNodesX(all);
    clampToView(all);
    resolveOverlaps(all);
    return;
  }

  layoutLayers();
  const rowY = {};
  layers.forEach(list => list.forEach(n => { rowY[n.id] = n.y; }));
  optimizeByCrossings();
  for(let pass = 0; pass < 3; pass++){
    layers.forEach(list => {
      if(list.length < 2) return;
      for(let i = 0; i < list.length - 1; i++){
        const a = list[i];
        const b = list[i+1];
        const costBefore = linkCost(a.id) + linkCost(b.id);
        [list[i], list[i+1]] = [list[i+1], list[i]];
        layoutLayers();
        const costAfter = linkCost(a.id) + linkCost(b.id);
        if(costAfter >= costBefore){
          [list[i], list[i+1]] = [list[i+1], list[i]];
          layoutLayers();
        }
      }
    });
  }
  nodes.forEach(n => { if(rowY[n.id] != null) n.y = rowY[n.id]; });
  resolveOverlapsX(nodes, rowY);
  centerRows(nodes, rowY);
  clampToView(nodes);
}

function renderHeatLayer(period, heatEl, nodes){
  heatEl.innerHTML = '';
  const heat = period.heatMap || {};
  nodes.forEach(n => {
    const h = heat[n.id];
    if (!h || Math.abs(h) < 0.3) return;
    const isPos = h > 0;
    const intensity = Math.min(Math.abs(h) / 4, 1);
    const alpha = intensity * 0.24;
    const pad   = 7 + intensity * 12;
    const color = isPos
      ? `rgba(37,99,235,${alpha})`
      : `rgba(153,27,27,${alpha})`;
    const ell = document.createElementNS('http://www.w3.org/2000/svg','ellipse');
    ell.setAttribute('cx', n.x);
    ell.setAttribute('cy', n.y);
    ell.setAttribute('rx', n.w/2 + pad);
    ell.setAttribute('ry', n.h/2 + pad * 0.65);
    ell.setAttribute('fill', color);
    ell.setAttribute('class', intensity > 0.6 ? 'heat-glow heat-node animated' : 'heat-glow heat-node');
    ell.dataset.id = n.id;
    heatEl.appendChild(ell);
  });
}

function mk(p,cls,x,y,text){
  const t = document.createElementNS('http://www.w3.org/2000/svg','text');
  t.setAttribute('class',cls); t.setAttribute('x',x); t.setAttribute('y',y);
  t.textContent = text; p.appendChild(t); return t;
}

function stripEmoji(s){
  return (s || '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '').trim();
}

function renderGraph({
  period,
  periodKey,
  prevKey,
  elements,
  state,
  base,
  periodGraphs,
  evidenceMap,
  live,
  onTap
}){
  const { heatEl, lgEl, alEl, ngEl } = elements;

  const baseMap = {};
  base.nodes.forEach(n => { baseMap[n.id] = n; });
  const periodNodes = periodGraphs[periodKey] && periodGraphs[periodKey].nodes
    ? periodGraphs[periodKey].nodes
    : base.nodes;

  state.currentLinks = buildLinksForPeriod(periodKey, periodGraphs, base.links);

  const linkIds = new Set();
  state.currentLinks.forEach(l => { linkIds.add(l.s); linkIds.add(l.t); });
  const filterToLinks = (periodGraphs[periodKey] && periodGraphs[periodKey].filterToLinks !== false);
  let nodeList = [...periodNodes];
  if(filterToLinks){
    nodeList = nodeList.filter(n => linkIds.has(n.id));
  }
  linkIds.forEach(id => {
    if(!nodeList.find(n => n.id === id)){
      nodeList.push(baseMap[id] ? baseMap[id] : { id, label: id });
    }
  });

  const isMacro = n => n.type === 'macro' || n.type === 'macro2';
  const allMacro = base.nodes.filter(isMacro);
  const degree = {};
  state.currentLinks.forEach(l => {
    degree[l.s] = (degree[l.s] || 0) + 1;
    degree[l.t] = (degree[l.t] || 0) + 1;
  });
  const targetMacroCount = Math.min(5, allMacro.length);
  const activeSet = new Set((period.activeFlow || []).filter(id => (baseMap[id] && isMacro(baseMap[id]))));
  let macroRank = allMacro
    .map((n, idx) => ({ n, idx, active: activeSet.has(n.id) }))
    .sort((a,b) => (a.active === b.active ? (((degree[b.n.id] || 0) - (degree[a.n.id] || 0)) || (a.idx - b.idx)) : (a.active ? -1 : 1)))
    .slice(0, targetMacroCount)
    .map(x => x.n);
  // If activeFlow has less than 5 macros, fill by degree
  if(macroRank.length < targetMacroCount){
    const picked = new Set(macroRank.map(n => n.id));
    allMacro.forEach(n => {
      if(macroRank.length >= targetMacroCount) return;
      if(picked.has(n.id)) return;
      macroRank.push(n);
    });
  }
  const macroKeep = new Set(macroRank.map(n => n.id));
  nodeList = nodeList.filter(n => !isMacro(n) || macroKeep.has(n.id));
  macroRank.forEach(n => {
    if(!nodeList.find(x => x.id === n.id)) nodeList.push(n);
  });
  const nodeSet = new Set(nodeList.map(n => n.id));
  state.currentLinks = state.currentLinks.filter(l => nodeSet.has(l.s) && nodeSet.has(l.t));

  const connected = new Set();
  state.currentLinks.forEach(l => { connected.add(l.s); connected.add(l.t); });
  nodeList = nodeList.filter(n => connected.has(n.id) || macroKeep.has(n.id));

  // If both nodes exist and a base relation exists, ensure a visible link
  const currentKeySet = new Set(state.currentLinks.map(l => linkKey(l)));
  base.links.forEach(l => {
    if(nodeSet.has(l.s) && nodeSet.has(l.t)){
      const k = linkKey(l);
      if(!currentKeySet.has(k)){
        state.currentLinks.push(l);
        currentKeySet.add(k);
      }
    }
  });

  const baseForPeriod = {
    nodes: nodeList,
    arrowLabels: base.arrowLabels,
    stories: base.stories
  };
  const stateData = buildPeriodState(period, baseForPeriod);

  state.currentNodes = normalizeNodes(stateData.nodes, baseMap);
  state.currentNodes.forEach(n => applySharedStyle(n));
  state.currentArrowLabels = stateData.arrowLabels;
  state.currentStories = stateData.stories;

  state.nm = {};
  state.currentNodes.forEach(n => state.nm[n.id] = n);

  sizeNodesToText(state.currentNodes);

  // Enforce adjacent-row links only (1->2->3)
  const rawLinks = state.currentLinks.slice();
  const layerMap = computeLayerMap(state.currentNodes, rawLinks, 3);
  let filteredLinks = filterAdjacentLinks(rawLinks, layerMap);

  // Ensure each macro has at least one sector link (sp/sn)
  const isSector = (n) => n && (n.type === 'sp' || n.type === 'sn');
  const nodeMap = {};
  state.currentNodes.forEach(n => { nodeMap[n.id] = n; });
  macroRank.forEach(m => {
    const hasSector = filteredLinks.some(l => l.s === m.id && isSector(nodeMap[l.t] || baseMap[l.t]));
    if(hasSector) return;
    const cand = base.links.find(l => l.s === m.id && isSector(baseMap[l.t]));
    if(!cand) return;
    filteredLinks.push(cand);
    if(!nodeMap[cand.t]){
      const bn = baseMap[cand.t] ? { ...baseMap[cand.t] } : { id: cand.t, label: cand.t, type:'sp' };
      applySharedStyle(bn);
      state.currentNodes.push(bn);
      nodeMap[cand.t] = bn;
    }
  });
  sizeNodesToText(state.currentNodes);

  const deg = {};
  filteredLinks.forEach(l => {
    deg[l.s] = (deg[l.s] || 0) + 1;
    deg[l.t] = (deg[l.t] || 0) + 1;
  });
  // If a node has no visible links, restore its original links (but only adjacent-row)
  const linkSet = new Set(filteredLinks.map(l => linkKey(l)));
  rawLinks.forEach(l => {
    if((deg[l.s] || 0) === 0 || (deg[l.t] || 0) === 0){
      const la = layerMap[l.s];
      const lb = layerMap[l.t];
      if(la == null || lb == null) return;
      if(!(Math.abs(la - lb) === 1 || (la === 0 && lb === 2))) return;
      const k = linkKey(l);
      if(!linkSet.has(k)){
        filteredLinks.push(l);
        linkSet.add(k);
      }
    }
  });
  state.currentLinks = filteredLinks;

  // Drop nodes with no visible links
  const connected2 = new Set();
  state.currentLinks.forEach(l => { connected2.add(l.s); connected2.add(l.t); });
  state.currentNodes = state.currentNodes.filter(n => connected2.has(n.id) || macroKeep.has(n.id));
  state.currentLinks = state.currentLinks.filter(l => connected2.has(l.s) && connected2.has(l.t));

  state.nm = {};
  state.currentNodes.forEach(n => state.nm[n.id] = n);

  const importance = {};
  state.currentNodes.forEach(n => { importance[n.id] = 0; });
  state.currentLinks.forEach(l => {
    importance[l.s] = (importance[l.s] || 0) + 2;
    importance[l.t] = (importance[l.t] || 0) + 1;
  });
  state.currentNodes.forEach(n => {
    if(n.type === 'macro') importance[n.id] += 3;
    else if(n.type === 'macro2') importance[n.id] += 2;
    else if(n.type === 'sp' || n.type === 'sn') importance[n.id] += 1;
  });
  if(period.activeFlow){
    period.activeFlow.forEach((id, idx) => {
      importance[id] = (importance[id] || 0) + Math.max(1, 5 - idx);
    });
  }

  const prevLinksRaw = prevKey ? buildLinksForPeriod(prevKey, periodGraphs, base.links) : [];
  const prevLinks = filterAdjacentLinks(prevLinksRaw, layerMap);
  const diff = diffLinks(prevLinks, state.currentLinks);
  const changedNodes = new Set();
  diff.added.forEach(k => { const l = diff.nextMap[k]; if(l){ changedNodes.add(l.s); changedNodes.add(l.t); } });
  diff.removed.forEach(k => { const l = diff.prevMap[k]; if(l){ changedNodes.add(l.s); changedNodes.add(l.t); } });
  diff.changed.forEach(k => { const l = diff.nextMap[k]; if(l){ changedNodes.add(l.s); changedNodes.add(l.t); } });
  optimizeLayout(state.currentNodes, state.currentLinks, importance);
  state.changedNodes = changedNodes;

  heatEl.innerHTML = '';
  lgEl.innerHTML = '';
  alEl.innerHTML = '';
  ngEl.innerHTML = '';

  renderHeatLayer(period, heatEl, state.currentNodes);

  const isMobile = window.matchMedia && window.matchMedia(`(max-width:${MOBILE_BREAK}px)`).matches;
  const heatMap = period && period.heatMap ? period.heatMap : {};
  const nodeTone = id => {
    const n = baseMap[id] || {};
    if (n.tone) return n.tone;
    const badge = n.badge || '';
    if (badge.includes('리스크')) return 'neg';
    if (badge.includes('기회')) return 'pos';
    return '';
  };
  const isNegSource = id => {
    const hv = heatMap[id];
    if (typeof hv === 'number' && hv < 0) return true;
    return nodeTone(id) === 'neg';
  };

  state.currentLinks.forEach(l => {
    const s = state.nm[l.s], t = state.nm[l.t]; if(!s || !t) return;
    const renderTp = isNegSource(l.s) ? 'negative' : l.tp;
    const sw   = W2SW[l.w||3], tier = wToTier(l.w||3);
    const pfx  = renderTp==='positive'?'ap':renderTp==='negative'?'an':'au';
    const sx=s.x, sy=s.y+s.h/2, ex=t.x, ey=t.y-t.h/2, cy=(sy+ey)/2;
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    if(isMobile){
      path.setAttribute('d',`M ${sx} ${sy} L ${ex} ${ey}`);
    } else {
      path.setAttribute('d',`M ${sx} ${sy} C ${sx} ${cy+20},${ex} ${cy-20},${ex} ${ey}`);
    }
    const k = linkKey(l);
    const chg = diff.added.has(k) ? 'chg-added' : diff.changed.has(k) ? 'chg-changed' : '';
    path.setAttribute('class',`link ${renderTp} ${chg}`);
    if(evidenceMap[k]) path.dataset.ev = evidenceMap[k].join(',');
    path.setAttribute('stroke-width', sw);
    path.dataset.s = l.s; path.dataset.t = l.t; path.dataset.sw = sw;
    path.setAttribute('marker-end',`url(#${pfx}-${tier})`);
    lgEl.appendChild(path);
  });

  if(diff.removed.size > 0){
    diff.removed.forEach(k => {
      const l = diff.prevMap[k]; if(!l) return;
      const s = state.nm[l.s], t = state.nm[l.t]; if(!s || !t) return;
      const sw   = W2SW[l.w||3], tier = wToTier(l.w||3);
      const pfx  = l.tp==='positive'?'ap':l.tp==='negative'?'an':'au';
      const sx=s.x, sy=s.y+s.h/2, ex=t.x, ey=t.y-t.h/2, cy=(sy+ey)/2;
      const path = document.createElementNS('http://www.w3.org/2000/svg','path');
      if(isMobile){
        path.setAttribute('d',`M ${sx} ${sy} L ${ex} ${ey}`);
      } else {
        path.setAttribute('d',`M ${sx} ${sy} C ${sx} ${cy+20},${ex} ${cy-20},${ex} ${ey}`);
      }
      path.setAttribute('class',`link ${l.tp} chg-removed`);
      path.setAttribute('stroke-width', sw);
      path.setAttribute('marker-end',`url(#${pfx}-${tier})`);
      lgEl.appendChild(path);
    });
  }

  state.currentArrowLabels.forEach(al => {
    const s = state.nm[al.s], t = state.nm[al.t]; if(!s || !t) return;
    const sx=s.x, sy=s.y+s.h/2, ex=t.x, ey=t.y-t.h/2;
    const mx=(sx+ex)/2, my=(sy+ey)/2 - 4;
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('class','arrow-label'); g.dataset.s=al.s; g.dataset.t=al.t;
    const text = (al.text || '').trim();
    const w = Math.max(60, 22 + text.length * 6.8);
    const h = 18;
    const bg = document.createElementNS('http://www.w3.org/2000/svg','rect');
    bg.setAttribute('x',mx - w/2); bg.setAttribute('y',my - h/2);
    bg.setAttribute('width',w); bg.setAttribute('height',h);
    bg.setAttribute('rx',6); bg.setAttribute('fill','rgba(255,255,255,.98)');
    bg.setAttribute('stroke','#94a3b8'); bg.setAttribute('stroke-width','1');
    const txt = document.createElementNS('http://www.w3.org/2000/svg','text');
    txt.setAttribute('x',mx); txt.setAttribute('y',my+1);
    txt.setAttribute('font-size','10.2'); txt.setAttribute('fill','#0f172a');
    txt.setAttribute('text-anchor','middle'); txt.setAttribute('dominant-baseline','middle');
    txt.textContent = text;
    g.appendChild(bg); g.appendChild(txt); alEl.appendChild(g);
  });

  const negSources = new Set();
  const negDownstream = new Set();
  state.currentLinks.forEach(l => {
    if(isNegSource(l.s)) negSources.add(l.s);
  });
  state.currentLinks.forEach(l => {
    if(negSources.has(l.s) || l.tp === 'negative') negDownstream.add(l.t);
  });
  // Apply negative fill for downstream risk nodes (stocks/sectors)
  state.currentNodes.forEach(n => {
    if(negDownstream.has(n.id)){
      n.fill = '#dc2626';
    }
  });

  state.currentNodes.forEach(n => {
    const ls = n.live ? liveTag(live, n.live) : '';
    const lc = n.live
      ? (live[n.live]?.pct != null ? (live[n.live].pct >= 0 ? '#2563eb' : '#991b1b') : '#78716c')
      : '';
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');
    const typeCls = n.type ? ` type-${n.type}` : '';
    const hv = heatMap[n.id];
    const fromNeg = negDownstream.has(n.id);
    const macroTone = (n.type === 'macro' || n.type === 'macro2') ? nodeTone(n.id) : '';
    const toneCls = fromNeg
      ? ' tone-neg'
      : (typeof hv === 'number')
        ? (hv < 0 ? ' tone-neg' : hv > 0 ? ' tone-pos' : '')
        : (macroTone === 'neg' ? ' tone-neg' : macroTone === 'pos' ? ' tone-pos' : '');
    g.setAttribute('class','node-group' + typeCls + toneCls + (changedNodes.has(n.id) ? ' changed' : ''));
    g.dataset.id   = n.id;
    g.dataset.type = n.type;
    g.setAttribute('transform',`translate(${n.x-n.w/2},${n.y-n.h/2})`);

    const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
    rect.setAttribute('class','node-rect');
    rect.setAttribute('width',n.w); rect.setAttribute('height',n.h);
    const r = Math.max(8, Math.ceil((n.h || 50) / 2));
    rect.setAttribute('rx',r); rect.setAttribute('ry',r);
    rect.setAttribute('fill',n.fill || W);
    g.appendChild(rect);

    // Minimal: no accent bar

    const tgN = document.createElementNS('http://www.w3.org/2000/svg','g');
    tgN.setAttribute('class','txt-normal');
    const tgB = document.createElementNS('http://www.w3.org/2000/svg','g');
    tgB.setAttribute('class','txt-beginner'); tgB.setAttribute('display','none');

    const cx = n.w/2;
    mk(tgN,'node-title',cx,n.h/2, n.label);
    const bl = stripEmoji(n.labelB || n.label);
    mk(tgB,'node-title',cx,n.h/2, bl);

    g.appendChild(tgN); g.appendChild(tgB);
    g.addEventListener('click', e => { e.stopPropagation(); onTap(n); });
    ngEl.appendChild(g);
  });
}

function normalizeNodes(nodes, baseMap){
  const withDefaults = nodes.map(n => {
    const base = baseMap[n.id] || {};
    const merged = { ...DEFAULT_NODE, ...base, ...n };
    if(!merged.d){
      merged.d = {
        b: { emoji:'📌', title: merged.label || '새 노드', body:'설명이 준비 중입니다.', cards:[] },
        m: { badge: merged.badge || '정보', body:'설명이 준비 중입니다.', impact:'' },
        e: { badge: merged.badge || '정보', metrics:[], body:'설명이 준비 중입니다.', impact:'' }
      };
    }
    return merged;
  });

  const fixed = withDefaults.filter(n => n.x != null && n.y != null);
  const floating = withDefaults.filter(n => n.x == null || n.y == null);
  if(floating.length === 0) return withDefaults;

  const maxY = fixed.length ? Math.max(...fixed.map(n => n.y)) : 705;
  const startX = 130;
  const startY = Math.min(maxY + 80, 860);
  const gapX = 180;
  const gapY = 90;
  const cols = 4;

  floating.forEach((n, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    n.x = startX + col * gapX;
    n.y = startY + row * gapY;
  });

  return withDefaults;
}

function renderStoryBar({
  period,
  storyRow,
  currentStories,
  currentNodeIds,
  changedNodes,
  highlightNodes,
  showBeginnerSheet
}){
  storyRow.innerHTML = '';
  const nodeSet = new Set(currentNodeIds || []);
  const card = document.createElement('div');
  const moodCls = period.mood==='bullish'?'pos-card':period.mood==='bearish'?'neg-card':'neu-card';
  const moodTag = period.mood==='bullish'?'pos':period.mood==='bearish'?'neg':'neu';
  const moodTxt = period.mood==='bullish'?'▲ 강세':period.mood==='bearish'?'▼ 약세':'↔ 혼조';
  const label = period.dateLabel || '기간';
  card.className = `story-card today-card ${moodCls}`;
  const headline = period.headline || '데이터 업데이트 필요';
  const prefix = period.relHeadline || '';
  const datedHeadline = period.dateLabel && !headline.includes(period.dateLabel)
    ? `${prefix}${headline} (${period.dateLabel})`
    : `${prefix}${headline}`;
  card.innerHTML = `
    <div class="sc-tag ${moodTag}">📅 ${label} · ${moodTxt}</div>
    <div class="sc-headline">${datedHeadline}</div>
    ${period.topStory ? `<div class="sc-flow-row">
      <span class="sc-cause">${period.topStory.cause}</span>
      <span class="sc-arrow">→</span>
      <span class="sc-effect ${period.topStory.type}">${period.topStory.effect}</span>
    </div>` : ''}`;
  if(period.activeFlow && period.activeFlow.length > 0) {
    card.addEventListener('click', () => {
      highlightNodes(period.activeFlow);
      const ts = period.topStory;
      if(ts) {
        showBeginnerSheet({
          emoji: ts.icon || '📊',
          title: ts.cause + ' → ' + ts.effect,
          body:  ts.detail || period.headline,
          cards: ts.cards || [],
          nodes: period.activeFlow,
          autoTitle: true
        });
      }
    });
  }
  storyRow.appendChild(card);

  let stories = currentStories || [];
  if(nodeSet.size){
    stories = stories
      .map(s => ({...s, nodes: (s.nodes || []).filter(id => nodeSet.has(id))}))
      .filter(s => s.nodes.length > 0);
  }
  if(changedNodes && changedNodes.size){
    const scored = stories.map((s, i) => {
      const nodes = s.nodes || [];
      let score = 0;
      nodes.forEach(n => { if(changedNodes.has(n)) score++; });
      return { s, i, score };
    });
    scored.sort((a,b) => (b.score - a.score) || (a.i - b.i));
    stories = scored.map(x => x.s);
  }
  stories.forEach(s => {
    const sc = document.createElement('div');
    const scCls = s.type==='pos' ? 'pos-card' : s.type==='neg' ? 'neg-card' : 'neu-card';
    const scTag = s.type==='pos' ? '▲ 수혜' : s.type==='neg' ? '▼ 리스크' : '↔ 중립';
    sc.className = `story-card ${scCls}`;
    sc.innerHTML = `
      <div class="sc-tag ${s.type}">${scTag}</div>
      <div class="sc-headline">${s.icon} ${s.cause}</div>
      <div class="sc-flow-row">
        <span class="sc-effect ${s.type}">${s.type==='pos'?'▲':s.type==='neg'?'▼':'↔'} ${s.effect}</span>
        <span class="sc-arrow">›</span>
      </div>`;
    sc.addEventListener('click', () => { highlightNodes(s.nodes); showBeginnerSheet({ ...s.detail, nodes: s.nodes, autoTitle: true }); });
    storyRow.appendChild(sc);
  });
  const bar = storyRow.closest('#story-bar');
  if(bar) bar.scrollLeft = 0;
}

function initSheet({ sheet, shBg, shContent }, getLevel, getSummary, getContextLine, getBeginnerTitle){
  const emptyHtml = `<div class="sh-empty">원인을 선택하면 이 영역에 설명이 표시됩니다.</div>`;

  function renderBeginnerSheet(d, badge, bC, bB, nodeId){
    const s = getSummary ? getSummary() : null;
    const sum = s && s.length ? `전주 대비 ${s.join(' · ')}.` : '';
    const ctx = getContextLine ? getContextLine() : null;
    const ctxLine = ctx ? `<span class="sh-context">${ctx}</span> ` : '';
    const body = sum ? `${sum} ${ctxLine}${d.body}` : `${ctxLine}${d.body}`;
    const autoTitle = getBeginnerTitle ? getBeginnerTitle(d, nodeId) : null;
    const title = autoTitle || d.title || '';
    shContent.innerHTML = `<div class="sh-b-wrap">
      <div class="sh-b-hero">
        <div>
          <div class="sh-b-tag">쉽게 알아보기</div>
          <div class="sh-b-hed">${title}</div>
        </div>
      </div>
      <div class="sh-b-body">${body}</div>
      <div class="sh-b-section-label">어떤 영향이 있나요?</div>
      <div class="impact-cards">
        ${(d.cards||[]).map(c=>`
        <div class="impact-card ${c.pos?'pos':'neg'}">
          <div class="ic-body">
            <div class="ic-title ${c.pos?'pos':'neg'}">${c.title}</div>
            <div class="ic-desc">${c.desc}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>`;
  }

  function renderMidSheet(d, label, bC, bB){
    shContent.innerHTML = `<div class="sh-m-wrap">
      <div class="sh-m-tag" style="color:${bC};background:${bB};border-color:${bC}55">
        ${d.badge}
      </div>
      <div class="sh-m-title">${label}</div>
      <div class="sh-m-body">${d.body}</div>
      <div class="sh-m-impact">${d.impact}</div>
    </div>`;
  }

  function renderExpertSheet(d, bC, bB, label){
    const metrics = (d.metrics||[]).map(([k,v]) =>
      `<div class="metric-pill"><div class="mp-label">${k}</div><div class="mp-val">${v}</div></div>`
    ).join('');
    shContent.innerHTML = `<div class="sh-e-wrap">
      <div class="sh-e-tag" style="color:${bC};background:${bB};border-color:${bC}55">
        ${d.badge}
      </div>
      <div class="sh-e-title">${label}</div>
      ${metrics ? `<div class="sh-e-metrics">${metrics}</div>` : ''}
      <div class="sh-e-body">${d.body}</div>
      <div class="sh-e-impact">${d.impact}</div>
    </div>`;
  }

  function showSheet(n){
    const lv = getLevel();
    if(lv===0)      renderBeginnerSheet(n.d.b, n.badge, n.bC, n.bB, n.id);
    else if(lv===1) renderMidSheet(n.d.m, n.label, n.bC, n.bB);
    else            renderExpertSheet(n.d.e, n.bC, n.bB, n.label);
    if(sheet) sheet.classList.add('open');
    if(shBg) shBg.classList.add('open');
  }

  function showBeginnerSheet(d){
    const nodeId = d && (d.nodeId || (Array.isArray(d.nodes) ? d.nodes[0] : null));
    renderBeginnerSheet(d,'','#1e40af','rgba(30,64,175,.08)', nodeId);
    if(sheet) sheet.classList.add('open');
    if(shBg) shBg.classList.add('open');
  }

  function closeSheet(){
    if(shContent) shContent.innerHTML = emptyHtml;
    if(sheet) sheet.classList.remove('open');
    if(shBg) shBg.classList.remove('open');
  }

  if(shContent) shContent.innerHTML = emptyHtml;
  return { showSheet, showBeginnerSheet, closeSheet };
}


const MARKET = {
  jp: {
    base: { nodes: BASE_NODES, links: BASE_LINKS, stories: BASE_STORIES, arrowLabels: BASE_ARROW_LABELS },
    periods: PERIODS,
    graphs: PERIOD_GRAPHS,
    evidence: EVIDENCE_MAP,
    daily: JP_DAILY,
    live: JP_LIVE
  },
  us: {
    base: { nodes: US_BASE_NODES, links: US_BASE_LINKS, stories: US_BASE_STORIES, arrowLabels: US_BASE_ARROW_LABELS },
    periods: US_PERIODS,
    graphs: US_PERIOD_GRAPHS,
    evidence: US_EVIDENCE_MAP,
    daily: US_DAILY,
    live: US_LIVE
  }
};

const getMarket = () => MARKET[state.currentMarket] || MARKET.jp;

const USER_KEY = 'us_watchlist';
let userStocks = [];

function loadUserStocks(){
  try{
    const raw = localStorage.getItem(USER_KEY);
    userStocks = raw ? JSON.parse(raw) : [];
  }catch(e){ userStocks = []; }
}
function saveUserStocks(){
  localStorage.setItem(USER_KEY, JSON.stringify(userStocks));
}
function normalizeTicker(t){
  return (t || '').trim().toUpperCase();
}
function classifyTicker(sym){
  const s = normalizeTicker(sym);
  for(const [sector, list] of Object.entries(US_USER_SECTOR_MAP || {})){
    if(list.includes(s)) return sector;
  }
  return 'growth';
}
function buildUserNode(sym){
  const label = sym;
  return {
    id: `u_${sym}`,
    label: sym,
    labelB: sym,
    sub: sym,
    fill:'#ffffff',
    bC:'#2563eb',
    type:'stock',
    badge:'관심',
    bB:'rgba(37,99,235,.08)',
    d:{
      b:{ emoji:'', title:`${sym} 관심종목`, body:'사용자가 추가한 관심종목입니다.', cards:[]},
      m:{ badge:'관심', body:'사용자 관심종목.', impact:''},
      e:{ badge:'관심', metrics:[], body:'사용자 관심종목.', impact:''}
    }
  };
}
function buildUserLink(sym, sector){
  const target = sector === 'financials' ? 'financials'
    : sector === 'energy' ? 'energy'
    : sector === 'consumer' ? 'growth'
    : sector === 'healthcare' ? 'growth'
    : sector === 'industrials' ? 'growth'
    : sector === 'utilities' ? 'growth'
    : sector === 'materials' ? 'growth'
    : sector === 'comms' ? 'tech'
    : sector === 'realestate' ? 'growth'
    : sector === 'tech' ? 'tech'
    : 'growth';
  return { s: target, t: `u_${sym}`, tp:'positive', w:3 };
}

const svgEl  = document.getElementById('main-svg');
const defs   = document.getElementById('svgdefs');
const heatEl = document.getElementById('heat-layer');
const lgEl   = document.getElementById('lg');
const alEl   = document.getElementById('arrow-labels');
const ngEl   = document.getElementById('ng');
const storyRow = document.getElementById('story-row');

const sheet    = document.getElementById('bsheet');
const shBg     = document.getElementById('sheet-bg');
const shContent= document.getElementById('sh-content');
const { showSheet, showBeginnerSheet, closeSheet } = initSheet(
  { sheet, shBg, shContent },
  () => state.currentLevel,
  () => state.changeSummary,
  () => state.contextLine,
  (d, nodeId) => buildBeginnerTitle(d, nodeId)
);

initSvgMarkers(defs);

document.getElementById('hdate').textContent = getMarket().live._updated || '데이터 업데이트 필요';

const moodEl = document.getElementById('mood-badge');
const moodCfg = {
  bullish:{ txt:'▲ 강세장', cls:'up'  },
  bearish:{ txt:'▼ 약세장', cls:'dn'  },
  mixed:  { txt:'↔ 혼조세', cls:'na'  },
  neutral:{ txt:'— 중립',   cls:'na'  }
};
function applyMood(period){
  const mc = moodCfg[period.mood] || moodCfg.neutral;
  const dateText = period.dateLabel || LIVE._updated || '—';
  moodEl.innerHTML = `
    <div class="mood-val ${mc.cls}">${mc.txt}</div>
    <div class="mood-date">${dateText}</div>`;
}

function adjustCanvas(){
  const hH  = document.getElementById('header').offsetHeight;
  const sb   = document.getElementById('story-bar');
  const sbH  = sb.style.display === 'none' ? 0 : sb.offsetHeight;
  const pbH  = 0;
  const wrap = document.getElementById('canvas-wrap');
  sb.style.top = hH + 'px';
  const gap = 6;
  wrap.style.paddingTop    = (hH + sbH + pbH - gap) + 'px';
  wrap.style.paddingBottom = '0px';
}

function updateLevel(lv){
  state.currentLevel = lv;
  const sb = document.getElementById('story-bar');
  sb.style.display = 'none';
  if(lv === 0){
    document.querySelectorAll('.txt-normal').forEach(el => el.setAttribute('display','none'));
    document.querySelectorAll('.txt-beginner').forEach(el => el.removeAttribute('display'));
    document.querySelectorAll('.arrow-label').forEach(el => el.style.display = 'block');
  } else {
    document.querySelectorAll('.txt-normal').forEach(el => el.removeAttribute('display'));
    document.querySelectorAll('.txt-beginner').forEach(el => el.setAttribute('display','none'));
    document.querySelectorAll('.arrow-label').forEach(el => el.style.display = 'none');
  }
  adjustCanvas();
  if(state.activeNode) showSheet(state.activeNode);
}

function highlight(id){
  const outAdj = {};
  const inAdj = {};
  state.currentLinks.forEach(l => {
    if(!outAdj[l.s]) outAdj[l.s] = [];
    if(!inAdj[l.t]) inAdj[l.t] = [];
    outAdj[l.s].push(l.t);
    inAdj[l.t].push(l.s);
  });
  const conn = new Set([id]);
  const q = [id];
  while(q.length){
    const cur = q.shift();
    (outAdj[cur] || []).forEach(nxt => {
      if(!conn.has(nxt)){
        conn.add(nxt);
        q.push(nxt);
      }
    });
  }
  // If no 1차 원인이 보이면, 상위 원인을 자동 보정해서 포함
  const hasMacro = Array.from(conn).some(nid => state.nm[nid]?.type === 'macro');
  if(!hasMacro){
    const upQ = [id];
    const upVisited = new Set([id]);
    while(upQ.length){
      const cur = upQ.shift();
      (inAdj[cur] || []).forEach(prev => {
        if(upVisited.has(prev)) return;
        upVisited.add(prev);
        conn.add(prev);
        const t = state.nm[prev]?.type;
        if(t !== 'macro'){
          upQ.push(prev);
        }
      });
    }
  }
  const idsToShow = new Set(conn);
  document.querySelectorAll('.node-group').forEach(g => {
    const t = g.dataset.type;
    const id = g.dataset.id;
    const keep = (t === 'macro' || t === 'macro2');
    g.classList.toggle('dimmed', !idsToShow.has(id) && !keep);
  });
  document.querySelectorAll('.link').forEach(p => {
    const onPath = conn.has(p.dataset.s) && conn.has(p.dataset.t);
    p.classList.toggle('hl',onPath); p.classList.toggle('dim',!onPath);
    const base = parseFloat(p.dataset.sw||1.8);
    p.setAttribute('stroke-width', onPath ? base*1.4 : base);
  });
  document.querySelectorAll('.arrow-label').forEach(el => {
    const on = conn.has(el.dataset.s) && conn.has(el.dataset.t);
    el.classList.toggle('dimmed', !on);
  });
  document.querySelectorAll('.heat-node').forEach(el => {
    el.classList.toggle('dimmed', !conn.has(el.dataset.id));
  });
}

function highlightNodes(ids){
  const set = new Set(ids);
  const outAdj = {};
  state.currentLinks.forEach(l => {
    if(!outAdj[l.s]) outAdj[l.s] = [];
    outAdj[l.s].push(l.t);
  });
  const conn = new Set(set);
  const q = Array.from(set);
  while(q.length){
    const cur = q.shift();
    (outAdj[cur] || []).forEach(nxt => {
      if(conn.has(nxt)) return;
      conn.add(nxt);
      q.push(nxt);
    });
  }
  document.querySelectorAll('.node-group').forEach(g => {
    const t = g.dataset.type;
    const id = g.dataset.id;
    const keep = (t === 'macro' || t === 'macro2');
    g.classList.toggle('dimmed', !conn.has(id) && !keep);
  });
  document.querySelectorAll('.link').forEach(p => {
    const on = conn.has(p.dataset.s) && conn.has(p.dataset.t);
    p.classList.toggle('hl',on); p.classList.toggle('dim',!on);
    const base = parseFloat(p.dataset.sw||1.8);
    p.setAttribute('stroke-width', on ? base*1.4 : base);
  });
}

function resetHL(){
  state.activeNode = null;
  document.querySelectorAll('.node-group').forEach(g => g.classList.remove('dimmed'));
  document.querySelectorAll('.link').forEach(p => {
    p.classList.remove('hl','dim');
    p.setAttribute('stroke-width', parseFloat(p.dataset.sw||1.8));
  });
  document.querySelectorAll('.arrow-label').forEach(el => el.classList.remove('dimmed'));
  document.querySelectorAll('.heat-node').forEach(el => el.classList.remove('dimmed'));
  closeSheet();
}

let rollTimer = null;
let rollStartTimer = null;
function stopAutoRoll(){
  if(rollTimer){
    clearInterval(rollTimer);
    rollTimer = null;
  }
  if(rollStartTimer){
    clearTimeout(rollStartTimer);
    rollStartTimer = null;
  }
}

function startAutoRoll(){
  stopAutoRoll();
  const causes = state.currentNodes
    .filter(n => n.type === 'macro')
    .sort((a,b) => (a.x ?? 0) - (b.x ?? 0));
  if(causes.length === 0) return;
  let idx = 0;
  const pick = () => {
    const n = causes[idx % causes.length];
    idx++;
    if(!n) return;
    state.activeNode = n;
    highlight(n.id);
    showSheet(n);
  };
  rollStartTimer = setTimeout(() => {
    pick();
    rollTimer = setInterval(pick, 3900);
  }, 3000);
}

function onTap(n){
  stopAutoRoll();
  state.contextLine = buildContextLine(n.id);
  state.activeNode = n;
  highlight(n.id);
  showSheet(n);
}

function buildContextLine(rootId){
  const outAdj = {};
  state.currentLinks.forEach(l => {
    if(!outAdj[l.s]) outAdj[l.s] = [];
    outAdj[l.s].push(l.t);
  });
  const visited = new Set([rootId]);
  const q = [rootId];
  const ordered = [];
  while(q.length){
    const cur = q.shift();
    (outAdj[cur] || []).forEach(nxt => {
      if(visited.has(nxt)) return;
      visited.add(nxt);
      ordered.push(nxt);
      q.push(nxt);
    });
  }
  if(ordered.length === 0) return null;
  const labels = ordered
    .map(id => state.nm[id]?.label)
    .filter(Boolean)
    .slice(0, 5);
  if(labels.length === 0) return null;
  return `이 원인은 ${labels.join(' → ')}로 이어져요.`;
}

function buildWoWSummary(thisPeriod, lastPeriod){
  if(!thisPeriod || !lastPeriod) return null;
  const a = thisPeriod.heatMap || {};
  const b = lastPeriod.heatMap || {};
  const keys = (state.currentMarket === 'us') ? [
    {id:'geo', label:'지정학'},
    {id:'fed', label:'연준'},
    {id:'inflation', label:'물가'},
    {id:'growth', label:'경기'},
    {id:'earnings', label:'실적'},
    {id:'tech', label:'기술주'},
    {id:'financials', label:'금융'},
    {id:'energy', label:'에너지'}
  ] : [
    {id:'yen', label:'엔화'},
    {id:'banking', label:'은행주'},
    {id:'ai_boom', label:'AI 테마'},
    {id:'semicon', label:'반도체'},
    {id:'auto', label:'자동차'},
    {id:'trading_co', label:'상사'}
  ];
  const rows = keys
    .filter(k => typeof a[k.id] === 'number' && typeof b[k.id] === 'number')
    .map(k => {
      const cur = a[k.id];
      const prev = b[k.id];
      const d = cur - prev;
      return { ...k, cur, prev, d };
    })
    .sort((x,y) => Math.abs(y.d) - Math.abs(x.d))
    .slice(0, 4);
  if(rows.length === 0) return null;
  const dirWord = (d) => {
    const ad = Math.abs(d);
    if(ad < 0.3) return '비슷한 흐름이에요';
    if(ad < 1.2) return d > 0 ? '완만하게 강해졌어요' : '완만하게 약해졌어요';
    return d > 0 ? '확연히 강해졌어요' : '확연히 약해졌어요';
  };
  return rows.map(r => {
    if(state.currentMarket !== 'us' && r.id === 'yen'){
      if(Math.abs(r.d) < 0.3) return '엔화 흐름은 전주와 비슷해요';
      return r.d > 0
        ? '엔화 약세가 전주보다 더 강해졌어요'
        : '엔화는 전주보다 강세 쪽으로 움직였어요';
    }
    return `${r.label}는 전주보다 ${dirWord(r.d)}`;
  });
}

function stripEmojiLocal(s){
  return (s || '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '').trim();
}

function trendWord(cur, prev, periodKey){
  if(periodKey === 'next'){
    if(cur == null) return '변동성이 이어질 가능성이 있어요';
    return cur > 0 ? '강세가 이어질 가능성이 있어요'
      : cur < 0 ? '약세가 이어질 가능성이 있어요'
      : '혼조가 이어질 가능성이 있어요';
  }
  if(periodKey === 'last'){
    if(cur == null) return '흐름을 이어갔어요';
    return cur > 0 ? '강세 흐름을 이어갔어요'
      : cur < 0 ? '주춤했어요'
      : '비슷한 흐름이었어요';
  }
  if(cur == null) return '흐름을 이어가고 있어요';
  if(prev == null) return cur > 0 ? '강세 흐름이에요' : cur < 0 ? '주춤했어요' : '혼조 흐름이에요';
  const d = cur - prev;
  if(Math.abs(d) < 0.3) return '비슷한 흐름이에요';
  return d > 0 ? '강세가 이어지고 있어요' : '주춤하고 있어요';
}

function buildBeginnerTitle(d, nodeId){
  const mk = getMarket();
  const periodKey = state.currentPeriodKey || 'this';
  const label = periodKey === 'last' ? '지난주' : periodKey === 'this' ? '이번주' : '다음주 예상';
  let id = nodeId;
  if(!id && d && Array.isArray(d.nodes)){
    const macroId = d.nodes.find(x => {
      const n = state.nm[x] || mk.base.nodes.find(n => n.id === x);
      return n && (n.type === 'macro' || n.type === 'macro2');
    });
    id = macroId || d.nodes[0];
  }
  if(!id){
    return d && d.title ? d.title : `${label} 흐름`;
  }
  const cur = (state.currentPeriod && state.currentPeriod.heatMap) ? state.currentPeriod.heatMap[id] : null;
  const prev = (state.lastPeriodRef && state.lastPeriodRef.heatMap) ? state.lastPeriodRef.heatMap[id] : null;
  const n = state.nm[id] || mk.base.nodes.find(n => n.id === id);
  const baseTitle = d && d.title ? d.title : '';
  const hasTime = baseTitle.includes('지난주') || baseTitle.includes('이번주') || baseTitle.includes('다음주');
  if(hasTime && !d?.autoTitle) return baseTitle;
  const nodeLabel = stripEmojiLocal((n && (n.labelB || n.label)) || id);
  return `${label} ${nodeLabel} ${trendWord(cur, prev, periodKey)}`;
}

function buildPeriodForKey(periodKey, dateKey){
  const mk = getMarket();
  const basePeriod = mk.periods[periodKey] || mk.periods.this;
  const weekly = computeWeeklyPeriods(mk.daily);
  const weeklyPatch = weekly && weekly[periodKey] ? weekly[periodKey] : null;
  let daily = null;
  if(dateKey){
    daily = (mk.daily.byDate && mk.daily.byDate[dateKey]) ? mk.daily.byDate[dateKey] : null;
    if(daily && !daily.dateLabel) daily.dateLabel = dateKey;
  } else {
    daily = periodKey === 'this' ? getDailyData(mk.daily, mk.live) : null;
  }
  let period = basePeriod;
  if(weeklyPatch){
    period = Object.assign({}, period, weeklyPatch, {
      overrides: mergeOverrides(period.overrides, weeklyPatch.overrides)
    });
  }
  if(daily){
    period = Object.assign({}, period, daily, {
      overrides: mergeOverrides(period.overrides, daily.overrides)
    });
  }
  period.relHeadline = buildRelativeHeadline(periodKey, daily);
  if(mk.graphs[periodKey]?.activeFlow){
    period.activeFlow = mk.graphs[periodKey].activeFlow;
  }
  if(periodKey === 'this'){
    const lastRef = (weekly && weekly.last) ? weekly.last : mk.periods.last;
    state.changeSummary = buildWoWSummary(period, lastRef);
    state.lastPeriodRef = lastRef;
  } else {
    state.changeSummary = null;
    state.lastPeriodRef = mk.periods.last || null;
  }
  state.currentPeriodKey = periodKey;
  state.currentPeriod = period;
  if(daily) setAlertMeta(daily);
  applyMood(period);
  const prevKey = state.previousPeriod;
  // Inject user stocks for US market (per-render, no mutation)
  let baseForRender = mk.base;
  let graphsForRender = mk.graphs;
  if(state.currentMarket === 'us' && userStocks.length){
    const extraNodes = [];
    const extraLinks = [];
    userStocks.forEach(sym => {
      extraNodes.push(buildUserNode(sym));
      const sector = classifyTicker(sym);
      extraLinks.push(buildUserLink(sym, sector));
    });
    baseForRender = {
      ...mk.base,
      nodes: [...mk.base.nodes, ...extraNodes],
      links: [...mk.base.links, ...extraLinks]
    };
    const cur = mk.graphs[periodKey] || {};
    graphsForRender = {
      ...mk.graphs,
      [periodKey]: {
        ...cur,
        links: [...(cur.links || []), ...extraLinks]
      }
    };
  }

  renderGraph({
    period,
    periodKey,
    prevKey,
    elements: { heatEl, lgEl, alEl, ngEl },
    state,
    base: baseForRender,
    periodGraphs: graphsForRender,
    evidenceMap: mk.evidence,
    live: mk.live,
    onTap
  });
  renderStoryBar({
    period,
    storyRow,
    currentStories: state.currentStories,
    currentNodeIds: state.currentNodes.map(n => n.id),
    changedNodes: state.changedNodes,
    highlightNodes,
    showBeginnerSheet
  });
  updateLevel(state.currentLevel);
  resetHL();
  startAutoRoll();
  state.previousPeriod = periodKey;
}

function buildRelativeHeadline(periodKey, daily){
  if(daily && daily.dateLabel){
    const today = getDateKey(getMarket().live);
    if(daily.dateLabel === today) return '오늘 시장 흐름이 바뀌었어요 · ';
    // yesterday check
    try{
      const d = new Date(daily.dateLabel);
      const y = new Date(d); y.setDate(d.getDate() + 1);
      if(y.toISOString().slice(0,10) === today) return '어제에 이어 · ';
    }catch(e){}
  }
  if(periodKey === 'last') return '지난주에 있었던 흐름이에요 · ';
  if(periodKey === 'this') return '이번주 흐름이에요 · ';
  if(periodKey === 'next') return '다음주 예상 흐름이에요 · ';
  return '';
}

function computeWeeklyPeriods(daily){
  if(!daily || !daily.byDate) return null;
  const dates = Object.keys(daily.byDate).sort();
  if(dates.length < 1) return null;
  const win = Math.min(5, dates.length);
  const lastN = dates.slice(-win);
  const prevN = dates.slice(-(win*2), -win);

  const avg = (arr) => arr.length ? (arr.reduce((a,b)=>a+b,0) / arr.length) : null;
  const fmtPct = (v) => `${v>=0?'+':''}${v.toFixed(1)}%`;

  const agg = (list) => {
    const sum = {};
    const cnt = {};
    const hsum = {};
    const hcnt = {};
    list.forEach(dk => {
      const d = daily.byDate[dk] || {};
      const ch = d.changes || {};
      Object.keys(ch).forEach(k => {
        const v = ch[k];
        if(typeof v !== 'number') return;
        sum[k] = (sum[k] || 0) + v;
        cnt[k] = (cnt[k] || 0) + 1;
      });
      const hm = d.heatMap || {};
      Object.keys(hm).forEach(k => {
        const v = hm[k];
        if(typeof v !== 'number') return;
        hsum[k] = (hsum[k] || 0) + v;
        hcnt[k] = (hcnt[k] || 0) + 1;
      });
    });
    const avgCh = {};
    Object.keys(sum).forEach(k => { avgCh[k] = sum[k] / cnt[k]; });
    const avgHm = {};
    Object.keys(hsum).forEach(k => { avgHm[k] = hsum[k] / hcnt[k]; });
    return { avgCh, avgHm, from:list[0], to:list[list.length-1] };
  };

  const thisAgg = agg(lastN);
  const lastAgg = (prevN.length >= 1) ? agg(prevN) : thisAgg;

  const buildPeriod = (label, aggData) => {
    const { avgCh, avgHm, from, to } = aggData;
    const nikkei = avgCh.Nikkei225;
    const topix  = avgCh.TOPIX;
    const usdjpy = avgCh.USDJPY;
    const yen = (typeof usdjpy === 'number') ? usdjpy : avgHm.yen;

    const hm = {
      yen: yen,
      banking: avgHm.banking,
      semicon: avgHm.semicon,
      ai_boom: avgHm.ai_boom,
      trading_co: avgHm.trading_co,
      auto: avgHm.auto,
      s_mufg: avgHm.s_mufg,
      s_tel: avgHm.s_tel,
      s_softbank: avgHm.s_softbank,
      s_itochu: avgHm.s_itochu,
      s_toyota: avgHm.s_toyota
    };

    const overrides = { nodes: {} };
    const sub = (sym, val, tag='주간') => {
      if(typeof val !== 'number') return;
      const map = {
        '8306.T':'s_mufg',
        '8035.T':'s_tel',
        '9984.T':'s_softbank',
        '8001.T':'s_itochu',
        '7203.T':'s_toyota'
      };
      const id = map[sym];
      if(!id) return;
      overrides.nodes[id] = { sub: `${sym} · ${tag} ${fmtPct(val)}` };
    };
    sub('8306.T', avgCh['8306.T']);
    sub('8035.T', avgCh['8035.T']);
    sub('9984.T', avgCh['9984.T']);
    sub('8001.T', avgCh['8001.T']);
    sub('7203.T', avgCh['7203.T']);

    const dateLabel = `${from} ~ ${to}`;
    const headlineParts = [];
    if(typeof nikkei === 'number') headlineParts.push(`니케이 ${fmtPct(nikkei)}`);
    if(typeof topix === 'number') headlineParts.push(`TOPIX ${fmtPct(topix)}`);
    if(typeof yen === 'number') headlineParts.push(`엔화 ${yen>=0?'약세':'강세'}(${fmtPct(yen)})`);
    const headline = `${label}: ${headlineParts.join(' · ')}`;
    return {
      headline,
      dateLabel,
      heatMap: hm,
      overrides
    };
  };

  const last = buildPeriod('지난주', lastAgg);
  const thisW = buildPeriod('이번주', thisAgg);

  // Next week forecast: stronger trend extrapolation + expert signals
  const trend = {};
  Object.keys(thisAgg.avgCh).forEach(k => {
    if(typeof lastAgg.avgCh[k] === 'number'){
      trend[k] = thisAgg.avgCh[k] + (thisAgg.avgCh[k] - lastAgg.avgCh[k]) * 1.0;
    }
  });
  const expertImpact = (EXPERT && EXPERT.impact) ? EXPERT.impact : {};
  const expertScore = (() => {
    const signals = (EXPERT && Array.isArray(EXPERT.signals)) ? EXPERT.signals : [];
    let wsum = 0;
    let acc = 0;
    signals.forEach(s => {
      const w = typeof s.weight === 'number' ? s.weight : 0;
      if(!w) return;
      let b = 0;
      if(s.bias === 'pos') b = 1;
      else if(s.bias === 'neg') b = -1;
      acc += b * w;
      wsum += w;
    });
    return wsum ? acc / wsum : 0;
  })();

  // apply expert impact globally (up to ±35%) and per-key overrides
  Object.keys(trend).forEach(k => {
    const base = trend[k];
    if(typeof base !== 'number') return;
    const global = 1 + expertScore * 0.35;
    const local = typeof expertImpact[k] === 'number' ? (1 + expertImpact[k]) : 1;
    trend[k] = base * global * local;
  });
  const nextAgg = {
    avgCh: trend,
    avgHm: thisAgg.avgHm,
    from: '다음주',
    to: '예상'
  };
  const next = buildPeriod('다음주 예상', nextAgg);
  next.dateLabel = '다음주 예상';
  next.headline = `다음주 예상: ${next.headline.replace('다음주 예상: ','')}`;

  return { last, this: thisW, next };
}

function applyPeriod(){
  buildPeriodForKey(state.currentPeriod);
}

// ── Event bindings ───────────────────────────────────────────────
document.getElementById('level-select').addEventListener('change', e =>
  updateLevel(+e.target.value));

document.querySelectorAll('.period-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.currentPeriod = btn.dataset.period;
    document.querySelectorAll('.period-btn').forEach(b =>
      b.classList.toggle('active', b === btn));
    applyPeriod();
  });
});

document.querySelectorAll('.market-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.currentMarket = btn.dataset.market;
    document.querySelectorAll('.market-btn').forEach(b =>
      b.classList.toggle('active', b === btn));
    const hdateEl = document.getElementById('hdate');
    if(hdateEl) hdateEl.textContent = getMarket().live._updated || '데이터 업데이트 필요';
    const wl = document.getElementById('us-watchlist');
    if(wl) wl.style.display = (state.currentMarket === 'us') ? 'block' : 'none';
    applyPeriod();
  });
});

// US watchlist UI
loadUserStocks();
const wl = document.getElementById('us-watchlist');
if(wl) wl.style.display = (state.currentMarket === 'us') ? 'block' : 'none';
const addBtn = document.getElementById('us-stock-add');
const addInput = document.getElementById('us-stock-input');
if(addBtn && addInput){
  addBtn.addEventListener('click', () => {
    const sym = normalizeTicker(addInput.value);
    if(!sym) return;
    if(!userStocks.includes(sym)) userStocks.push(sym);
    saveUserStocks();
    addInput.value = '';
    applyPeriod();
  });
}


svgEl.addEventListener('click', e => {
  if(e.target===svgEl||e.target===ngEl||e.target===lgEl||e.target===heatEl) resetHL();
});

if(shBg) shBg.addEventListener('click', resetHL);
let ssy = 0;
sheet.addEventListener('touchstart', e => { ssy = e.touches[0].clientY; }, {passive:true});
sheet.addEventListener('touchend',   e => { if(e.changedTouches[0].clientY - ssy > 55) resetHL(); }, {passive:true});

window.addEventListener('resize', adjustCanvas);

updateLevel(0);
applyPeriod();
adjustCanvas();
