// 토끼도쿠 카카오톡 채널 챗봇 스킬 서버 (카카오 i 오픈빌더용)
// - 비밀 키가 필요 없는 규칙형 봇이에요. 키워드로 답을 찾아요.
// - Vercel이 /api/kakao 주소로 자동 연결해요.
// - 답을 바꾸려면 아래 FAQ 글만 고치면 돼요.

const GAME_URL = 'https://tokidoku.vercel.app';
// 문의 안내 문구: 실제 문의 받는 방법에 맞게 고쳐 주세요.
const CONTACT_TEXT =
  '문의는 상담 연결로 남겨 주세요.\n입력창을 한 번 누르면 오른쪽에\n"상담 연결" 버튼이 나와요.\n폰 종류와 어떤 일이 있었는지 적어 주시면 빨리 확인할 수 있어요.';

const MENU = [
  ['게임 방법', '게임 방법'],
  ['별·옷 꾸미기', '꾸미기'],
  ['타임어택', '타임어택'],
  ['오늘의 퍼즐', '오늘의 퍼즐'],
  ['랭킹', '랭킹'],
  ['기록 저장', '기록 저장'],
  ['문의하기', '문의'],
];

// 위에서부터 먼저 맞는 항목이 답이에요. keys 중 하나라도 들어 있으면 선택돼요.
const FAQ = [
  {
    id: 'hello',
    keys: ['안녕', '시작', '처음', '메뉴', '도움', 'hi', 'hello'],
    text: '안녕하세요! 토끼 집 찾기 놀이 토끼도쿠예요 🐰\n궁금한 걸 골라 주세요.',
  },
  {
    id: 'link',
    keys: ['링크', '주소', '접속', '어디서', '게임 시작', '플레이', '하러', '설치', '홈 화면', '홈화면'],
    text:
      `게임은 여기서 바로 할 수 있어요.\n${GAME_URL}\n\n홈 화면에 추가해 두면 앱처럼 열 수 있어요. 크롬은 메뉴(⋮)에서, 사파리는 공유 버튼에서 "홈 화면에 추가"를 눌러 주세요.`,
    link: true,
  },
  {
    id: 'rules',
    keys: ['방법', '규칙', '룰', '어떻게', '하는법', '하는 법', '설명', '뜻', '실패', '기회', '힌트', '정답', '막혀', '어려워'],
    text:
      '가로줄·세로줄·같은 색 칸마다 토끼가 딱 한 마리씩 들어가요. 토끼끼리는 서로 붙으면 안 돼요.\n\n' +
      '"토끼 놓기"를 고르고 칸을 누르면 토끼가 놓여요. 토끼가 못 오는 칸은 "X 표시"로 적어 두면 편해요. 토끼를 다 찾으면 X를 안 해도 클리어돼요.\n\n' +
      '3번 틀리면 실패예요. 도우미 토끼를 누르면 힌트가 나와요. 힌트는 작은 판 3번, 7×7 4번, 8×8과 9×9는 5번이고, 3번 쓰면 "정답 보기"가 생겨요.\n\n잘못 눌렀으면 "되돌리기"를, 다 푼 뒤에는 "풀이 보기"로 생각 순서를 볼 수 있어요.',
  },
  {
    id: 'stars',
    keys: ['별', '단계', '50', '60', '도전', '모험', '클리어', '목표 시간', '목표시간'],
    text:
      '토끼 모험에서는 단계마다 별을 최대 3개까지 받아요.\n\n' +
      '⭐ 성공하면 별 1개\n⭐ 목표 시간 안에 성공하면 별 1개 더\n⭐ 실수나 도움(힌트) 없이 성공하면 별 1개 더\n\n' +
      '단계를 클리어하면 다음 단계가 열려요. 별은 이미 받은 만큼은 다시 늘지 않고, 더 많이 받을 때만 늘어요.',
  },
  {
    id: 'dress',
    keys: ['꾸미', '옷', '소품', '옷장', '옷 가게', '옷가게', '당근', '테마', '입히', '리본', '왕관'],
    text:
      '홈 화면의 "꾸미기"에서 토끼에게 옷을 입힐 수 있어요.\n\n' +
      '🛍️ 옷 가게: 별이나 당근으로 옷을 사요. 잠긴 옷을 누르면 입은 모습을 먼저 볼 수 있어요.\n' +
      '👗 내 옷장: 산 옷만 모여 있어요. 눌러서 입고 벗어요.\n' +
      '머리·얼굴·목·가슴 자리마다 하나씩 같이 입을 수 있어요.\n' +
      '🥕 당근은 오늘의 퍼즐을 완료하면 하루에 1개 받아요.',
  },
  {
    id: 'rush',
    keys: ['타임어택', '타임 어택', '90초', '콤보', '시간 안에', '러시'],
    text:
      '타임어택은 90초 안에 퍼즐을 최대한 많이 푸는 모드예요. 문제는 매번 달라져요.\n\n' +
      '결과는 랭킹의 "타임어택" 탭에서 다른 친구들과 비교할 수 있어요.',
  },
  {
    id: 'daily',
    keys: ['오늘의', '출석', '매일', '달력', '데일리'],
    text:
      '"오늘의 퍼즐"은 하루에 한 번 도전하는 퍼즐이에요. 처음 완료하면 당근 1개를 받아요 🥕\n\n' +
      '정답 보기를 누르면 그날 당근은 받을 수 없으니 내일 다시 도전해 주세요. 연속으로 출석한 날은 출석 달력에서 볼 수 있어요.',
  },
  {
    id: 'rank',
    keys: ['랭킹', '순위', '등수', '닉네임', '이름', '로그인', '가입'],
    text:
      '홈 화면의 "랭킹"에서 순위를 볼 수 있어요. 별, 오늘의 퍼즐, 단계별, 타임어택 4가지 탭이 있어요.\n\n' +
      '내 순위를 올리려면 랭킹 화면에서 닉네임으로 로그인해 주세요. 같은 별 개수면 같은 순위로 나와요.',
  },
  {
    id: 'save',
    keys: ['저장', '기록', '사라', '날아', '초기화', '이어서', '다른 폰', '폰 바꿔', '기기'],
    text:
      '기록은 쓰고 있는 기기의 브라우저에 저장돼요. 그래서 브라우저 기록·사이트 데이터를 지우면 기록이 사라질 수 있어요.\n\n' +
      '랭킹에서 닉네임으로 로그인해 두면 서버에도 기록이 저장돼요. 기록이 사라졌다면 문의에 어떤 닉네임인지 알려 주세요.',
  },
  {
    id: 'dex',
    keys: ['도감', '친구', '토끼 친구', '이야기', '스토리'],
    text: '5단계마다 처음 클리어하면 새 토끼 친구와 이야기가 열려요. 5단계부터 70단계까지 모두 14명을 만날 수 있고, 홈 화면의 "토끼 도감"에서 모아 볼 수 있어요.',
  },
  {
    id: 'sound',
    keys: ['소리', '음악', '효과음', '볼륨', '무음', '시끄', '배경음'],
    text: '홈 화면 왼쪽 위 스피커 버튼에서 배경음악과 효과음을 따로 켜고 끄고, 크기도 바꿀 수 있어요.',
  },
  {
    id: 'bug',
    keys: ['오류', '버그', '안 돼', '안돼', '안되', '멈춰', '멈췄', '먹통', '느려', '튕', '안 열', '안열', '문의', '신고', '건의', '제안'],
    text: CONTACT_TEXT,
  },
];

