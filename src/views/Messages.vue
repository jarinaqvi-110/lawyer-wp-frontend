<template>
  <div class="page">
    <div class="container">
      <div class="header">
        <div>
          <h1>Messages</h1>
          <p>Demo messaging — shows sample conversations for presentation.</p>
        </div>
      </div>

      <div class="grid">
        <!-- left list -->
        <div class="card">
          <h2>Conversations</h2>

          <input class="input" v-model="q" placeholder="Search by name/case..." />

          <div class="list">
            <button
              v-for="c in filteredChats"
              :key="c.id"
              class="row"
              :class="{ active: activeChat?.id === c.id }"
              @click="activeChat = c"
            >
              <div class="rowLeft">
                <div class="nameLine">
                  <span class="name">{{ c.name }}</span>
                  <span class="chip">{{ c.case }}</span>
                </div>
                <div class="preview">{{ c.last }}</div>
              </div>
              <span class="time">{{ c.time }}</span>
            </button>

            <div v-if="filteredChats.length === 0" class="empty">
              No conversations found.
            </div>
          </div>
        </div>

        <!-- right chat -->
        <div class="card">
          <div v-if="!activeChat" class="emptyBig">
            Select a conversation to view messages.
          </div>

          <div v-else class="chat">
            <div class="chatHeader">
              <div>
                <div class="chatName">{{ activeChat.name }}</div>
                <div class="chatMeta">{{ activeChat.case }}</div>
              </div>
              <button class="btnGhost" @click="toast('This is demo only')">Export</button>
            </div>

            <div class="chatBody">
              <div
                v-for="m in activeChat.messages"
                :key="m.id"
                class="bubble"
                :class="m.from === 'me' ? 'me' : 'them'"
              >
                <div class="bubbleText">{{ m.text }}</div>
                <div class="bubbleTime">{{ m.time }}</div>
              </div>
            </div>

            <div class="chatInput">
              <input
                class="input"
                v-model="draft"
                placeholder="Type a message (demo)..."
                @keydown.enter="sendDemo"
              />
              <button class="btnPrimary" @click="sendDemo">Send</button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Messages",
  data() {
    return {
      q: "",
      draft: "",
      toastMsg: "",
      activeChat: null,
      chats: [
        {
          id: 1,
          name: "Harvey Specter (Lawyer)",
          case: "Case #1 — Contract Dispute",
          last: "Please upload the contract documents.",
          time: "Today",
          messages: [
            { id: 1, from: "them", text: "Hi, I reviewed your case summary.", time: "09:10" },
            { id: 2, from: "me", text: "Great, what should I do next?", time: "09:12" },
            { id: 3, from: "them", text: "Please upload the contract documents.", time: "09:14" },
          ],
        },
        {
          id: 2,
          name: "Jessica Pearson (Lawyer)",
          case: "Case #2 — Landlord/Tenant",
          last: "We can schedule an appointment tomorrow.",
          time: "Yesterday",
          messages: [
            { id: 1, from: "me", text: "Is this rent increase legal?", time: "18:20" },
            { id: 2, from: "them", text: "Send the rental agreement and notice letter.", time: "18:30" },
            { id: 3, from: "them", text: "We can schedule an appointment tomorrow.", time: "18:34" },
          ],
        },
      ],
    };
  },
  computed: {
    filteredChats() {
      const q = this.q.trim().toLowerCase();
      return this.chats.filter((c) => {
        if (!q) return true;
        return (c.name + " " + c.case).toLowerCase().includes(q);
      });
    },
  },
  mounted() {
    this.activeChat = this.chats[0] || null;
  },
  methods: {
    toast(msg) {
      this.toastMsg = msg;
      setTimeout(() => (this.toastMsg = ""), 2000);
    },
    sendDemo() {
      const text = this.draft.trim();
      if (!text || !this.activeChat) return;

      this.activeChat.messages.push({
        id: Date.now(),
        from: "me",
        text,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });

      this.activeChat.last = text;
      this.activeChat.time = "Now";
      this.draft = "";

      // auto demo reply
      setTimeout(() => {
        this.activeChat.messages.push({
          id: Date.now() + 1,
          from: "them",
          text: "Noted. This is a demo conversation for the project.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        });
        this.activeChat.last = "Noted. This is a demo conversation for the project.";
      }, 700);
    },
  },
};
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: radial-gradient(1200px 600px at 50% -10%, rgba(255, 208, 100, 0.18), transparent 60%),
    linear-gradient(180deg, #070a10, #0b1220);
  color: #e9eefc;
  padding: 28px 16px;
}

.container { max-width: 1100px; margin: 0 auto; }

.header { margin-bottom: 18px; }

h1 { margin: 0; font-size: 34px; }
p { margin: 6px 0 0; color: rgba(233, 238, 252, 0.7); }

.grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 16px;
}

