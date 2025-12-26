<template>
  <div class="page">
    <!-- Top Bar -->
    <header class="topbar">
      <div class="brand" @click="$router.push('/lawyer-dashboard')" role="button" tabindex="0">
        <div class="logo">DLF</div>
        <div>
          <div class="brandName">Digital Law Firm</div>
          <div class="brandTag">Lawyer • Messages</div>
        </div>
      </div>

      <nav class="nav">
        <router-link class="navLink" to="/lawyer-dashboard">Dashboard</router-link>
        <router-link class="navLink" to="/lawyer-cases">My Cases</router-link>
        <router-link class="navLink active" to="/lawyer-messages">Messages</router-link>
        <router-link class="navLink" to="/lawyer-appointments">Appointments</router-link>
        <button class="btnGhost" @click="$router.push('/lawyer-dashboard')">Back</button>
      </nav>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="heroOverlay"></div>
      <div class="heroContent">
        <div class="badge">💬 Lawyer Messages</div>
        <h1>Client <span class="gold">Chats</span>.</h1>
        <p>Communicate with clients securely and keep case discussions in one place. (UI-only demo)</p>

        <div class="heroActions">
          <button class="btnGold" @click="toast('New chat (UI) ✅')">+ New Chat</button>
          <button class="btnGhost" @click="toast('Search coming soon ✅')">Search</button>
        </div>
      </div>
    </section>

    <!-- Main -->
    <main class="container">
      <div class="grid">
        <!-- Left: Chat list -->
        <section class="card">
          <div class="cardHead">
            <h2>Inbox</h2>
            <span class="pill">{{ chats.length }} chats</span>
          </div>

          <div class="chatList">
            <button
              class="chatItem"
              v-for="c in chats"
              :key="c.id"
              :class="{ active: c.id === activeChatId }"
              @click="activeChatId = c.id"
            >
              <div class="avatar">{{ c.avatar }}</div>
              <div class="chatMid">
                <div class="chatTop">
                  <div class="chatName">{{ c.name }}</div>
                  <div class="chatTime muted">{{ c.lastTime }}</div>
                </div>
                <div class="chatPreview muted">{{ c.lastMsg }}</div>
              </div>

              <span v-if="c.unread > 0" class="badgeDot">{{ c.unread }}</span>
            </button>
          </div>
        </section>

        <!-- Right: Chat window -->
        <section class="card">
          <div class="cardHead">
            <div>
              <h2 class="noMargin">{{ activeChat?.name || "Select a chat" }}</h2>
              <div class="muted smallText">
                {{ activeChat ? `Case: ${activeChat.caseTitle}` : "Choose a conversation from the left." }}
              </div>
            </div>
            <span class="pill goldPill">UI Demo</span>
          </div>

          <div class="chatWindow">
            <div v-if="!activeChat" class="empty">
              No chat selected.
            </div>

            <div v-else class="bubbleWrap">
              <div
                class="bubbleRow"
                v-for="m in activeChat.messages"
                :key="m.id"
                :class="m.from === 'lawyer' ? 'right' : 'left'"
              >
                <div class="bubble" :class="m.from === 'lawyer' ? 'bLawyer' : 'bClient'">
                  <div class="bubbleText">{{ m.text }}</div>
                  <div class="bubbleMeta muted">{{ m.time }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="composer">
            <input
              class="input"
              v-model="draft"
              :disabled="!activeChat"
              placeholder="Type a message..."
              @keydown.enter.prevent="send()"
            />
            <button class="btnGold" :disabled="!activeChat || !draft.trim()" @click="send()">Send</button>
          </div>

          <div class="hint muted">
            Tip: Press <b>Enter</b> to send (UI only).
          </div>
        </section>
      </div>

      <!-- Bottom: Info -->
      <section class="card wide">
        <div class="cardHead">
          <h2>Message Guidelines</h2>
          <span class="pill">Best practices</span>
        </div>

        <div class="activity">
          <div class="activityRow">
            <span class="dot ok"></span>
            <div class="activityText">Keep conversations professional and case-focused.</div>
            <div class="activityTime">✓</div>
          </div>
          <div class="activityRow">
            <span class="dot warn"></span>
            <div class="activityText">Avoid sharing sensitive documents in chat; use upload feature.</div>
            <div class="activityTime">⚠️</div>
          </div>
          <div class="activityRow">
            <span class="dot idle"></span>
            <div class="activityText">Summarize decisions & next steps after each discussion.</div>
            <div class="activityTime">📝</div>
          </div>
        </div>
      </section>
    </main>

    <!-- Toast -->
    <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
  </div>
</template>

<script>
export default {
  name: "LawyerMessages",
  data() {
    return {
      toastMsg: "",
      activeChatId: 1,
      draft: "",
      chats: [
        {
          id: 1,
          name: "Jari Abbas",
          avatar: "JA",
          caseTitle: "Contract Dispute • #1021",
          lastMsg: "Thanks, I will upload the documents today.",
          lastTime: "2h",
          unread: 1,
          messages: [
            { id: 1, from: "client", text: "Hello lawyer, I need help with my contract.", time: "10:12" },
            { id: 2, from: "lawyer", text: "Sure — please share the contract and key points.", time: "10:15" },
            { id: 3, from: "client", text: "Thanks, I will upload the documents today.", time: "10:18" },
          ],
        },
        {
          id: 2,
          name: "Test Client",
          avatar: "TC",
          caseTitle: "Employment Issue • #1022",
          lastMsg: "Can we schedule a call tomorrow?",
          lastTime: "1d",
          unread: 0,
          messages: [
            { id: 1, from: "client", text: "Can we schedule a call tomorrow?", time: "14:05" },
            { id: 2, from: "lawyer", text: "Yes — I’m available after 5 PM.", time: "14:10" },
          ],
        },
        {
          id: 3,
          name: "Client X",
          avatar: "CX",
          caseTitle: "Property Matter • #1023",
          lastMsg: "Understood, thank you.",
          lastTime: "3d",
          unread: 0,
          messages: [
            { id: 1, from: "client", text: "What are the next steps?", time: "09:22" },
            { id: 2, from: "lawyer", text: "We will file the request and wait for the response.", time: "09:30" },
            { id: 3, from: "client", text: "Understood, thank you.", time: "09:31" },
          ],
        },
      ],
    };
  },
  computed: {
    activeChat() {
      return this.chats.find((c) => c.id === this.activeChatId) || null;
    },
  },
  methods: {
    toast(msg) {
      this.toastMsg = msg;
      window.clearTimeout(this._t);
      this._t = window.setTimeout(() => (this.toastMsg = ""), 1600);
    },
    send() {
      if (!this.activeChat || !this.draft.trim()) return;

      this.activeChat.messages.push({
        id: Date.now(),
        from: "lawyer",
        text: this.draft.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });

      // Update preview
      this.activeChat.lastMsg = this.draft.trim();
      this.activeChat.lastTime = "now";
      this.draft = "";
      this.toast("Message sent");
    },
  },
};
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #060a12;
  color: #f4f6fb;
}


