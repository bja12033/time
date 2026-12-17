// TEMPORARY feedback board (not part of the site design).
// To remove it completely: delete feedback.js, feedback.css and the two tagged lines in index.html.
// Comments are stored in Firebase Firestore. Fill in firebaseConfig below (see FEEDBACK-SETUP.md).
const firebaseConfig = {
  apiKey: "AIzaSyCP7-yHZoQasNxQjlsE5aTkH_zUuijg_f4",
  authDomain: "fifty-years-of-feeling.firebaseapp.com",
  projectId: "fifty-years-of-feeling",
  appId: "1:527295239374:web:7e38a9cee219f2b81e2c9f"
};
const COLLECTION = "feedback";
const MAX_NAME = 20, MAX_MESSAGE = 500, COOLDOWN_MS = 30000;
const configured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const board = document.createElement("section");
board.id = "feedback-board";
board.hidden = true;
board.setAttribute("aria-label", "의견 남기기");
board.innerHTML = `
  <div class="fb-inner">
    <h2 class="fb-title">의견 남기기</h2>
    <p class="fb-lead">이 사이트를 보고 느낀 점을 자유롭게 남겨 주세요.</p>
    <form class="fb-form" autocomplete="off">
      <input class="fb-name" type="text" maxlength="${MAX_NAME}" placeholder="이름 (선택)" aria-label="이름 (선택)">
      <textarea class="fb-message" maxlength="${MAX_MESSAGE}" rows="4" placeholder="의견을 입력해 주세요" aria-label="의견" required></textarea>
      <input class="fb-trap" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="fb-row"><span class="fb-count">0 / ${MAX_MESSAGE}</span><button class="fb-submit" type="submit">남기기</button></div>
      <p class="fb-status" role="status"></p>
    </form>
    <ul class="fb-list"></ul>
    ${configured ? "" : '<p class="fb-note">Firebase 설정 전이라 이 브라우저에만 저장됩니다.</p>'}
  </div>`;
document.body.append(board);

const form = board.querySelector(".fb-form"), list = board.querySelector(".fb-list");
const nameInput = board.querySelector(".fb-name"), messageInput = board.querySelector(".fb-message");
const status = board.querySelector(".fb-status"), count = board.querySelector(".fb-count"), submit = board.querySelector(".fb-submit");
const say = text => { status.textContent = text; };
messageInput.addEventListener("input", () => { count.textContent = messageInput.value.length + " / " + MAX_MESSAGE; });

// Show the board only after the capsule has been opened (hide while the soil intro is on screen).
const hero = document.getElementById("hero");
const syncVisibility = () => { board.hidden = !hero.hidden; };
new MutationObserver(syncVisibility).observe(hero, { attributes: true, attributeFilter: ["hidden"] });
syncVisibility();

function render(items) {
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("li");
    empty.className = "fb-empty";
    empty.textContent = "아직 남겨진 의견이 없어요. 첫 의견을 남겨 주세요.";
    list.append(empty);
    return;
  }
  for (const item of items) {
    const li = document.createElement("li"), who = document.createElement("p"), text = document.createElement("p");
    li.className = "fb-item"; who.className = "fb-who"; text.className = "fb-text";
    const date = item.createdAt ? new Date(item.createdAt) : null;
    who.textContent = (item.name || "익명") + (date ? " · " + date.toLocaleDateString("ko-KR") : "");
    text.textContent = item.message;
    li.append(who, text); list.append(li);
  }
}

let store;
if (configured) {
  const base = "https://www.gstatic.com/firebasejs/10.12.2/";
  const [{ initializeApp }, fs] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-firestore.js")]);
  const db = fs.getFirestore(initializeApp(firebaseConfig));
  const col = fs.collection(db, COLLECTION);
  store = {
    add: (name, message) => fs.addDoc(col, { name, message, createdAt: fs.serverTimestamp() }),
    watch: cb => fs.onSnapshot(fs.query(col, fs.orderBy("createdAt", "desc"), fs.limit(50)), snap => cb(snap.docs.map(d => {
      const v = d.data(); return { name: v.name, message: v.message, createdAt: v.createdAt?.toMillis?.() ?? Date.now() };
    })), () => say("의견을 불러오지 못했어요."))
  };
} else {
  const key = "feedback-board-local";
  const read = () => { try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; } };
  const listeners = new Set();
  store = {
    add: async (name, message) => { localStorage.setItem(key, JSON.stringify([{ name, message, createdAt: Date.now() }, ...read()].slice(0, 50))); listeners.forEach(cb => cb(read())); },
    watch: cb => { listeners.add(cb); cb(read()); }
  };
}
store.watch(render);

form.addEventListener("submit", async e => {
  e.preventDefault();
  if (form.website?.value) return; // honeypot: bots fill hidden fields
  const message = messageInput.value.trim(), name = nameInput.value.trim().slice(0, MAX_NAME);
  if (!message) return say("의견을 입력해 주세요.");
  const last = Number(localStorage.getItem("feedback-board-last") || 0);
  if (Date.now() - last < COOLDOWN_MS) return say("잠시 후 다시 남겨 주세요.");
  submit.disabled = true; say("보내는 중…");
  try {
    await store.add(name, message.slice(0, MAX_MESSAGE));
    localStorage.setItem("feedback-board-last", String(Date.now()));
    form.reset(); count.textContent = "0 / " + MAX_MESSAGE; say("의견이 등록됐어요. 고맙습니다!");
  } catch { say("등록하지 못했어요. 잠시 후 다시 시도해 주세요."); }
  submit.disabled = false;
});
