const categories = [
  { id: "all", label: "전체" },
  { id: "world", label: "국제" },
  { id: "politics", label: "정치" },
  { id: "economy", label: "경제" },
  { id: "tech", label: "기술" },
  { id: "climate", label: "기후" },
  { id: "society", label: "사회" },
  { id: "community", label: "커뮤니티 화제" },
  { id: "balance", label: "밸런스 게임" },
];

const newsSources = [
  { name: "Naver News", url: "https://news.naver.com/" },
  { name: "CNN", url: "https://edition.cnn.com/" },
  { name: "ABC News", url: "https://abcnews.com/" },
  { name: "tagesschau", url: "https://www.tagesschau.de/" },
  { name: "KBS", url: "https://news.kbs.co.kr/" },
];

const seedRooms = [
  {
    id: "cnn-hormuz",
    title: "호르무즈 해협 긴장 속 선박 보호 작전은 필요할까?",
    category: "world",
    source: "CNN",
    sourceUrl: "https://transcripts.cnn.com/show/cnc/date/2026-05-05/segment/09",
    summary:
      "CNN은 2026년 5월 5일 방송 transcript에서 호르무즈 해협 인근 공격과 선박 항로 안내 임무를 다뤘다. 에너지 가격, 국제 항행 자유, 군사적 확전 위험이 함께 걸린 사안이다.",
    comments: [
      { id: "c1", side: "pro", text: "상선 안전이 흔들리면 공급망과 유가가 바로 영향을 받으니 제한적 보호 작전은 필요합니다.", likes: 12, dislikes: 2 },
      { id: "c2", side: "con", text: "군사 지원이 임시라고 해도 현장에서는 오해와 충돌 가능성이 커질 수 있습니다.", likes: 9, dislikes: 3 },
    ],
  },
  {
    id: "tageschau-ecb",
    title: "ECB의 금리 인하는 경기 회복에 충분한 신호일까?",
    category: "economy",
    source: "tagesschau",
    sourceUrl: "https://www.tagesschau.de/thema/ezb",
    summary:
      "tagesschau의 EZB 주제 페이지는 유럽중앙은행의 금리 결정과 시장 반응을 지속적으로 묶어 보여준다. 낮아진 금리가 소비와 투자에 도움을 줄지, 물가 불안을 다시 자극할지가 쟁점이다.",
    comments: [
      { id: "c3", side: "pro", text: "기업 투자 심리를 살리려면 금리 부담을 낮추는 명확한 메시지가 필요합니다.", likes: 7, dislikes: 1 },
      { id: "c4", side: "con", text: "가계가 체감하는 물가가 여전히 높다면 성급한 완화는 신뢰를 해칠 수 있어요.", likes: 10, dislikes: 2 },
    ],
  },
  {
    id: "kbs-ship-dubai",
    title: "해외 항만 사고 대응, 정부가 더 직접 개입해야 할까?",
    category: "society",
    source: "KBS",
    sourceUrl: "https://www.kbs-america.com/",
    summary:
      "KBS America의 News 9 목록에는 2026년 5월 5일 한국 선박 폭발·화재와 두바이항 예인 예정 보도가 올라와 있다. 해외 사고에서 기업 책임, 정부 지원, 국민 안전 기준의 경계가 토론거리다.",
    comments: [
      { id: "c5", side: "pro", text: "해외 사고는 현지 협상력이 중요해서 정부가 초기에 움직여야 피해를 줄일 수 있습니다.", likes: 11, dislikes: 1 },
      { id: "c6", side: "con", text: "모든 민간 사고에 정부가 전면 개입하면 책임 소재가 흐려질 수 있습니다.", likes: 5, dislikes: 4 },
    ],
  },
  {
    id: "ai-classroom",
    title: "AI 교과서 전면 도입, 학습 격차를 줄일까 키울까?",
    category: "tech",
    source: "Trend",
    sourceUrl: "",
    summary:
      "AI 기반 맞춤 학습은 학생별 속도에 맞춘 피드백을 줄 수 있지만, 데이터 편향과 기기 접근성 문제도 함께 제기된다.",
    comments: [
      { id: "c7", side: "pro", text: "교사가 놓치기 쉬운 반복 학습과 즉시 피드백은 AI가 잘 보완할 수 있습니다.", likes: 15, dislikes: 3 },
      { id: "c8", side: "con", text: "학습 데이터를 누가 어떻게 관리하는지 먼저 합의하지 않으면 위험합니다.", likes: 13, dislikes: 1 },
    ],
  },
  {
    id: "city-cars",
    title: "도심 혼잡세를 확대해야 할까?",
    category: "climate",
    source: "Topic",
    sourceUrl: "",
    summary:
      "혼잡세는 대중교통 이용과 탄소 감축을 유도할 수 있다. 반면 교통 대안이 부족한 시민에게 비용 부담을 전가한다는 비판도 있다.",
    comments: [
      { id: "c9", side: "pro", text: "도심 공간은 한정돼 있고, 비용 신호 없이는 차량 수요를 줄이기 어렵습니다.", likes: 8, dislikes: 2 },
      { id: "c10", side: "con", text: "대중교통이 충분하지 않은 외곽 거주자에게 사실상 벌금처럼 작동합니다.", likes: 14, dislikes: 2 },
    ],
  },
  {
    id: "balance-ai-life",
    title: "평생 AI 비서와 살기 vs 평생 완전 오프라인으로 살기",
    category: "balance",
    source: "Balance",
    sourceUrl: "",
    summary:
      "편리함과 프라이버시 사이의 밸런스 게임이다. PRO는 평생 AI 비서와 함께 사는 쪽, CON은 평생 완전 오프라인으로 사는 쪽으로 의견을 나눠보자.",
    comments: [
      { id: "c11", side: "pro", text: "일정, 공부, 업무를 계속 도와준다면 삶의 효율이 압도적으로 좋아질 것 같아요.", likes: 6, dislikes: 1 },
      { id: "c12", side: "con", text: "조금 불편해도 내 정보와 생활 리듬을 온전히 내가 통제하는 쪽이 낫습니다.", likes: 7, dislikes: 2 },
    ],
  },
  {
    id: "naver-breaking-news",
    title: "포털 뉴스 랭킹은 사람들이 꼭 봐야 할 의제를 잘 보여줄까?",
    category: "society",
    source: "Naver News",
    sourceUrl: "https://news.naver.com/",
    summary:
      "네이버 뉴스처럼 여러 언론사의 기사를 모아 보여주는 포털은 이용자가 빠르게 이슈를 파악하게 해준다. 반면 많이 본 뉴스 중심의 배열이 중요한 의제보다 자극적인 이슈를 더 키울 수 있다는 비판도 있다.",
    comments: [
      { id: "c13", side: "pro", text: "여러 언론사의 흐름을 한 번에 볼 수 있어서 사회가 무엇에 반응하는지 파악하기 좋습니다.", likes: 4, dislikes: 1 },
      { id: "c14", side: "con", text: "조회수 중심 노출은 복잡하지만 중요한 뉴스보다 감정적인 제목을 밀어줄 수 있습니다.", likes: 5, dislikes: 1 },
    ],
  },
  {
    id: "abc-us-election-coverage",
    title: "미국 대선 보도는 후보 검증보다 여론조사 경쟁에 치우칠까?",
    category: "politics",
    source: "ABC News",
    sourceUrl: "https://abcnews.com/",
    summary:
      "ABC News 같은 미국 주요 방송사는 선거, 정책, 여론조사를 함께 다룬다. 실시간 판세 보도는 유권자의 관심을 높일 수 있지만, 정책 검증보다 승패 전망에 토론이 쏠릴 수 있다.",
    comments: [
      { id: "c15", side: "pro", text: "여론조사는 선거의 현실적인 흐름을 보여주니 유권자가 전략적으로 판단하는 데 도움이 됩니다.", likes: 3, dislikes: 1 },
      { id: "c16", side: "con", text: "정책보다 누가 앞서는지만 반복하면 선거가 스포츠 중계처럼 소비될 위험이 있습니다.", likes: 6, dislikes: 0 },
    ],
  },
  {
    id: "community-china-visa-free",
    title: "중국 단체관광객 무비자, 지역경제에 득일까 안전 부담일까?",
    category: "community",
    source: "Community",
    sourceUrl: "https://www.korea.kr/news/policyNewsView.do?newsId=148947176",
    summary:
      "정부는 중국 단체관광객의 무비자 입국을 2025년 9월 29일부터 2026년 6월 30일까지 한시 시행한다고 밝혔다. 관광 수요와 내수 진작 기대가 있는 반면, 커뮤니티에서는 불법체류·치안·상권 변화에 대한 우려도 함께 토론되고 있다.",
    comments: [
      { id: "c17", side: "pro", text: "관광객이 늘면 숙박, 식당, 쇼핑까지 지역 상권에 바로 도움이 될 수 있습니다.", likes: 9, dislikes: 2 },
      { id: "c18", side: "con", text: "한시 시행이라도 입국 관리와 불법체류 대책이 충분히 설명되어야 안심할 수 있습니다.", likes: 12, dislikes: 1 },
    ],
  },
  {
    id: "community-red-blue-button",
    title: "빨간 버튼 vs 파란 버튼, 하나만 눌러야 한다면?",
    category: "balance",
    source: "Community",
    sourceUrl: "",
    summary:
      "커뮤니티에서 자주 도는 밸런스 게임 형식이다. PRO는 빨간 버튼, CON은 파란 버튼을 고르는 입장으로 나눠서 이유를 설득해보자. 조건은 방마다 댓글로 새롭게 정해도 된다.",
    comments: [
      { id: "c19", side: "pro", text: "빨간 버튼은 뭔가 리스크가 있어도 인생을 크게 바꿀 기회처럼 느껴집니다.", likes: 8, dislikes: 3 },
      { id: "c20", side: "con", text: "파란 버튼이 보통 안정적인 선택처럼 보여서 저는 손해를 줄이는 쪽을 고를래요.", likes: 7, dislikes: 2 },
    ],
  },
  {
    id: "community-ai-generated-content-label",
    title: "AI로 만든 글과 이미지는 표시를 의무화해야 할까?",
    category: "community",
    source: "Community",
    sourceUrl: "",
    summary:
      "AI 글, 이미지, 영상이 커뮤니티와 SNS에 빠르게 섞이면서 표시 의무에 대한 의견이 갈린다. 투명성을 위해 필요하다는 쪽과, 창작 도구 사용을 과하게 제한할 수 있다는 쪽이 맞선다.",
    comments: [
      { id: "c21", side: "pro", text: "보는 사람이 실제 촬영물인지 AI 생성물인지 알 권리는 있어야 합니다.", likes: 11, dislikes: 1 },
      { id: "c22", side: "con", text: "도구를 썼다는 이유만으로 표시를 강제하면 창작물이 불필요하게 낙인찍힐 수 있습니다.", likes: 5, dislikes: 4 },
    ],
  },
  {
    id: "community-four-day-week",
    title: "주4일제, 생산성을 올릴까 업무 강도만 높일까?",
    category: "community",
    source: "Community",
    sourceUrl: "",
    summary:
      "커뮤니티에서 꾸준히 뜨거운 직장·라이프스타일 주제다. 휴식이 늘어 집중도와 삶의 질이 올라간다는 의견과, 같은 일을 더 짧은 시간에 몰아 해야 해 부담이 커진다는 의견이 부딪힌다.",
    comments: [
      { id: "c23", side: "pro", text: "쉰 시간이 늘면 회복이 되고, 출근한 날의 집중도도 높아질 것 같습니다.", likes: 10, dislikes: 2 },
      { id: "c24", side: "con", text: "인력 충원 없이 주4일만 하면 결국 야근이나 업무 압축으로 돌아올 가능성이 큽니다.", likes: 9, dislikes: 1 },
    ],
  },
];