.topbar {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 22px;
  background: rgba(10, 14, 24, 0.78);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
}
.brand {
  display: flex;
  gap: 10px;
  align-items: center;
  cursor: pointer;
}
.logo {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 900;
  background: linear-gradient(135deg, #f3d37a, #d9a94f);
  color: #1b1f2a;
}
.brandName {
  font-weight: 900;
}
.brandTag {
  font-size: 12px;
  opacity: 0.7;
}
.nav {
  display: flex;
  gap: 14px;
  align-items: center;
}
.navLink {
  color: rgba(244, 246, 251, 0.82);
  text-decoration: none;
  font-weight: 600;
  font-size: 13px;
  padding: 8px 10px;
  border-radius: 10px;
}
.navLink:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #f3d37a;
}
.navLink.active {
  background: rgba(243, 211, 122, 0.12);
  border: 1px solid rgba(243, 211, 122, 0.25);
  color: #f3d37a;
}

.btnGold {
  padding: 12px 14px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 900;
  color: #1b1f2a;
  background: linear-gradient(90deg, #f3d37a, #d9a94f);
}
.btnGold:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btnGhost {
  padding: 10px 12px;
  border-radius: 12px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(244, 246, 251, 0.9);
  font-weight: 700;
}


.hero {
  position: relative;
  height: 260px;
  display: flex;
  align-items: flex-end;
  padding: 28px 22px;
  background:
    linear-gradient(rgba(6, 10, 18, 0.25), rgba(6, 10, 18, 0.95)),
    url("@/assets/harvey.png") no-repeat center / cover;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.heroOverlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(800px 300px at 20% 20%, rgba(243, 211, 122, 0.22), transparent 60%);
}
.heroContent {
  position: relative;
  max-width: 900px;
}
.badge {
  display: inline-block;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  font-size: 12px;
  margin-bottom: 10px;
}
.hero h1 {
  margin: 0;
  font-size: 34px;
}
.gold {
  color: #f3d37a;
}
.hero p {
  margin: 10px 0 0;
  opacity: 0.82;
}
.heroActions {
  margin-top: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}


.container {
  width: min(1100px, 92vw);
  margin: 0 auto;
  padding: 18px 0 60px;
}
.grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 18px;
}
@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .nav {
    display: none;
  }
}

