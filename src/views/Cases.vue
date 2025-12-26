<template>
  <div class="page">
    <div class="container">
      <div class="header">
        <div>
          <h1>Cases</h1>
          <p>Demo view — shows sample cases for presentation.</p>
        </div>

        <button class="btnPrimary" @click="openCreate = true">
          + Create Case
        </button>
      </div>

      <div class="grid">
        <div class="card">
          <h2>My Cases</h2>

          <div class="filters">
            <input class="input" v-model="q" placeholder="Search cases..." />
            <select class="select" v-model="status">
              <option value="">All status</option>
              <option>Submitted</option>
              <option>In Review</option>
              <option>Resolved</option>
            </select>
          </div>

          <div class="list">
            <button
              v-for="c in filteredCases"
              :key="c.case_id"
              class="row"
              :class="{ active: selected?.case_id === c.case_id }"
              @click="selected = c"
            >
              <div class="rowLeft">
                <div class="titleLine">
                  <span class="title">{{ c.title }}</span>
                  <span class="chip" :class="chipClass(c.status)">{{ c.status }}</span>
                </div>
                <div class="meta">
                  <span>Case #{{ c.case_id }}</span>
                  <span>•</span>
                  <span>{{ c.created_at }}</span>
                  <span>•</span>
                  <span>Lawyer: {{ c.lawyer }}</span>
                </div>
              </div>
              <span class="arrow">→</span>
            </button>

            <div v-if="filteredCases.length === 0" class="empty">
              No cases match your search.
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Case Details</h2>

          <div v-if="!selected" class="emptyBig">
            Select a case from the left to view details.
          </div>

          <div v-else class="details">
            <div class="detailsTop">
              <div>
                <div class="detailsTitle">{{ selected.title }}</div>
                <div class="meta">
                  <span>Case #{{ selected.case_id }}</span>
                  <span>•</span>
                  <span>{{ selected.created_at }}</span>
                </div>
              </div>
              <span class="chip" :class="chipClass(selected.status)">{{ selected.status }}</span>
            </div>

            <div class="section">
              <div class="sectionTitle">Description</div>
              <div class="sectionBody">{{ selected.description }}</div>
            </div>

            <div class="section">
              <div class="sectionTitle">Next Steps (Demo)</div>
              <ul class="bullets">
                <li>Review documents uploaded by client</li>
                <li>Schedule appointment with assigned lawyer</li>
                <li>Exchange messages for clarification</li>
              </ul>
            </div>

            <div class="actions">
              <button class="btnGhost" @click="toast('Document upload is demo-only')">
                Upload Document
              </button>
              <button class="btnGhost" @click="toast('Messaging is demo-only')">
                Message Lawyer
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Create modal (demo) -->
      <div v-if="openCreate" class="modalBackdrop" @click.self="openCreate = false">
        <div class="modal">
          <div class="modalHeader">
            <div>
              <div class="modalTitle">Create New Case</div>
              <div class="modalSub">Demo form — does not save to DB.</div>
            </div>
            <button class="x" @click="openCreate = false">✕</button>
          </div>

          <div class="form">
            <label class="label">Title</label>
            <input class="input" v-model="newCase.title" placeholder="e.g., Contract dispute" />

            <label class="label">Description</label>
            <textarea class="textarea" v-model="newCase.description" placeholder="Explain your case..."></textarea>

            <label class="label">Assign Lawyer (demo)</label>
            <select class="select" v-model="newCase.lawyer">
              <option>Harvey Specter</option>
              <option>Jessica Pearson</option>
              <option>Mike Ross</option>
            </select>

            <div class="formActions">
              <button class="btnGhost" @click="openCreate = false">Cancel</button>
              <button class="btnPrimary" @click="createDemoCase">Create (Demo)</button>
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
  name: "Cases",
  data() {
    return {
      q: "",
      status: "",
      openCreate: false,
      toastMsg: "",
      selected: null,
      cases: [
        {
          case_id: 1,
          title: "Contract Dispute",
          description: "Client needs help with a breach of contract. Review terms and propose settlement.",
          status: "Submitted",
          lawyer: "Harvey Specter",
          created_at: "2025-12-25",
        },
        {
          case_id: 2,
          title: "Landlord/Tenant Issue",
          description: "Tenant claims unlawful rent increase and wants legal guidance.",
          status: "In Review",
          lawyer: "Jessica Pearson",
          created_at: "2025-12-24",
        },
        {
          case_id: 3,
          title: "Company Registration",
          description: "Need assistance for registering a new business and compliance documents.",
          status: "Resolved",
          lawyer: "Mike Ross",
          created_at: "2025-12-20",
        },
      ],
      newCase: {
        title: "",
        description: "",
        lawyer: "Harvey Specter",
      },
    };
  },
  computed: {
    filteredCases() {
      const q = this.q.trim().toLowerCase();
      return this.cases.filter((c) => {
        const matchesQ =
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          String(c.case_id).includes(q);
        const matchesStatus = !this.status || c.status === this.status;
        return matchesQ && matchesStatus;
      });
    },
  },
  methods: {
    chipClass(status) {
      if (status === "Submitted") return "chipSubmitted";
      if (status === "In Review") return "chipReview";
      if (status === "Resolved") return "chipResolved";
      return "chipDefault";
    },
    toast(msg) {
      this.toastMsg = msg;
      setTimeout(() => (this.toastMsg = ""), 2000);
    },
    createDemoCase() {
      if (!this.newCase.title.trim() || !this.newCase.description.trim()) {
        this.toast("Please fill title and description");
        return;
      }
      const nextId = Math.max(...this.cases.map((c) => c.case_id)) + 1;
      const created = {
        case_id: nextId,
        title: this.newCase.title.trim(),
        description: this.newCase.description.trim(),
        status: "Submitted",
        lawyer: this.newCase.lawyer,
        created_at: new Date().toISOString().slice(0, 10),
      };
      this.cases.unshift(created);
      this.selected = created;
      this.newCase.title = "";
      this.newCase.description = "";
      this.newCase.lawyer = "Harvey Specter";
      this.openCreate = false;
      this.toast("Case created (demo)");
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

.container {
  max-width: 1100px;
  margin: 0 auto;
}

.header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 18px;
}

h1 {
  margin: 0;
  font-size: 34px;
  letter-spacing: 0.2px;
}

p {
  margin: 6px 0 0;
  color: rgba(233, 238, 252, 0.7);
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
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

.card h2 {
  margin: 0 0 12px;
  font-size: 18px;
}

.filters {
  display: grid;
  grid-template-columns: 1fr 180px;
  gap: 10px;
  margin-bottom: 12px;
}

.input, .select, .textarea {
  width: 100%;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(10, 14, 22, 0.7);
  color: #e9eefc;
  padding: 12px 12px;
  outline: none;
}

.textarea {
  min-height: 110px;
  resize: vertical;
}

.list {
  display: grid;
  gap: 10px;
}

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

.row:hover {
  border-color: rgba(255, 208, 100, 0.35);
}

.row.active {
  border-color: rgba(255, 208, 100, 0.65);
  box-shadow: 0 0 0 3px rgba(255, 208, 100, 0.10);
}

.rowLeft {
  display: grid;
  gap: 6px;
}

.titleLine {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.title {
  font-weight: 700;
}

.meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  color: rgba(233, 238, 252, 0.65);
  font-size: 13px;
}

.arrow {
  opacity: 0.7;
  font-size: 18px;
}

.chip {
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.chipSubmitted { background: rgba(255, 208, 100, 0.14); border-color: rgba(255, 208, 100, 0.35); }
.chipReview { background: rgba(120, 180, 255, 0.14); border-color: rgba(120, 180, 255, 0.35); }
.chipResolved { background: rgba(120, 255, 180, 0.14); border-color: rgba(120, 255, 180, 0.35); }
.chipDefault { background: rgba(255, 255, 255, 0.06); }

.details {
  display: grid;
  gap: 14px;
}

.detailsTop {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.detailsTitle {
  font-size: 22px;
  font-weight: 800;
}

.sectionTitle {
  font-weight: 700;
  margin-bottom: 6px;
}

.sectionBody {
  color: rgba(233, 238, 252, 0.8);
  line-height: 1.45;
}

.bullets {
  margin: 0;
  padding-left: 18px;
  color: rgba(233, 238, 252, 0.8);
}

.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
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
  padding: 12px 14px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.06);
  color: #e9eefc;
}

.empty {
  padding: 14px;
  text-align: center;
  color: rgba(233, 238, 252, 0.65);
}

.emptyBig {
  padding: 40px 14px;
  text-align: center;
  color: rgba(233, 238, 252, 0.65);
}

.modalBackdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 50;
}

.modal {
  width: min(560px, 100%);
  background: rgba(15, 20, 30, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 18px;
  padding: 16px;
  backdrop-filter: blur(12px);
  box-shadow: 0 20px 70px rgba(0,0,0,0.5);
}

.modalHeader {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
}

.modalTitle {
  font-weight: 900;
  font-size: 18px;
}

.modalSub {
  margin-top: 4px;
  color: rgba(233, 238, 252, 0.65);
  font-size: 13px;
}

.x {
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #e9eefc;
  border-radius: 10px;
  cursor: pointer;
  padding: 8px 10px;
}

.form {
  display: grid;
  gap: 10px;
}

.label {
  margin-top: 6px;
  color: rgba(233, 238, 252, 0.75);
  font-size: 13px;
}

.formActions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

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
}
</style>
