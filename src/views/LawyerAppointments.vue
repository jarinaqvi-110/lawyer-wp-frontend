<template>
  <div class="page">
    <!-- Top Bar -->
    <header class="topbar">
      <div class="brand" @click="$router.push('/lawyer-dashboard')" role="button" tabindex="0">
        <div class="logo">DLF</div>
        <div>
          <div class="brandName">Digital Law Firm</div>
          <div class="brandTag">Lawyer • Appointments</div>
        </div>
      </div>

      <nav class="nav">
        <router-link class="navLink" to="/lawyer-dashboard">Dashboard</router-link>
        <router-link class="navLink" to="/lawyer-cases">My Cases</router-link>
        <router-link class="navLink" to="/lawyer-messages">Messages</router-link>
        <router-link class="navLink active" to="/lawyer-appointments">Appointments</router-link>
        <button class="btnGhost" @click="$router.push('/lawyer-dashboard')">Back</button>
      </nav>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="heroOverlay"></div>
      <div class="heroContent">
        <div class="badge">📅 Lawyer Appointments</div>
        <h1>Manage <span class="gold">Consultations</span>.</h1>
        <p>Track meetings with clients, plan your week, and keep your schedule under control. (UI-only demo)</p>

        <div class="heroActions">
          <button class="btnGold" @click="openCreate = true">+ Add Appointment</button>
          <button class="btnGhost" @click="toast('Calendar sync coming soon ✅')">Sync Calendar</button>
        </div>
      </div>
    </section>

    <!-- Content -->
    <main class="container">
      <div class="grid">
        <!-- Upcoming -->
        <section class="card">
          <div class="cardHead">
            <h2>Upcoming</h2>
            <span class="pill">Next 14 days</span>
          </div>

          <div class="list">
            <div class="listItem" v-for="a in upcoming" :key="a.id">
              <div class="icon">🕒</div>
              <div class="listMid">
                <div class="listTitle">{{ a.title }}</div>
                <div class="listSub">
                  {{ a.date }} • {{ a.time }} • <span class="muted">{{ a.mode }}</span>
                </div>
                <div class="tiny muted">Client: {{ a.client }}</div>
              </div>
              <span class="status" :class="a.status">{{ a.statusLabel }}</span>
            </div>

            <div v-if="upcoming.length === 0" class="empty">
              No upcoming appointments yet.
            </div>
          </div>
        </section>

        <!-- Quick Actions -->
        <section class="card">
          <div class="cardHead">
            <h2>Quick Actions</h2>
            <span class="pill goldPill">Pro</span>
          </div>

          <div class="actionsList">
            <button class="actionItem" @click="openCreate = true">
              <span class="iconSmall">➕</span>
              <div>
                <div class="actionTitle">Add Consultation</div>
                <div class="actionSub">Create a new meeting</div>
              </div>
              <span class="arrow">→</span>
            </button>

            <button class="actionItem" @click="toast('Reschedule flow coming soon ✅')">
              <span class="iconSmall">🔁</span>
              <div>
                <div class="actionTitle">Reschedule</div>
                <div class="actionSub">Move appointment date/time</div>
              </div>
              <span class="arrow">→</span>
            </button>

            <button class="actionItem" @click="toast('Cancel flow coming soon ✅')">
              <span class="iconSmall">✖</span>
              <div>
                <div class="actionTitle">Cancel</div>
                <div class="actionSub">Cancel safely with reason</div>
              </div>
              <span class="arrow">→</span>
            </button>

            <button class="actionItem" @click="toast('Meeting links coming soon ✅')">
              <span class="iconSmall">🔗</span>
              <div>
                <div class="actionTitle">Meeting Links</div>
                <div class="actionSub">Open Zoom/Meet quickly</div>
              </div>
              <span class="arrow">→</span>
            </button>
          </div>
        </section>
      </div>

      <!-- History -->
      <section class="card wide">
        <div class="cardHead">
          <h2>History</h2>
          <span class="pill">Last 30 days</span>
        </div>

        <div class="tableWrap">
          <table class="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Client</th>
                <th>Date</th>
                <th>Time</th>
                <th>Mode</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="h in history" :key="h.id">
                <td class="tdTitle">{{ h.title }}</td>
                <td class="muted">{{ h.client }}</td>
                <td>{{ h.date }}</td>
                <td>{{ h.time }}</td>
                <td class="muted">{{ h.mode }}</td>
                <td>
                  <span class="chip" :class="h.status">{{ h.statusLabel }}</span>
                </td>
              </tr>

              <tr v-if="history.length === 0">
                <td colspan="6" class="emptyRow">No appointment history yet.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <!-- Modal -->
    <div v-if="openCreate" class="modalBackdrop" @click.self="openCreate = false">
      <div class="modal">
        <div class="modalHead">
          <div>
            <div class="modalTitle">Add Appointment</div>
            <div class="modalSub">UI only (backend hookup later).</div>
          </div>
          <button class="x" @click="openCreate = false">✕</button>
        </div>

        <div class="form">
          <label class="label">Title</label>
          <input class="input" v-model="form.title" placeholder="e.g., Consultation about Case #1021" />

          <label class="label">Client Name</label>
          <input class="input" v-model="form.client" placeholder="e.g., Jari Abbas" />

          <div class="row">
            <div>
              <label class="label">Date</label>
              <input class="input" type="date" v-model="form.date" />
            </div>
            <div>
              <label class="label">Time</label>
              <input class="input" type="time" v-model="form.time" />
            </div>
          </div>

          <label class="label">Mode</label>
          <select class="input" v-model="form.mode">
            <option value="Online">Online</option>
            <option value="On-site">On-site</option>
            <option value="Phone">Phone</option>
          </select>

          <div class="modalActions">
            <button class="btnGhost" @click="openCreate = false">Cancel</button>
            <button class="btnGold" @click="fakeCreate">Create</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
  </div>