/* Card */
.card {
  background: rgba(20, 26, 38, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  padding: 18px;
  backdrop-filter: blur(10px);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.35);
}
.wide {
  margin-top: 18px;
}
.cardHead {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.noMargin {
  margin: 0;
}
.pill {
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  opacity: 0.9;
}
.goldPill {
  border-color: rgba(243, 211, 122, 0.45);
  background: rgba(243, 211, 122, 0.12);
  color: #f3d37a;
  font-weight: 800;
}

.muted {
  opacity: 0.75;
}
.smallText {
  font-size: 12px;
  margin-top: 4px;
}


.chatList {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}
.chatItem {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 14px;
  cursor: pointer;
  background: rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #f4f6fb;
  text-align: left;
}
.chatItem:hover {
  transform: translateY(-1px);
  border-color: rgba(243, 211, 122, 0.35);
  transition: 0.15s;
}
.chatItem.active {
  border-color: rgba(243, 211, 122, 0.55);
  background: rgba(243, 211, 122, 0.08);
}
.avatar {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 900;
  background: rgba(243, 211, 122, 0.12);
  border: 1px solid rgba(243, 211, 122, 0.25);
}
.chatTop {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.chatName {
  font-weight: 900;
  font-size: 13px;
}
.chatPreview {
  margin-top: 2px;
  font-size: 12px;
}
.badgeDot {
  font-size: 12px;
  font-weight: 900;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(243, 211, 122, 0.9);
  color: #1b1f2a;
}

.chatWindow {
  margin-top: 12px;
  height: 320px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: auto;
  padding: 12px;
}
.empty {
  opacity: 0.75;
  padding: 14px;
  border: 1px dashed rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  text-align: center;
}
.bubbleWrap {
  display: grid;
  gap: 10px;
}
.bubbleRow {
  display: flex;
}
.bubbleRow.left {
  justify-content: flex-start;
}
.bubbleRow.right {
  justify-content: flex-end;
}
.bubble {
  max-width: 78%;
  border-radius: 14px;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.10);
}
.bClient {
  background: rgba(255, 255, 255, 0.06);
}
.bLawyer {
  background: rgba(243, 211, 122, 0.12);
  border-color: rgba(243, 211, 122, 0.25);
}
.bubbleText {
  font-size: 13px;
  line-height: 1.4;
}
.bubbleMeta {
  margin-top: 6px;
  font-size: 11px;
}


.composer {
  margin-top: 12px;
  display: flex;
  gap: 10px;
}
.input {
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #f4f6fb;
  outline: none;
}
.input:focus {
  border-color: rgba(243, 211, 122, 0.35);
  box-shadow: 0 0 0 3px rgba(243, 211, 122, 0.12);
}
.hint {
  margin-top: 10px;
  font-size: 12px;
}


.activity {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}
.activityRow {
  display: grid;
  grid-template-columns: 10px 1fr 40px;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}
.dot.ok { background: #2fe3a5; }
.dot.warn { background: #f3d37a; }
.dot.idle { background: rgba(244, 246, 251, 0.45); }


.toast {
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(20, 26, 38, 0.92);
  border: 1px solid rgba(243, 211, 122, 0.25);
  color: rgba(244, 246, 251, 0.95);
  font-weight: 700;
  font-size: 13px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.45);
  z-index: 30;
}
</style>
