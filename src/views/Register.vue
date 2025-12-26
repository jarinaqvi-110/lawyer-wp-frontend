<template>
  <div class="auth-page">
    <div class="card">
      <h1>Create Account</h1>
      <p class="subtitle">Choose your role and register.</p>

      <div class="role-toggle">
        <button
          type="button"
          :class="['role-btn', role === 'client' ? 'active' : '']"
          @click="role = 'client'"
        >
          Client
        </button>
        <button
          type="button"
          :class="['role-btn', role === 'lawyer' ? 'active' : '']"
          @click="role = 'lawyer'"
        >
          Lawyer
        </button>
      </div>

      <form @submit.prevent="handleRegister" class="form">
        <label>Full Name</label>
        <input v-model.trim="name" type="text" placeholder="e.g., Jari Abbas" required />

        <label>Email</label>
        <input v-model.trim="email" type="email" placeholder="you@example.com" required />

        <label>Password</label>
        <input v-model="password" type="password" placeholder="Min 6 characters" minlength="6" required />

        <button class="primary" type="submit" :disabled="loading">
          {{ loading ? "Registering..." : "Register" }}
        </button>

        <p v-if="msg" class="msg ok">{{ msg }}</p>
        <p v-if="error" class="msg err">{{ error }}</p>

        <p class="links">
          Already have an account?
          <router-link to="/login">Login</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Register",
  data() {
    return {
      role: "client",
      name: "",
      email: "",
      password: "",
      loading: false,
      msg: "",
      error: "",
    };
  },
  methods: {
    async handleRegister() {
      this.msg = "";
      this.error = "";
      this.loading = true;

      try {
        const endpoint =
          this.role === "client"
            ? "http://localhost:3000/api/auth/client/register"
            : "http://localhost:3000/api/auth/lawyer/register";

        const res = await axios.post(endpoint, {
          name: this.name,
          email: this.email,
          password: this.password,
        });

        this.msg = res.data?.message || "Registered successfully ✅";
        // Optional: send them to login after success
        setTimeout(() => this.$router.push("/login"), 900);
      } catch (err) {
        this.error =
          err.response?.data?.message ||
          err.message ||
          "Registration failed. Try again.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 30px 16px;

  background:
    linear-gradient(rgba(6, 10, 18, 0.65), rgba(6, 10, 18, 0.75)),
    url("@/assets/justicelady.png") no-repeat center center / cover;
}

.card {
  width: min(480px, 94vw);
  padding: 26px 24px;
  border-radius: 18px;
  background: rgba(20, 26, 38, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(10px);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.45);
  color: #f4f6fb;
}

h1 {
  margin: 0 0 6px;
  font-size: 28px;
  letter-spacing: 0.2px;
}

.subtitle {
  margin: 0 0 16px;
  opacity: 0.85;
  font-size: 14px;
}

.role-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 14px 0 18px;
}

.role-btn {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.06);
  color: #f4f6fb;
  cursor: pointer;
  font-weight: 600;
  transition: 0.2s;
}

.role-btn:hover {
  transform: translateY(-1px);
  border-color: rgba(255, 255, 255, 0.22);
}

.role-btn.active {
  border-color: rgba(227, 185, 90, 0.9);
  box-shadow: 0 0 0 3px rgba(227, 185, 90, 0.18);
  background: rgba(227, 185, 90, 0.12);
}

.form {
  display: grid;
  gap: 10px;
}

label {
  font-size: 13px;
  opacity: 0.9;
}

input {
  width: 100%;
  padding: 12px 12px;
  border-radius: 12px;
  outline: none;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #f4f6fb;
}

input::placeholder {
  color: rgba(244, 246, 251, 0.55);
}

.primary {
  margin-top: 6px;
  padding: 12px 14px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 800;
  color: #1b1f2a;
  background: linear-gradient(90deg, #f3d37a, #d9a94f);
  transition: 0.2s;
}

.primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.03);
}

.primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.msg {
  margin: 8px 0 0;
  font-size: 13px;
}

.msg.ok {
  color: #9af0b6;
}

.msg.err {
  color: #ff9b9b;
}

.links {
  margin-top: 10px;
  font-size: 13px;
  opacity: 0.9;
}

a {
  color: #f3d37a;
  font-weight: 700;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