</template>

<script>
export default {
  name: "LawyerAppointments",
  data() {
    return {
      openCreate: false,
      toastMsg: "",
      upcoming: [
        {
          id: 1,
          title: "Client Consultation • Contract Dispute",
          client: "Jari Abbas",
          date: "2025-12-26",
          time: "14:30",
          mode: "Online",
          status: "confirmed",
          statusLabel: "Confirmed",
        },
        {
          id: 2,
          title: "Document Review Session",
          client: "Test Client",
          date: "2025-12-28",
          time: "11:00",
          mode: "On-site",
          status: "pending",
          statusLabel: "Pending",
        },
      ],
      history: [
        {
          id: 101,
          title: "Quick Call • Case #1021",
          client: "Jari Abbas",
          date: "2025-12-20",
          time: "16:00",
          mode: "Phone",
          status: "done",
          statusLabel: "Completed",
        },
      ],
      form: {
        title: "",
        client: "",
        date: "",
        time: "",
        mode: "Online",
      },
    };
  },
  methods: {
    toast(msg) {
      this.toastMsg = msg;
      window.clearTimeout(this._t);
      this._t = window.setTimeout(() => (this.toastMsg = ""), 1700);
    },
    fakeCreate() {
      if (!this.form.title || !this.form.client || !this.form.date || !this.form.time) {
        this.toast("Fill all fields ⚠️");
        return;
      }

      this.upcoming.unshift({
        id: Date.now(),
        title: this.form.title,
        client: this.form.client,
        date: this.form.date,
        time: this.form.time,
        mode: this.form.mode,
        status: "pending",
        statusLabel: "Pending",
      });

      this.form = { title: "", client: "", date: "", time: "", mode: "Online" };
      this.openCreate = false;
      this.toast("Appointment created ✅ (UI only)");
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
.btnGold:hover {
  transform: translateY(-1px);
  filter: brightness(1.03);
  transition: 0.15s;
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
.btnGhost:hover {
  transform: translateY(-1px);
  border-color: rgba(255, 255, 255, 0.22);
  transition: 0.15s;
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

/* Layout */
.container {
  width: min(1100px, 92vw);
  margin: 0 auto;
  padding: 18px 0 60px;
}
.grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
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

.card {
  background: rgba(20, 26, 38, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.10);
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
.card h2 {
  margin: 0;
  font-size: 18px;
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

.list {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}
.listItem {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  gap: 10px;
  align-items: center;
  padding: 12px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.listItem:hover {
  transform: translateY(-1px);
  border-color: rgba(243, 211, 122, 0.35);
  transition: 0.15s;
}
.icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(243, 211, 122, 0.12);
  border: 1px solid rgba(243, 211, 122, 0.25);
}
.listTitle {
  font-weight: 900;
  font-size: 13px;
}
.listSub {
  margin-top: 2px;
  font-size: 12px;
  opacity: 0.75;
}
.tiny {
  margin-top: 4px;
  font-size: 12px;
}
.muted {
  opacity: 0.7;
}
.status {
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
}
.status.confirmed {
  border-color: rgba(47, 227, 165, 0.35);
  background: rgba(47, 227, 165, 0.10);
}
.status.pending {
  border-color: rgba(243, 211, 122, 0.35);
  background: rgba(243, 211, 122, 0.10);
}
.status.canceled {
  border-color: rgba(255, 120, 120, 0.35);
  background: rgba(255, 120, 120, 0.10);
}
.empty {
  padding: 14px;
  border-radius: 14px;
  border: 1px dashed rgba(255, 255, 255, 0.14);
  opacity: 0.75;
}

.actionsList {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}
.actionItem {
  display: grid;
  grid-template-columns: 42px 1fr 28px;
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
.actionItem:hover {
  transform: translateY(-1px);
  border-color: rgba(243, 211, 122, 0.35);
  transition: 0.15s;
}
.iconSmall {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(243, 211, 122, 0.12);
  border: 1px solid rgba(243, 211, 122, 0.25);
}
.actionTitle {
  font-weight: 900;
  font-size: 13px;
}
.actionSub {
  font-size: 12px;
  opacity: 0.72;
  margin-top: 2px;
}
.arrow {
  opacity: 0.8;
  font-weight: 900;
}

.tableWrap {
  margin-top: 12px;
  overflow: auto;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 820px;
}
.table th,
.table td {
  padding: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 13px;
}
.table th {
  text-align: left;
  opacity: 0.8;
  background: rgba(0, 0, 0, 0.16);
}
.tdTitle {
  font-weight: 900;
}
.chip {
  display: inline-block;
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
}
.chip.done {
  border-color: rgba(47, 227, 165, 0.35);
  background: rgba(47, 227, 165, 0.10);
}
.chip.pending {
  border-color: rgba(243, 211, 122, 0.35);
  background: rgba(243, 211, 122, 0.10);
}
.chip.canceled {
  border-color: rgba(255, 120, 120, 0.35);
  background: rgba(255, 120, 120, 0.10);
}
.emptyRow {
  text-align: center;
  opacity: 0.75;
}

.modalBackdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 20;
}
.modal {
  width: min(520px, 92vw);
  background: rgba(20, 26, 38, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  backdrop-filter: blur(10px);
  box-shadow: 0 22px 80px rgba(0, 0, 0, 0.55);
  padding: 16px;
}
.modalHead {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}
.modalTitle {
  font-weight: 900;
  font-size: 16px;
}
.modalSub {
  margin-top: 4px;
  font-size: 12px;
  opacity: 0.75;
}
.x {
  border: none;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(244, 246, 251, 0.9);
  border-radius: 10px;
  padding: 8px 10px;
  cursor: pointer;
}
.x:hover {
  background: rgba(255, 255, 255, 0.12);
}
.form {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}
.label {
  font-size: 12px;
  opacity: 0.8;
}
.input {
  width: 100%;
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
.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.modalActions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}

/* Toast */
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