.card {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(10px);
}

.card h2 { margin: 0 0 12px; font-size: 18px; }

.input {
  width: 100%;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(10, 14, 22, 0.7);
  color: #e9eefc;
  padding: 12px 12px;
  outline: none;
}

.list { display: grid; gap: 10px; margin-top: 12px; }

.row {
  width: 100%;
  text-align: left;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(255, 255, 255, 0.04);
  padding: 12px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: #e9eefc;
}

.row:hover { border-color: rgba(255, 208, 100, 0.35); }
.row.active { border-color: rgba(255, 208, 100, 0.65); box-shadow: 0 0 0 3px rgba(255, 208, 100, 0.10); }

.rowLeft { display: grid; gap: 6px; }

.nameLine {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.name { font-weight: 800; }
.preview { color: rgba(233, 238, 252, 0.7); font-size: 13px; }

.time { color: rgba(233, 238, 252, 0.6); font-size: 12px; padding-top: 2px; }

.chip {
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 208, 100, 0.12);
}

.chat { display: grid; gap: 12px; height: 610px; }

.chatHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.chatName { font-weight: 900; font-size: 18px; }
.chatMeta { color: rgba(233, 238, 252, 0.65); font-size: 13px; margin-top: 4px; }

.chatBody {
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(0, 0, 0, 0.12);
  padding: 12px;
  overflow: auto;
  display: grid;
  gap: 10px;
  flex: 1;
}

.bubble {
  max-width: 75%;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.10);
}

.bubble.me {
  justify-self: end;
  background: rgba(255, 208, 100, 0.12);
  border-color: rgba(255, 208, 100, 0.25);
}

.bubble.them {
  justify-self: start;
  background: rgba(255, 255, 255, 0.06);
}

.bubbleText { line-height: 1.35; }
.bubbleTime { margin-top: 6px; font-size: 11px; color: rgba(233, 238, 252, 0.6); }

.chatInput {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 10px;
  align-items: center;
}

.btnPrimary {
  border: none;
  cursor: pointer;
  border-radius: 12px;
  padding: 12px 14px;
  font-weight: 800;
  background: linear-gradient(90deg, #ffcf6b, #f0b84b);
  color: #1b1407;
}

.btnGhost {
  border: 1px solid rgba(255, 255, 255, 0.16);
  cursor: pointer;
  border-radius: 12px;
  padding: 10px 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.06);
  color: #e9eefc;
}

.empty { padding: 14px; text-align: center; color: rgba(233, 238, 252, 0.65); }
.emptyBig { padding: 40px 14px; text-align: center; color: rgba(233, 238, 252, 0.65); }

.toast {
  position: fixed;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(15, 20, 30, 0.92);
  border: 1px solid rgba(255, 208, 100, 0.25);
  color: #e9eefc;
  z-index: 60;
}

@media (max-width: 900px) {
  .grid { grid-template-columns: 1fr; }
  .chat { height: auto; }
}
</style>