const storageKey = "debate-room-state-v1";
const savedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
let rooms = mergeSeedRooms(savedState.rooms);
let activeCategory = savedState.activeCategory || "all";
let activeRoomId = savedState.activeRoomId || rooms[0].id;
let selectedStances = savedState.selectedStances || {};
let commentVotes = savedState.commentVotes || {};
let commentSortMode =
  savedState.commentSortVersion === 2 &&
  (savedState.commentSortMode === "recent" || savedState.commentSortMode === "recommended")
    ? savedState.commentSortMode
    : "recommended";
let searchTerm = "";
let currentPage = 1;
let activeReplyTarget = "";
const roomsPerPage = 10;

const categoryList = document.querySelector("#categoryList");
const roomGrid = document.querySelector("#roomGrid");
const pagination = document.querySelector("#pagination");
const roomListTitle = document.querySelector("#roomListTitle");
const roomCount = document.querySelector("#roomCount");
const debatePanel = document.querySelector("#debatePanel");
const sourcePills = document.querySelector("#sourcePills");
const searchInput = document.querySelector("#searchInput");
const composerDialog = document.querySelector("#composerDialog");
const composerForm = document.querySelector("#composerForm");
const topicCategory = document.querySelector("#topicCategory");

function mergeSeedRooms(savedRooms) {
  if (!savedRooms) return normalizeRooms(seedRooms);
  const savedIds = new Set(savedRooms.map((room) => room.id));
  const missingSeedRooms = seedRooms.filter((room) => !savedIds.has(room.id));
  return normalizeRooms([...missingSeedRooms, ...savedRooms]);
}

