<template>
  <div class="page">
    <header class="topbar">
      <div class="brand" @click="$router.push('/lawyer-dashboard')" role="button" tabindex="0">
        <div class="logo">DLF</div>
        <div>
          <div class="brandName">Digital Law Firm</div>
          <div class="brandTag">Lawyer • My Cases</div>
        </div>
      </div>

      <nav class="nav">
        <router-link class="navLink" to="/lawyer-dashboard">Dashboard</router-link>
        <router-link class="navLink active" to="/lawyer-cases">My Cases</router-link>
        <router-link class="navLink" to="/lawyer-messages">Messages</router-link>
        <router-link class="navLink" to="/lawyer-appointments">Appointments</router-link>
        <button class="btnGhost" @click="$router.push('/lawyer-dashboard')">Back</button>
      </nav>
    </header>

    <section class="hero">
      <div class="heroOverlay"></div>
      <div class="heroContent">
        <div class="badge">📁 Lawyer Cases</div>
        <h1>Your <span class="gold">Active Matters</span>.</h1>
        <p>Track cases, update status, and stay organized. (UI-only demo)</p>

        <div class="heroActions">
          <button class="btnGold" @click="toast('Create case flow (UI) ✅')">+ Add Case</button>
          <button class="btnGhost" @click="toast('Filters coming soon ✅')">Filter</button>
        </div>
      </div>
    </section>

    <main class="container">
      <div class="grid">
        <!-- Cases List -->
        <section class="card">
          <div class="cardHead">
            <h2>Cases</h2>
            <span class="pill">Demo list</span>
          </div>

          <div class="list">
            <div class="listItem" v-for="c in cases" :key="c.id">
              <div class="icon">⚖️</div>

              <div class="listMid">
                <div class="listTitle">{{ c.title }}</div>
                <div class="listSub">
                  Client: <span class="muted">{{ c.client }}</span>
                  • Priority: <span class="muted">{{ c.priority }}</span>
                </div>
              </div>

              <span class="status" :class="c.status">{{ c.statusLabel }}</span>
            </div>
          </div>
        </section>

        <!-- Right panel -->
        <section class="card">
          <div class="cardHead">
            <h2>Quick Summary</h2>
            <span class="pill goldPill">Pro</span>
          </div>

          <div class="stats">
            <div class="stat">
              <div class="statNum">{{ counts.active }}</div>
              <div class="statLabel">Active</div>
            </div>
            <div class="stat">
              <div class="statNum">{{ counts.review }}</div>
              <div class="statLabel">In Review</div>
            </div>
            <div class="stat">
              <div class="statNum">{{ counts.resolved }}</div>
              <div class="statLabel">Resolved</div>
            </div>
          </div>

          <div class="divider"></div>

          <h3 class="miniTitle">Notes</h3>
          <ul class="tips">
            <li>Use “In Review” when you are waiting on documents.</li>
            <li>Mark “Active” while you work on the matter.</li>
            <li>Set “Resolved” after closure and final notes.</li>
          </ul>
        </section>
      </div>

      <section class="card wide">
        <div class="cardHead">
          <h2>Recent Activity</h2>
          <span class="pill">Last 7 days</span>
        </div>

        <div class="activity">
          <div class="activityRow">
            <span class="dot ok"></span>
            <div class="activityText">Case #1021 moved to Active</div>
            <div class="activityTime">2h ago</div>
          </div>
          <div class="activityRow">
            <span class="dot warn"></span>
            <div class="activityText">Client uploaded new documents</div>
            <div class="activityTime">1 day ago</div>
          </div>
          <div class="activityRow">
            <span class="dot idle"></span>
            <div class="activityText">Upcoming consultation scheduled</div>
            <div class="activityTime">3 days ago</div>
          </div>
        </div>
      </section>
    </main>

    <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
  </div>
</template>

<script>
export default {
  name: "LawyerCases",
  data() {
    return {
      toastMsg: "",
      cases: [
        {
          id: 1,
          title: "Contract Dispute • Case #1021",
          client: "Jari Abbas",
          priority: "High",
          status: "review",
          statusLabel: "In Review",
        },
        {
          id: 2,
          title: "Employment Issue • Case #1022",
          client: "Test Client",
          priority: "Medium",
          status: "active",
          statusLabel: "Active",
        },
        {
          id: 3,
          title: "Property Matter • Case #1023",
          client: "Client X",
          priority: "Low",
          status: "resolved",
          statusLabel: "Resolved",
        },
      ],
    };
  },
  computed: {
    counts() {
      const c = { active: 0, review: 0, resolved: 0 };
      for (const x of this.cases) {
        if (x.status === "active") c.active++;
        if (x.status === "review") c.review++;
        if (x.status === "resolved") c.resolved++;
      }
      return c;
    },
  },
  methods: {
    toast(msg) {
      this.toastMsg = msg;
      window.clearTimeout(this._t);
      this._t = window.setTimeout(() => (this.toastMsg = ""), 1600);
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
  background: linear-gradient(rgba(6, 10, 18, 0.25), rgba(6, 10, 18, 0.95)),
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
  grid-template-columns: 1.2fr 0.8fr;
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
.muted {
  opacity: 0.75;
}

.status {
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
}
.status.active {
  border-color: rgba(47, 227, 165, 0.35);
  background: rgba(47, 227, 165, 0.1);
}
.status.review {
  border-color: rgba(243, 211, 122, 0.35);
  background: rgba(243, 211, 122, 0.1);
}
.status.resolved {
  border-color: rgba(47, 227, 165, 0.35);
  background: rgba(47, 227, 165, 0.1);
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
.dot.ok {
  background: #2fe3a5;
}
.dot.warn {
  background: #f3d37a;
}
.dot.idle {
  background: rgba(244, 246, 251, 0.45);
}
.activityText {
  font-size: 13px;
  opacity: 0.9;
}
.activityTime {
  text-align: right;
  font-size: 12px;
  opacity: 0.65;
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
  font-weight: 700;
}
</style>
