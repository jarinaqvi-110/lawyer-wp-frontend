<template>
  <div class="auth-bg">
    <div class="auth-card">
      <h1>Login</h1>

      <form @submit.prevent="handleLogin">
        <input
          type="email"
          placeholder="Email"
          v-model="email"
          required
        />

        <input
          type="password"
          placeholder="Password"
          v-model="password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p class="links">
        <router-link to="/forgot-password">Forgot password?</router-link>
      </p>
      <p class="links">
        Don’t have an account?
        <router-link to="/register">Register</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    async handleLogin() {
      try {
        const res = await axios.post(
          "http://localhost:3000/api/auth/login",
          {
            email: this.email,
            password: this.password,
          }
        );

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        if (res.data.role === "client") {
          this.$router.push("/client-dashboard");
        } else {
          this.$router.push("/lawyer-dashboard");
        }
      } catch (err) {
        alert("Invalid email or password");
      }
    },
  },
};
</script>

<style scoped>
.auth-bg {
  min-height: 100vh;
  background: linear-gradient(
      rgba(0, 0, 0, 0.55),
      rgba(0, 0, 0, 0.55)
    ),
    url("@/assets/justicelady.png") no-repeat center center / cover;

  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-card {
  background: rgba(20, 20, 20, 0.85);
  padding: 40px;
  width: 380px;
  border-radius: 14px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
  color: #fff;
  text-align: center;
}

.auth-card h1 {
  margin-bottom: 25px;
  color: #f5c16c;
}

.auth-card input {
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  border-radius: 8px;
  border: none;
  outline: none;
}

.auth-card button {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #f5c16c, #e0a94f);
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.links {
  margin-top: 15px;
}

.links a {
  color: #f5c16c;
  text-decoration: none;
}
</style>
