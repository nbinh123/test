<template>
  <div class="w-full flex items-center justify-center relative">
    <!-- Form đăng ký (kế thừa nền động từ App.vue) -->
    <div class="relative bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md z-10">
      <!-- Logo -->
      <div class="flex flex-col items-center mb-6">
        <img src="/img/download.png" alt="Logo" class="w-16 h-16 mb-2" />
        <h2 class="text-lg font-semibold text-gray-800 uppercase text-center">
          Trường Đại học Kiến Trúc Đà Nẵng
        </h2>
        <h3 class="text-xl font-bold text-blue-700 mt-1">Đăng ký tài khoản</h3>
      </div>

      <!-- Form -->
      <form @submit.prevent="register" class="space-y-4">
        <!-- Username -->
        <div>
          <label class="block text-gray-700 mb-1">Tài khoản <span class="text-red-500">*</span></label>
          <div class="flex items-center border rounded-lg px-3">
            <i class="fa fa-user text-gray-400 mr-2"></i>
            <input
              v-model="form.username"
              type="text"
              placeholder="Nhập tên tài khoản"
              class="w-full py-2 focus:outline-none bg-transparent"
              required
            />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-gray-700 mb-1">Địa chỉ email <span class="text-red-500">*</span></label>
          <div class="flex items-center border rounded-lg px-3">
            <i class="fa fa-envelope text-gray-400 mr-2"></i>
            <input
              v-model="form.email"
              type="email"
              placeholder="Nhập email"
              class="w-full py-2 focus:outline-none bg-transparent"
              required
            />
          </div>
        </div>

        <!-- Họ tên -->
        <div>
          <label class="block text-gray-700 mb-1">Họ tên</label>
          <div class="flex items-center border rounded-lg px-3">
            <i class="fa fa-id-card text-gray-400 mr-2"></i>
            <input
              v-model="form.fullName"
              type="text"
              placeholder="Nhập họ tên"
              class="w-full py-2 focus:outline-none bg-transparent"
            />
          </div>
        </div>

        <!-- Mật khẩu -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-gray-700 mb-1">Mật khẩu <span class="text-red-500">*</span></label>
            <div class="flex items-center border rounded-lg px-3">
              <i class="fa fa-lock text-gray-400 mr-2"></i>
              <input
                v-model="form.password"
                type="password"
                placeholder="********"
                class="w-full py-2 focus:outline-none bg-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label class="block text-gray-700 mb-1">Nhập lại mật khẩu <span class="text-red-500">*</span></label>
            <div class="flex items-center border rounded-lg px-3">
              <i class="fa fa-lock text-gray-400 mr-2"></i>
              <input
                v-model="form.confirmPassword"
                type="password"
                placeholder="********"
                class="w-full py-2 focus:outline-none bg-transparent"
                required
              />
            </div>
          </div>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Đăng ký
        </button>
      </form>

      <!-- Login link -->
      <div class="text-center mt-6 text-gray-600">
        Bạn đã có tài khoản?
        <router-link to="/login" class="text-blue-600 font-medium hover:underline">
          Đăng nhập ngay
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();

const form = reactive({
  username: "",
  email: "",
  fullName: "",
  password: "",
  confirmPassword: "",
});

async function register() {
  try {
    // Basic client-side validation
    if (!form.username || !form.password) {
      alert('Vui lòng nhập tài khoản và mật khẩu');
      return;
    }
    if (form.password !== form.confirmPassword) {
      alert('Mật khẩu và xác nhận mật khẩu không khớp');
      return;
    }

    const res = await axios.post("http://localhost:5000/user/sign_in", {
      username: form.username,
      password: form.password,
      email: form.email,
      fullName: form.fullName,
    });

    console.log(res.data);
    alert("Đăng ký thành công")
    // Chuyển về trang đăng nhập sau khi đăng ký thành công
    router.push('/login');
  } catch (err) {
    console.error(err);
    // Show detailed error: server message if available, otherwise network/axios message
    const serverMsg = err.response?.data?.message || err.response?.data || err.message;
    if(serverMsg) {
      if(serverMsg == "User already exists"){
        alert("User already exists")
      }
    }
  }
}
</script>

<style scoped>
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css");

/* Removed local gradient CSS — App.vue handles page background */
</style>
