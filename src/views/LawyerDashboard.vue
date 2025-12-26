<template>
  <div class="page"> 
       <div class="bg"></div>
    <div class="overlay"></div>


    <div class="layout">
      <aside class="sidebar">
        <div class="brand">
          <div class="logo">LC</div>
          <div>
            <h2>LegalConnect</h2>
            <p>Lawyer Portal</p>
          </div>
        </div>

        <nav class="nav">
          <button class="navItem active">
            <span class="dot"></span> Dashboard
          </button>
<router-link to="/lawyer-cases" class="btnGold">
  Open Cases
</router-link>
<router-link to="/lawyer-messages" class="btnGold">
  Open Messages
</router-link>
<router-link to="/lawyer-appointments" class="btnGold">
  Open Cases
</router-link>

          <button class="navItem">
            <span class="dot"></span> Documents
          </button>
        </nav>

        <div class="sidebarBottom">
          <button class="btnGhost" @click="logout">Logout</button>
        </div>
      </aside>

      <!-- Main -->
      <main class="main">
        <!-- Top bar -->
        <div class="topbar">
          <div class="welcome">
            <h1>Lawyer Dashboard</h1>
            <p>
              Welcome back,
              <span class="gold">{{ lawyerName }}</span> ⚖️
            </p>
          </div>

          <div class="topActions">
            <button class="btnGhost" @click="goProfile">Profile</button>
            <button class="btnPrimary" @click="newCaseMock">+ New Case</button>
          </div>
        </div>

        <!-- Hero banner -->
        <section class="heroCard">
          <div class="heroText">
            <h2>Casework, but organized.</h2>
            <p>
              Track client requests, respond faster, and keep evidence & files
              in one secure workspace — inspired by that “SUITS” energy.
            </p>
            <div class="heroBtns">
              <button class="btnPrimary" @click="openCasesMock">Open Cases</button>
              <button class="btnGhost" @click="openMessagesMock">Messages</button>
            </div>
          </div>

          <div class="heroBadge">
            <div class="badgeTitle">Status</div>
            <div class="badgeValue">Verified Lawyer</div>
            <div class="badgeHint">Gold access enabled</div>
          </div>
        </section>

        <!-- Stats -->
        <section class="grid3">
          <div class="card">
            <div class="cardTop">
              <p class="cardLabel">Open Cases</p>
              <span class="pill">Today</span>
            </div>
            <h3 class="cardValue">{{ stats.open }}</h3>
            <p class="cardHint">Cases waiting for action</p>
          </div>

          <div class="card">
            <div class="cardTop">
              <p class="cardLabel">Unread Messages</p>
              <span class="pill">Live</span>
            </div>
            <h3 class="cardValue">{{ stats.unread }}</h3>
            <p class="cardHint">Client chat updates</p>
          </div>

          <div class="card">
            <div class="cardTop">
              <p class="cardLabel">Upcoming Appointments</p>
              <span class="pill">Week</span>
            </div>
            <h3 class="cardValue">{{ stats.appts }}</h3>
            <p class="cardHint">Schedule overview</p>
          </div>
        </section>

        <!-- Table -->
        <section class="card tableCard">
          <div class="tableHeader">
            <div>
              <h3>Latest Cases</h3>
              <p class="muted">Last 5 case submissions</p>
            </div>

            <div class="filters">
              <input class="input" v-model="search" placeholder="Search cases..." />
              <select class="select" v-model="statusFilter">
                <option value="">All</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div class="tableWrap">
            <table class="table">
              <thead>
                <tr>
                  <th>Case</th>
                  <th>Client</th>
                  <th>Status</th>
                  <th>Updated</th>
                  <th style="text-align:right;">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="c in filteredCases" :key="c.case_id">
                  <td>
                    <div class="caseTitle">{{ c.title }}</div>
                    <div class="caseSub">#{{ c.case_id }}</div>
                  </td>
                  <td>{{ c.client_name }}</td>
                  <td>
                    <span class="status" :class="c.status">{{ prettyStatus(c.status) }}</span>
                  </td>
                  <td class="muted">{{ c.updated }}</td>
                  <td style="text-align:right;">
                    <button class="btnMini" @click="openCase(c.case_id)">Open</button>
                  </td>
                </tr>

                <tr v-if="filteredCases.length === 0">
                  <td colspan="5" class="empty">
                    No cases match your filters.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <footer class="footer">
          <span class="muted">LegalConnect © {{ new Date().getFullYear() }}</span>
          <span class="muted">Secure workspace • OTP reset enabled</span>
        </footer>
      </main>
    </div>
  </div>
