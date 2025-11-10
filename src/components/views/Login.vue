<template>
  <div class="w-full flex items-center justify-center relative">
    <!-- Form đăng nhập -->
    <div class="relative bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md z-10">
      <!-- Logo -->
      <div class="flex flex-col items-center mb-6">
        <img src="/img/download.png" alt="Logo" class="w-16 h-16 mb-2" />
        <h2 class="text-lg font-semibold text-gray-800 uppercase text-center">
          Trường Đại học Kiến Trúc Đà Nẵng
        </h2>
        <h3 class="text-xl font-bold text-blue-700 mt-1">Đăng nhập tài khoản</h3>
      </div>

      <!-- Form -->
      <form @submit.prevent="login" class="space-y-4">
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

        <!-- Password -->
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

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Đăng nhập
        </button>
      </form>

      <!-- Register link -->
      <div class="text-center mt-6 text-gray-600">
        Bạn chưa có tài khoản?
        <router-link to="/register" class="text-blue-600 font-medium hover:underline">
          Đăng ký ngay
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
  password: "",
});

async function login() {
  try {
    if (!form.username || !form.password) {
      alert("Vui lòng nhập đầy đủ thông tin đăng nhập");
      return;
    }

    const res = await axios.post("http://localhost:5000/user/login", {
      username: form.username,
      password: form.password,
    });

    console.log("Đăng nhập thành công:", res.data);

    // Giả sử backend trả về token hoặc user info
    // Lưu token vào localStorage
    if (res.data.token) {
      localStorage.setItem("token", res.data.token);
    }

    alert("Đăng nhập thành công!");
    router.push("/dashboard"); // chuyển tới trang chính sau khi login
  } catch (err) {
    console.error(err);
    const serverMsg = err.response?.data?.message || err.message;
    if(serverMsg == "User does not exist"){
      alert("Tài khoản không tồn tại, vui lòng kiểm tra lại!");
      return;
    }
    alert(serverMsg || "Đăng nhập thất bại, vui lòng kiểm tra lại!");
  }
}
</script>

<style scoped>
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css");
</style>
/* Thêm các kiểu dáng tùy chỉnh nếu cần */