const FALLBACK = {
  text: '아직 그 질문의 답은 모르겠어요 🐰\n아래에서 골라 보시거나, 입력창을 눌러\n"상담 연결"로 문의해 주세요.',
};

const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const squash = (s) => norm(s).replace(/ /g, '');

function pick(utterance) {
  const u = norm(utterance);
  const q = squash(utterance);
  if (!u) return FAQ[0];
  // 메뉴 버튼에서 온 정확한 말은 그 항목을 우선해요.
  const exact = { '게임 방법': 'rules', '꾸미기': 'dress', '타임어택': 'rush', '오늘의 퍼즐': 'daily', '랭킹': 'rank', '기록 저장': 'save', '문의': 'bug' };
  if (exact[utterance.trim()]) return FAQ.find((f) => f.id === exact[utterance.trim()]);
  // 키워드가 가장 많이 맞는 항목을 골라요. 동점이면 앞쪽 항목이에요.
  let best = null, bestScore = 0;
  for (const f of FAQ) {
    let score = 0;
    for (const k of f.keys) {
      if (u.includes(norm(k)) || q.includes(squash(k))) score += squash(k).length >= 3 ? 2 : 1;
    }
    if (score > bestScore) { best = f; bestScore = score; }
  }
  return best || FALLBACK;
}

function build(item) {
  const outputs = [{ simpleText: { text: item.text.slice(0, 900) } }];
  if (item.link) {
    outputs.push({
      basicCard: {
        title: '토끼도쿠',
        description: '토끼 집 찾기 놀이',
        buttons: [{ action: 'webLink', label: '게임 하러 가기', webLinkUrl: GAME_URL }],
      },
    });
  }
  const quickReplies = MENU.map(([label, messageText]) => ({ action: 'message', label, messageText }));
  return { version: '2.0', template: { outputs, quickReplies } };
}

module.exports = (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    res.status(200).send(JSON.stringify({ ok: true, name: 'tokidoku-kakao-bot' }));
    return;
  }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const utterance = (body && body.userRequest && body.userRequest.utterance) || '';
  res.status(200).send(JSON.stringify(build(pick(utterance))));
};
module.exports._pick = pick;
