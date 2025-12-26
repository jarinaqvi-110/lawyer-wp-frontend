<template>
  <div class="page">
    <!-- Top Bar -->
    <header class="topbar">
      <div class="brand">
        <div class="logo">DLF</div>
        <div>
          <div class="brandName">Digital Law Firm</div>
          <div class="brandTag">Client Workspace</div>
        </div>
      </div>

      <nav class="nav">
        <router-link class="navLink" to="/client-dashboard">Dashboard</router-link>
        <router-link class="navLink" to="/cases">Cases</router-link>
        <router-link class="navLink" to="/messages">Messages</router-link>
         <router-link class="navLink" to="/appointments">Appointments</router-link>

        <button class="btnGhost" @click="doLogout">Logout</button>
      </nav>
    </header>

    <!-- Hero -->
    <section class="hero">
      <div class="heroOverlay"></div>
      <div class="heroContent">
        <div class="badge">🗂️ Client Dashboard</div>
        <h1>Welcome back, <span class="gold">Client</span>.</h1>
        <p>
          Submit new cases, track progress, share documents and message your lawyer — all in one secure workspace.
        </p>

        <div class="heroActions">
          <button class="btnGold" @click="soon('Create Case')">+ Create New Case</button>
          <button class="btnGhost" @click="soon('Find Lawyer')">Find a Lawyer</button>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <main class="container">
      <div class="grid">
        <!-- Left: Overview -->
        <section class="card">
          <div class="cardHead">
            <h2>Overview</h2>
            <span class="pill">Today</span>
          </div>

          <div class="stats">
            <div class="stat">
              <div class="statNum">4</div>
              <div class="statLabel">Submitted</div>
            </div>
            <div class="stat">
              <div class="statNum">1</div>
              <div class="statLabel">In Review</div>
            </div>
            <div class="stat">
              <div class="statNum">2</div>
              <div class="statLabel">Resolved</div>
            </div>
          </div>

          <div class="divider"></div>

          <h3 class="miniTitle">Quick Tips</h3>
          <ul class="tips">
            <li>Write a clear case title + short summary.</li>
            <li>Attach documents for faster lawyer response.</li>
            <li>Use messaging for quick follow-ups.</li>
          </ul>
        </section>

        <!-- Right: Actions -->
        <section class="card">
          <div class="cardHead">
            <h2>Quick Actions</h2>
            <span class="pill goldPill">Pro</span>
          </div>

          <div class="actionsList">
            <button class="actionItem" @click="soon('My Cases')">
              <span class="icon">📁</span>
              <div>
                <div class="actionTitle">My Cases</div>
                <div class="actionSub">Track progress & responses</div>
              </div>
              <span class="arrow">→</span>
            </button>

            <button class="actionItem" @click="soon('Upload Documents')">
              <span class="icon">📎</span>
              <div>
                <div class="actionTitle">Upload Documents</div>
                <div class="actionSub">Share files securely</div>
              </div>
              <span class="arrow">→</span>
            </button>

            <button class="actionItem" @click="soon('Book Appointment')">
              <span class="icon">📅</span>
              <div>
                <div class="actionTitle">Book Appointment</div>
                <div class="actionSub">Schedule a consultation</div>
              </div>
              <span class="arrow">→</span>
            </button>

            <button class="actionItem" @click="soon('Support Chat')">
              <span class="icon">🤖</span>
              <div>
                <div class="actionTitle">AI Support</div>
                <div class="actionSub">24/7 help & guidance</div>
              </div>
              <span class="arrow">→</span>
            </button>
          </div>
        </section>
      </div>

      <!-- Bottom Row -->
      <section class="card wide">
        <div class="cardHead">
          <h2>Recent Activity</h2>
          <span class="pill">Last 7 days</span>
        </div>

        <div class="activity">
          <div class="activityRow">
            <span class="dot ok"></span>
            <div class="activityText">Case #1021 submitted successfully</div>
            <div class="activityTime">2h ago</div>
          </div>
          <div class="activityRow">
            <span class="dot warn"></span>
            <div class="activityText">Lawyer requested additional documents</div>
            <div class="activityTime">1 day ago</div>
          </div>
          <div class="activityRow">
            <span class="dot idle"></span>
            <div class="activityText">Appointment scheduled for Friday</div>
            <div class="activityTime">3 days ago</div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import { logout } from "../services/auth";

export default {
  name: "ClientDashboard",
  methods: {
    doLogout() {
      logout();
      this.$router.push("/login");
    },
    soon(feature) {
      alert(`${feature} page coming next ✅`);
    },
  },
};
</script>

<style scoped>
/* Page base */
.page {
  min-height: 100vh;
  background: #060a12;
  color: #f4f6fb;
}

/* Topbar */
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
  letter-spacing: 0.2px;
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

/* Buttons */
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

/* Hero */
.hero {
  position: relative;
  height: 320px;
  display: flex;
  align-items: flex-end;
  padding: 28px 22px;
  background:
    linear-gradient(rgba(6, 10, 18, 0.25), rgba(6, 10, 18, 0.95)),
    url("@/assets/justicelady.png") no-repeat center center / cover;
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
  opacity: 0.95;
  margin-bottom: 10px;
}

.hero h1 {
  margin: 0;
  font-size: 36px;
  letter-spacing: 0.2px;
}

.gold {
  color: #f3d37a;
}

.hero p {
  margin: 10px 0 0;
  opacity: 0.82;
  line-height: 1.5;
}

.heroActions {
  margin-top: 16px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* Container / Grid */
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

/* Card */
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

.stats {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.stat {
  padding: 14px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.statNum {
  font-size: 26px;
  font-weight: 900;
  color: #f3d37a;
}

.statLabel {
  margin-top: 4px;
  font-size: 12px;
  opacity: 0.75;
}

.divider {
  height: 1px;
  margin: 16px 0;
  background: rgba(255, 255, 255, 0.08);
}

.miniTitle {
  margin: 0 0 10px;
  font-size: 14px;
  opacity: 0.9;
}

.tips {
  margin: 0;
  padding-left: 18px;
  opacity: 0.82;
  line-height: 1.7;
}

/* Quick Actions List */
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
  padding: 12px 12px;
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

.icon {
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

/* Activity */
.activity {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}

.activityRow {
  display: grid;
  grid-template-columns: 10px 1fr 80px;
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

.activityText {
  font-size: 13px;
  opacity: 0.9;
}

.activityTime {
  text-align: right;
  font-size: 12px;
  opacity: 0.65;
}
</style>
