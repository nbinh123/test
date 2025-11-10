import { createRouter, createWebHistory } from "vue-router"
import Login from "../components/views/Login.vue"
import Register from "../components/views/Register.vue"
import SearchGrade from "../components/views/SearchGrade.vue"
import DashBoard from "../components/views/DashBoard.vue"

const routes = [
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/search-grade", component: SearchGrade },
  { path: "/dashboard", component: DashBoard },
  { path: "/", redirect: "/login" }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