</template>

<script>
export default {
  name: "LawyerDashboard",
  data() {
    return {
      lawyerName: "Lawyer",
      search: "",
      statusFilter: "",
      stats: {
        open: 6,
        unread: 3,
        appts: 2,
      },
      cases: [
        { case_id: 21, title: "Contract dispute", client_name: "Test Client", status: "pending", updated: "Today" },
        { case_id: 20, title: "Property documentation", client_name: "Ali Raza", status: "in_progress", updated: "Yesterday" },
        { case_id: 19, title: "Family law guidance", client_name: "Sara Khan", status: "pending", updated: "2 days ago" },
        { case_id: 18, title: "Employment termination", client_name: "John Doe", status: "closed", updated: "4 days ago" },
        { case_id: 17, title: "Visa legal advice", client_name: "Ayesha", status: "in_progress", updated: "1 week ago" },
      ],
    };
  },
  computed: {
    filteredCases() {
      return this.cases
        .filter((c) => (this.statusFilter ? c.status === this.statusFilter : true))
        .filter((c) => {
          const q = this.search.trim().toLowerCase();
          if (!q) return true;
          return (
            c.title.toLowerCase().includes(q) ||
            c.client_name.toLowerCase().includes(q) ||
            String(c.case_id).includes(q)
          );
        });
    },
  },
  mounted() {
    // Optional: if you stored name after login, use it
    const savedName = localStorage.getItem("userName");
    if (savedName) this.lawyerName = savedName;

    // Basic protection: if no token, push to login
    const token = localStorage.getItem("token");
    if (!token) this.$router.push("/login");
  },
  methods: {
    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
      this.$router.push("/login");
    },
    prettyStatus(s) {
      if (s === "pending") return "Pending";
      if (s === "in_progress") return "In Progress";
      if (s === "closed") return "Closed";
      return s;
    },
    openCase(id) {
      alert("Open Case ID: " + id + " (Next: make CaseDetails page)");
    },
    goProfile() {
      alert("This Option will be available in next update).");
    },
    newCaseMock() {
      alert("This Option will be available in next update).");
    },
    openCasesMock() {
      window.scrollTo({ top: 700, behavior: "smooth" });
    },
    openMessagesMock() {
      alert("This Option will be available in next update.");
    },
  },
};
</script>

<style scoped>

.page {
  min-height: 100vh;
  position: relative;
  color: #e9edf6;
  font-family: ui-serif, Georgia, "Times New Roman", Times, serif;
}

.bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(900px 600px at 10% 10%, rgba(255, 200, 90, 0.10), transparent 60%),
              radial-gradient(900px 600px at 80% 30%, rgba(90, 150, 255, 0.10), transparent 60%),
              linear-gradient(135deg, #05080f, #0b1220 55%, #070a12);
  z-index: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.65));
  z-index: 0;
}

.layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 100vh;
}

.sidebar {
  border-right: 1px solid rgba(255,255,255,0.08);
  padding: 20px;
  background: rgba(8, 12, 20, 0.55);
  backdrop-filter: blur(10px);
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 26px;
}

.logo {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #d8b25a, #f0d38a);
  color: #0b1220;
  box-shadow: 0 12px 24px rgba(0,0,0,0.35);
}

.brand h2 {
  margin: 0;
  font-size: 18px;
  letter-spacing: 0.4px;
}

.brand p {
  margin: 2px 0 0;
  font-size: 12px;
  color: rgba(233,237,246,0.7);
}

.nav {
  display: grid;
  gap: 10px;
}

.navItem {
  text-align: left;
  width: 100%;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.03);
  color: rgba(233,237,246,0.86);
  padding: 12px 14px;
  border-radius: 14px;
  cursor: pointer;
  display: flex;
  gap: 10px;
  align-items: center;
  transition: 0.2s;
}

.navItem:hover {
  transform: translateY(-1px);
  border-color: rgba(240, 211, 138, 0.35);
}

.navItem.active {
  border-color: rgba(240, 211, 138, 0.65);
  background: rgba(240, 211, 138, 0.08);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: rgba(240, 211, 138, 0.9);
  box-shadow: 0 0 0 4px rgba(240, 211, 138, 0.12);
}

.sidebarBottom {
  margin-top: 20px;
}

.main {
  padding: 26px 26px 40px;
}

.topbar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 18px;
}

.welcome h1 {
  margin: 0;
  font-size: 34px;
  letter-spacing: 0.2px;
}