function normalizeRooms(roomList) {
  return roomList.map((room) => ({
    ...room,
    comments: room.comments.map((comment) => ({
      ...comment,
      replies: comment.replies || [],
    })),
  }));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

function getRouteRoomId() {
  const match = decodeURIComponent(window.location.hash).match(/^#room\/(.+)$/);
  return match ? match[1] : "";
}

function openRoom(roomId) {
  activeRoomId = roomId;
  window.location.hash = `room/${encodeURIComponent(roomId)}`;
  renderAll();
}

function closeRoom() {
  window.location.hash = "";
  renderAll();
}

function persist() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      rooms,
      activeCategory,
      activeRoomId,
      selectedStances,
      commentVotes,
      commentSortMode,
      commentSortVersion: 2,
    }),
  );
}

function getCategoryLabel(id) {
  return categories.find((category) => category.id === id)?.label || "기타";
}

function countComments(room) {
  return room.comments.reduce((total, comment) => total + 1 + (comment.replies?.length || 0), 0);
}

function getCommentTime(comment, index) {
  const idTime = Number(String(comment.id).match(/\d+/)?.[0]);
  return comment.createdAt || (Number.isFinite(idTime) ? idTime : -index);
}

function sortComments(comments) {
  return [...comments].sort((a, b) => {
    const timeDiff = getCommentTime(b, comments.indexOf(b)) - getCommentTime(a, comments.indexOf(a));
    if (commentSortMode === "recommended") {
      return b.likes - a.likes || timeDiff;
    }
    return timeDiff;
  });
}

