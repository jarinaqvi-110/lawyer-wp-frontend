import { createRouter, createWebHistory } from "vue-router";

import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import ForgotPassword from "../views/ForgotPassword.vue";
import ResetPassword from "../views/ResetPassword.vue";
import ClientDashboard from "../views/ClientDashboard.vue";
import LawyerDashboard from "../views/LawyerDashboard.vue";
import Cases from "../views/Cases.vue";
import Messages from "../views/Messages.vue";
import Appointments from "../views/Appointments.vue";
import LawyerCases from "../views/LawyerCases.vue";
import LawyerMessages from "../views/LawyerMessages.vue";
import LawyerAppointments from "../views/LawyerAppointments.vue";



import { getToken, getUserType } from "../services/auth";

const routes = [
  { path: "/", redirect: "/login" },

  // Public
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/forgot-password", component: ForgotPassword },
  { path: "/reset-password", component: ResetPassword },
  { path: "/cases", component: Cases },
  { path: "/messages", component: Messages },
  { path: "/appointments", component: Appointments },
  { path: "/lawyer-cases", component: LawyerCases },
{ path: "/lawyer-messages", component: LawyerMessages },
{ path: "/lawyer-appointments", component: LawyerAppointments },




  // Protected
  {
    path: "/client-dashboard",
    component: ClientDashboard,
    meta: { requiresAuth: true, role: "client" },
  },
  {
    path: "/lawyer-dashboard",
    component: LawyerDashboard,
    meta: { requiresAuth: true, role: "lawyer" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = getToken();
  const userType = getUserType();

  // if route is protected and no token -> login
  if (to.meta.requiresAuth && !token) {
    return next("/login");
  }

  // role check
  if (to.meta.role && userType && to.meta.role !== userType) {
    return next(userType === "client" ? "/client-dashboard" : "/lawyer-dashboard");
  }

  next();
});

export default router;