.welcome p {
  margin: 6px 0 0;
  color: rgba(233,237,246,0.78);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.gold {
  color: #f0d38a;
  font-weight: 700;
}

.topActions {
  display: flex;
  gap: 10px;
}

.heroCard {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 16px;
  padding: 18px;
  border-radius: 22px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  backdrop-filter: blur(10px);
  box-shadow: 0 24px 50px rgba(0,0,0,0.35);
  margin-bottom: 18px;
}

.heroText h2 {
  margin: 0;
  font-size: 22px;
}

.heroText p {
  margin: 10px 0 14px;
  color: rgba(233,237,246,0.76);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
  line-height: 1.55;
}

.heroBtns {
  display: flex;
  gap: 10px;
}

.heroBadge {
  border-radius: 18px;
  border: 1px solid rgba(240, 211, 138, 0.25);
  background: rgba(240, 211, 138, 0.08);
  padding: 14px;
  display: grid;
  align-content: center;
  gap: 6px;
  text-align: center;
}

.badgeTitle {
  font-size: 12px;
  color: rgba(233,237,246,0.75);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.badgeValue {
  font-size: 16px;
  font-weight: 800;
  color: #f0d38a;
}

.badgeHint {
  font-size: 12px;
  color: rgba(233,237,246,0.7);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.grid3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 14px;
}

.card {
  border-radius: 22px;
  padding: 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  backdrop-filter: blur(10px);
}

.cardTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cardLabel {
  margin: 0;
  color: rgba(233,237,246,0.78);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.cardValue {
  margin: 8px 0 0;
  font-size: 34px;
}

.cardHint {
  margin: 8px 0 0;
  color: rgba(233,237,246,0.65);
  font-size: 13px;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.pill {
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  color: rgba(233,237,246,0.78);
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.03);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.tableCard {
  padding: 16px;
}

.tableHeader {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.tableHeader h3 {
  margin: 0;
  font-size: 18px;
}

.muted {
  color: rgba(233,237,246,0.65);
  margin: 6px 0 0;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.filters {
  display: flex;
  gap: 10px;
}

.input, .select {
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(0,0,0,0.25);
  color: rgba(233,237,246,0.9);
  padding: 10px 12px;
  outline: none;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.select {
  cursor: pointer;
}

.tableWrap {
  overflow: auto;
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.08);
}

.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 700px;
}

.table th, .table td {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
  font-size: 14px;
}

.table th {
  text-align: left;
  color: rgba(233,237,246,0.75);
  background: rgba(255,255,255,0.03);
}

.caseTitle {
  font-weight: 700;
}

.caseSub {
  font-size: 12px;
  color: rgba(233,237,246,0.6);
}

.status {
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  border: 1px solid rgba(255,255,255,0.14);
}

.status.pending {
  border-color: rgba(240, 211, 138, 0.35);
  background: rgba(240, 211, 138, 0.10);
  color: rgba(240, 211, 138, 0.95);
}

.status.in_progress {
  border-color: rgba(120, 190, 255, 0.35);
  background: rgba(120, 190, 255, 0.10);
  color: rgba(160, 210, 255, 0.95);
}

.status.closed {
  border-color: rgba(150, 255, 190, 0.25);
  background: rgba(150, 255, 190, 0.10);
  color: rgba(180, 255, 210, 0.95);
}

.btnPrimary {
  border: none;
  cursor: pointer;
  border-radius: 14px;
  padding: 10px 14px;
  background: linear-gradient(135deg, #d8b25a, #f0d38a);
  color: #0b1220;
  font-weight: 800;
  box-shadow: 0 16px 30px rgba(0,0,0,0.35);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.btnPrimary:hover {
  transform: translateY(-1px);
}

.btnGhost {
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.04);
  color: rgba(233,237,246,0.9);
  padding: 10px 14px;
  border-radius: 14px;
  cursor: pointer;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

.btnGhost:hover {
  border-color: rgba(240, 211, 138, 0.35);
}

.btnMini {
  border: 1px solid rgba(240, 211, 138, 0.35);
  background: rgba(240, 211, 138, 0.08);
  color: rgba(240, 211, 138, 0.95);
  padding: 8px 10px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 700;
}

.empty {
  text-align: center;
  padding: 22px;
  color: rgba(233,237,246,0.65);
}

.footer {
  margin-top: 16px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 2px;
}

@media (max-width: 980px) {
  .layout {
    grid-template-columns: 1fr;
  }
  .sidebar {
    display: none;
  }
  .heroCard {
    grid-template-columns: 1fr;
  }
  .grid3 {
    grid-template-columns: 1fr;
  }
}
</style>