function getFilteredRooms() {
  return rooms.filter((room) => {
    const matchesCategory = activeCategory === "all" || room.category === activeCategory;
    const haystack = `${room.title} ${room.summary} ${room.source}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm.toLowerCase());
  });
}

function renderCategories() {
  categoryList.innerHTML = categories
    .map((category) => {
      const count =
        category.id === "all"
          ? rooms.length
          : rooms.filter((room) => room.category === category.id).length;
      return `
        <button class="category-button ${activeCategory === category.id ? "active" : ""}" data-category="${category.id}" type="button">
          <span>${category.label}</span>
          <span class="category-count">${count}</span>
        </button>
      `;
    })
    .join("");

  topicCategory.innerHTML = categories
    .filter((category) => category.id !== "all")
    .map((category) => `<option value="${category.id}">${category.label}</option>`)
    .join("");
}

function renderSourcePills() {
  sourcePills.innerHTML = newsSources
    .map(
      (source) =>
        `<a class="source-pill" href="${source.url}" target="_blank" rel="noreferrer">${escapeHtml(source.name)}</a>`,
    )
    .join("");
}

function renderRooms() {
  const filteredRooms = getFilteredRooms();
  const title =
    activeCategory === "all" ? "전체 토론방" : `${getCategoryLabel(activeCategory)} 토론방`;
  const pageCount = Math.max(1, Math.ceil(filteredRooms.length / roomsPerPage));
  currentPage = Math.min(currentPage, pageCount);
  const pageStart = (currentPage - 1) * roomsPerPage;
  const visibleRooms = filteredRooms.slice(pageStart, pageStart + roomsPerPage);

  roomListTitle.textContent = title;
  roomCount.textContent =
    filteredRooms.length > roomsPerPage
      ? `${filteredRooms.length}개 · ${currentPage}/${pageCount}`
      : `${filteredRooms.length}개`;

  if (!getRouteRoomId() && !filteredRooms.some((room) => room.id === activeRoomId) && filteredRooms[0]) {
    activeRoomId = filteredRooms[0].id;
  }

  roomGrid.innerHTML = visibleRooms
    .map((room) => {
      const proCount = room.comments.filter((comment) => comment.side === "pro").length;
      const conCount = room.comments.filter((comment) => comment.side === "con").length;
      return `
        <button class="room-card ${room.id === activeRoomId ? "active" : ""}" data-room="${room.id}" type="button">
          <div class="room-meta">
            <span class="badge">${getCategoryLabel(room.category)}</span>
            <span class="badge source">${escapeHtml(room.source)}</span>
          </div>
          <h3>${escapeHtml(room.title)}</h3>
          <p>${escapeHtml(room.summary)}</p>
          <div class="room-stats">
            <span>Pro ${proCount}</span>
            <span>Con ${conCount}</span>
            <span>댓글 ${countComments(room)}</span>
          </div>
        </button>
      `;
    })
    .join("");

  if (!filteredRooms.length) {
    roomGrid.innerHTML = `<div class="room-card"><h3>검색 결과가 없습니다</h3><p>다른 키워드로 찾아보거나 새 주제를 추가해보세요.</p></div>`;
  }

  renderPagination(pageCount, filteredRooms.length);
}

function renderPagination(pageCount, totalRooms) {
  if (totalRooms <= roomsPerPage) {
    pagination.innerHTML = "";
    return;
  }

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  pagination.innerHTML = `
    <button class="page-button" data-page-action="prev" type="button" ${currentPage === 1 ? "disabled" : ""}>←</button>
    ${pages
      .map(
        (page) =>
          `<button class="page-button ${page === currentPage ? "active" : ""}" data-page="${page}" type="button" aria-current="${page === currentPage ? "page" : "false"}">${page}</button>`,
      )
      .join("")}
    <button class="page-button" data-page-action="next" type="button" ${currentPage === pageCount ? "disabled" : ""}>→</button>
  `;
}

function renderDebate() {
  const routeRoomId = getRouteRoomId();
  const room = rooms.find((item) => item.id === routeRoomId);

  if (!room) {
    debatePanel.innerHTML = `
      <div class="debate-empty">
        <img alt="" src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=700&q=80" />
        <div>
          <h2>토론방을 찾을 수 없습니다</h2>
          <p>목록으로 돌아가 다른 방을 선택해 주세요.</p>
          <button class="back-button" data-back type="button">목록으로</button>
        </div>
      </div>
    `;
    return;
  }

  const selected = selectedStances[room.id];
  const canComment = Boolean(selected);
  const commentsBySide = {
    pro: room.comments.filter((comment) => comment.side === "pro"),
    con: room.comments.filter((comment) => comment.side === "con"),
  };
  const sourceUrl = safeUrl(room.sourceUrl);

  debatePanel.innerHTML = `
    <div class="debate-body">
      <button class="back-button" data-back type="button">← 토론방 목록</button>
      <div class="debate-title">
        <div class="topic-source">
          <span class="badge">${getCategoryLabel(room.category)}</span>
          <span class="badge source">${escapeHtml(room.source)}</span>
          ${sourceUrl ? `<a class="badge" href="${sourceUrl}" target="_blank" rel="noreferrer">출처</a>` : ""}
        </div>
        <h2>${escapeHtml(room.title)}</h2>
        <p>${escapeHtml(room.summary)}</p>
      </div>

      <div class="stance-row" aria-label="입장 선택">
        <button class="stance-button pro ${selected === "pro" ? "active" : ""}" data-stance="pro" type="button">PRO</button>
        <button class="stance-button con ${selected === "con" ? "active" : ""}" data-stance="con" type="button">CON</button>
      </div>

      <div class="comment-sortbar" aria-label="댓글 정렬">
        <button class="${commentSortMode === "recent" ? "active" : ""}" data-comment-sort="recent" type="button">최근</button>
        <button class="${commentSortMode === "recommended" ? "active" : ""}" data-comment-sort="recommended" type="button">좋아요순</button>
      </div>

      <form class="comment-box" id="commentForm">
        <strong>${selected ? (selected === "pro" ? "PRO 의견" : "CON 의견") : "입장을 먼저 선택하세요"}</strong>
        <textarea id="commentText" ${canComment ? "" : "disabled"} maxlength="360" placeholder="${canComment ? "내 의견을 적어주세요." : "PRO 또는 CON을 선택하면 댓글을 쓸 수 있습니다."}"></textarea>
        <button type="submit" ${canComment ? "" : "disabled"}>댓글 올리기</button>
      </form>

      <div class="debate-lanes">
        ${renderLane("pro", commentsBySide.pro, room.id)}
        ${renderLane("con", commentsBySide.con, room.id)}
      </div>
    </div>
  `;
}

function renderLane(side, comments, roomId) {
  const label = side === "pro" ? "PRO" : "CON";
  const sortedComments = sortComments(comments);
  return `
    <section class="lane">
      <div class="lane-head ${side}">
        <span>${label}</span>
        <span>${sortedComments.length}</span>
      </div>
      ${sortedComments
        .map(
          (comment) => {
            const voteKey = `${roomId}:${comment.id}`;
          const activeVote = commentVotes[voteKey];
            return `
          <article class="comment">
            <p>${escapeHtml(comment.text)}</p>
            <div class="comment-tools">
              <button class="vote-button ${activeVote === "like" ? "active" : ""}" data-vote="like" data-comment="${comment.id}" type="button" aria-pressed="${activeVote === "like"}">▲ ${comment.likes}</button>
              <button class="vote-button ${activeVote === "dislike" ? "active" : ""}" data-vote="dislike" data-comment="${comment.id}" type="button" aria-pressed="${activeVote === "dislike"}">▼ ${comment.dislikes}</button>
              <button class="reply-button" data-reply-to="${comment.id}" type="button">${activeReplyTarget === comment.id ? "취소" : "답글"}</button>
            </div>
            ${renderReplies(comment.replies || [])}
            ${activeReplyTarget === comment.id ? renderReplyForm(comment.id) : ""}
          </article>
        `;
          },
        )
        .join("")}
    </section>
  `;
}

function renderReplies(replies) {
  if (!replies.length) return "";
  return `
    <div class="reply-list">
      ${replies
        .map(
          (reply) => `
            <article class="reply">
              <p>${escapeHtml(reply.text)}</p>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderReplyForm(commentId) {
  return `
    <form class="reply-form" data-reply-form="${commentId}">
      <textarea name="replyText" maxlength="240" placeholder="답글을 적어주세요." required></textarea>
      <button type="submit">답글 올리기</button>
    </form>
  `;
}

function renderAll() {
  const routeRoomId = getRouteRoomId();
  const routeRoom = rooms.find((room) => room.id === routeRoomId);
  document.body.classList.toggle("room-page", Boolean(routeRoomId));

  if (routeRoom) {
    activeRoomId = routeRoom.id;
  }

  renderCategories();
  renderSourcePills();
  renderRooms();
  renderDebate();
  persist();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  currentPage = 1;
  closeRoom();
});

roomGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-room]");
  if (!button) return;
  openRoom(button.dataset.room);
});

pagination.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page], [data-page-action]");
  if (!pageButton) return;

  const filteredRooms = getFilteredRooms();
  const pageCount = Math.max(1, Math.ceil(filteredRooms.length / roomsPerPage));

  if (pageButton.dataset.pageAction === "prev") {
    currentPage = Math.max(1, currentPage - 1);
  } else if (pageButton.dataset.pageAction === "next") {
    currentPage = Math.min(pageCount, currentPage + 1);
  } else {
    currentPage = Number(pageButton.dataset.page);
  }

  renderAll();
});

debatePanel.addEventListener("click", (event) => {
  const backButton = event.target.closest("[data-back]");
  const stanceButton = event.target.closest("[data-stance]");
  const voteButton = event.target.closest("[data-vote]");
  const replyButton = event.target.closest("[data-reply-to]");
  const sortButton = event.target.closest("[data-comment-sort]");

  if (backButton) {
    closeRoom();
    return;
  }

  if (stanceButton) {
    selectedStances[activeRoomId] = stanceButton.dataset.stance;
    renderAll();
  }

  if (voteButton) {
    const room = rooms.find((item) => item.id === activeRoomId);
    const comment = room?.comments.find((item) => item.id === voteButton.dataset.comment);
    if (!comment) return;
    const nextVote = voteButton.dataset.vote;
    const voteKey = `${room.id}:${comment.id}`;
    const previousVote = commentVotes[voteKey];

    if (previousVote === "like") comment.likes = Math.max(0, comment.likes - 1);
    if (previousVote === "dislike") comment.dislikes = Math.max(0, comment.dislikes - 1);

    if (previousVote === nextVote) {
      delete commentVotes[voteKey];
    } else {
      if (nextVote === "like") comment.likes += 1;
      if (nextVote === "dislike") comment.dislikes += 1;
      commentVotes[voteKey] = nextVote;
    }

    renderAll();
  }

  if (replyButton) {
    activeReplyTarget = activeReplyTarget === replyButton.dataset.replyTo ? "" : replyButton.dataset.replyTo;
    renderAll();
  }

  if (sortButton) {
    commentSortMode = sortButton.dataset.commentSort;
    renderAll();
  }
});

debatePanel.addEventListener("submit", (event) => {
  event.preventDefault();
  const replyForm = event.target.closest("[data-reply-form]");

  if (replyForm) {
    const text = replyForm.elements.replyText.value.trim();
    const commentId = replyForm.dataset.replyForm;
    const room = rooms.find((item) => item.id === activeRoomId);
    const comment = room?.comments.find((item) => item.id === commentId);
    if (!text || !comment) return;

    comment.replies = comment.replies || [];
    comment.replies.push({
      id: `reply-${Date.now()}`,
      text,
    });
    activeReplyTarget = "";
    renderAll();
    return;
  }

  if (event.target.id !== "commentForm") return;

  const text = document.querySelector("#commentText").value.trim();
  const side = selectedStances[activeRoomId];
  if (!text || !side) return;

  const room = rooms.find((item) => item.id === activeRoomId);
  room.comments.unshift({
    id: `comment-${Date.now()}`,
    createdAt: Date.now(),
    side,
    text,
    likes: 0,
    dislikes: 0,
    replies: [],
  });
  renderAll();
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  currentPage = 1;
  if (getRouteRoomId()) {
    window.location.hash = "";
  }
  renderAll();
});

document.querySelector("#openComposer").addEventListener("click", () => {
  composerDialog.showModal();
});

composerForm.addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();

  const newRoom = {
    id: `room-${Date.now()}`,
    title: document.querySelector("#topicTitle").value.trim(),
    category: document.querySelector("#topicCategory").value,
    source: "User",
    sourceUrl: document.querySelector("#topicSource").value.trim(),
    summary: document.querySelector("#topicSummary").value.trim(),
    comments: [],
  };

  rooms.unshift(newRoom);
  activeCategory = newRoom.category;
  activeRoomId = newRoom.id;
  selectedStances[newRoom.id] = "pro";
  composerForm.reset();
  composerDialog.close();
  openRoom(newRoom.id);
});

window.addEventListener("hashchange", renderAll);

renderAll();
