/* 프로젝트 데이터: 이미지 추가/교체는 img/ 폴더(원본 2000px)와 img/m/ 폴더(썸네일 960px)에 같은 이름으로 넣으면 됩니다. */
const G = (id,n,wide=[])=>Array.from({length:n},(_,i)=>({f:`${id}-${i+1}.jpg`,w:wide.includes(i+1)}));

window.PROJECTS = [
{ id:'anseong', title:'안성시 공공산후조리원', year:2025, cat:'돌봄·복지', catEn:'CARE & WELLNESS',
  result:'설계공모 당선', win:true, client:'안성시 · 공동 해윰',
  lead:'건강한 회복과 가족의 시간을 품는 공공 돌봄 건축.',
  facts:[['Location','경기도 안성시'],['GFA','약 1,820㎡'],['Scale','지하 1층 / 지상 4층'],['Structure','철근콘크리트'],['Partner','건축사사무소 해윰']],
  cover:'anseong-1.jpg', gallery:G('anseong',11,[1,2,4]) },

{ id:'hoengseong', title:'횡성 이모빌리티 복합문화커뮤니티시설', short:'횡성 이모빌리티 복합문화시설', year:2026, cat:'문화·커뮤니티', catEn:'CULTURE & MOBILITY',
  result:'설계공모 2위', client:'횡성군',
  lead:'산업의 활력과 건강·문화·여가가 공존하는 열린 커뮤니티 플랫폼.',
  facts:[['Location','강원특별자치도 횡성군'],['GFA','2,075.45㎡'],['Scale','지상 2층'],['Site','8,421㎡'],['Parking','48대']],
  cover:'hoengseong-1.jpg', gallery:G('hoengseong',9,[1,2,5,6]) },

{ id:'muju-youth', title:'무주 청년문화센터', year:2026, cat:'문화·커뮤니티', catEn:'YOUTH & COMMUNITY',
  result:'제안공모 3위', client:'무주군',
  lead:'두 개의 볼륨, 하나의 마당. 반디마루와 무주별채를 잇는 반딧불마당.',
  facts:[['Location','전북특별자치도 무주군'],['GFA','2,127.25㎡'],['Scale','지하 1층 / 지상 4층'],['Program','청년 기숙사 26실 · 문화센터']],
  cover:'muju-youth-1.jpg', gallery:G('muju-youth',7,[1,2,5]) },

{ id:'incheon', title:'인천 동구 구립요양원', year:2026, cat:'돌봄·복지', catEn:'SENIOR CARE',
  result:'설계공모 5위', client:'인천광역시 동구',
  lead:'마실길. 두 개의 중정과 공원으로 열린, 일상의 존엄을 회복하는 치유 마을.',
  facts:[['Location','인천광역시 동구'],['GFA','3,449.94㎡'],['Scale','지하 1층 / 지상 3층'],['Site','4,959㎡'],['Parking','41대']],
  cover:'incheon-1.jpg', gallery:G('incheon',6,[1,2]) },

{ id:'post', title:'인천부평6동우체국', year:2024, cat:'공공·인프라', catEn:'CIVIC INFRASTRUCTURE',
  result:'제안공모 당선', win:true, client:'공동 상상나눔',
  lead:'도시의 일상에 연결되는 생활 밀착형 공공시설.',
  facts:[['Location','인천광역시 부평구'],['GFA','626.98㎡'],['Scale','지상 2층'],['Partner','상상나눔']],
  cover:'post-1.jpg', gallery:G('post',3,[1]) },

{ id:'yanggu', title:'양구군 일자리 원정센터', year:2025, cat:'주거', catEn:'WORKER HOUSING',
  result:'제안공모 입상', client:'양구군',
  lead:'삼삼오오. 공유거실을 중심으로 관계를 만드는 근로자 기숙사.',
  facts:[['Location','강원특별자치도 양구군'],['GFA','1,991.86㎡'],['Scale','지상 4층'],['Rooms','54실'],['Site','2,015㎡']],
  cover:'yanggu-1.jpg', gallery:G('yanggu',5,[1,2]) },

{ id:'yangpyeong', title:'양평 반다비 체육센터', year:2025, cat:'체육', catEn:'SPORTS & COMMUNITY',
  result:'가작 (전체 4위)', client:'공동 해윰',
  lead:'양평별곡. 장애인과 비장애인이 함께 어우러지는 생활체육 공간.',
  facts:[['Location','경기도 양평군'],['GFA','2,585.71㎡'],['Scale','지하 1층 / 지상 2층'],['Partner','건축사사무소 해윰']],
  cover:'yangpyeong-1.jpg', gallery:G('yangpyeong',5,[1]) },

{ id:'galmal', title:'갈말 전천후 게이트볼장', year:2025, cat:'체육', catEn:'SPORTS & COMMUNITY',
  result:'간이 설계공모 당선', win:true, client:'철원군 · 공동 상상나눔',
  lead:'공원에서 이어지는 열린 커뮤니티 체육시설.',
  facts:[['Location','강원특별자치도 철원군 갈말읍'],['GFA','1,866.35㎡'],['Scale','지상 1층'],['Partner','상상나눔']],
  cover:'galmal-1.jpg', gallery:G('galmal',3,[1]) },

{ id:'palbong', title:'서산 팔봉 국민체육센터', year:2024, cat:'체육', catEn:'SPORTS & COMMUNITY',
  result:'설계공모 3위', client:'서산시',
  lead:'함께 누리는 팔봉(八峰). 자연과 생활체육이 만나는 마을 거점.',
  facts:[['Location','충청남도 서산시'],['GFA','992.58㎡'],['Scale','지상 1층'],['Site','2,732㎡'],['Parking','26대']],
  cover:'palbong-1.jpg', gallery:G('palbong',3,[1]) },

{ id:'haan', title:'하안동 철골주차장 재건축', year:2024, cat:'공공·인프라', catEn:'URBAN MOBILITY',
  result:'설계공모 입상', client:'광명도시공사',
  lead:'스마트 큐브. 도시를 잇는 주차 플랫폼.',
  facts:[['Location','경기도 광명시 하안동'],['GFA','7,093.21㎡'],['Scale','지상 8층'],['Parking','98대'],['Site','1,092.91㎡']],
  cover:'haan-1.jpg', gallery:G('haan',3,[1]) },

{ id:'muju-rural', title:'무주군 귀농귀촌 임시거주시설', short:'무주 귀농귀촌 임시거주시설', year:2024, cat:'주거', catEn:'RURAL HOUSING',
  result:'설계공모 2위', client:'무주군',
  lead:'Living Edge. 마당과 텃밭이 이어지는 열린 마을.',
  facts:[['Location','전북특별자치도 무주군'],['GFA','1,170.18㎡'],['Scale','지상 2층'],['Units','16세대'],['Site','8,866㎡']],
  cover:'muju-rural-1.jpg', gallery:G('muju-rural',4,[1,2]) },

{ id:'woojin', title:'한국우진학교 별관 교사동', year:2021, cat:'교육', catEn:'EDUCATION & COMMUNITY',
  result:'제안공모 당선', win:true, client:'공동 목양건축',
  lead:'안전한 통학과 열린 교육환경, 지역사회와 소통하는 학교.',
  facts:[['GFA','4,782㎡'],['Site','10,204㎡'],['Program','교사동 및 주차장'],['Partner','목양건축']],
  cover:'woojin-1.jpg', gallery:G('woojin',4,[1,2]) },
];

window.HERO = [
  {id:'anseong', img:'anseong-1.jpg'},
  {id:'hoengseong', img:'hoengseong-1.jpg'},
  {id:'muju-youth', img:'muju-youth-1.jpg'},
  {id:'incheon', img:'incheon-1.jpg'},
  {id:'post', img:'post-1.jpg'},
];

window.MOSAIC = [
  {id:'anseong', cls:'m-a', img:'anseong-2.jpg'},
  {id:'post', cls:'m-b'},
  {id:'hoengseong', cls:'m-h', img:'hoengseong-2.jpg'},
  {id:'muju-youth', cls:'m-c', img:'muju-youth-2.jpg'},
  {id:'incheon', cls:'m-d', img:'incheon-3.jpg'},
  {id:'yanggu', cls:'m-e'},
  {id:'yangpyeong', cls:'m-g'},
  {id:'galmal', cls:'m-f'},
];
