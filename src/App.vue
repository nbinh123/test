<template>
  <div class="relative min-h-screen flex flex-col bg-transparent overflow-hidden">
    <!-- Ảnh nền động mờ (Slideshow) - fixed trên viewport để cover toàn màn hình -->
    <div class="fixed inset-0 z-0 pointer-events-none">
      <transition name="fade" mode="in-out">
        <img
          :key="currentImage"
          :src="getImageSrc(currentImage)"
          alt="Đại học Kiến trúc Đà Nẵng"
          @load="onLoad"
          @error="onError"
          class="absolute inset-0 w-full h-full object-cover opacity-60 animate-pan"
        />
      </transition>
      <!-- overlay removed so background image shows clearly -->
    </div>

    <!-- Header -->
    <header class="z-20 text-center pt-24 pb-6 relative">
      <!-- Nav links (fixed to viewport top-right so they don't overlap title) -->
      <div class="fixed right-6 top-6 z-50 flex items-center gap-3" id="tog">
        <router-link to="/login" class="px-4 py-2 bg-white/90 text-blue-700 rounded-full shadow hover:bg-white">
          Đăng nhập
        </router-link>
        <router-link to="/register" class="px-4 py-2 bg-white/90 text-blue-700 rounded-full shadow hover:bg-white">
          Đăng ký
        </router-link>
      </div>
      <h1 class="text-3xl md:text-4xl font-bold text-blue-900 drop-shadow-md">
        HỆ THỐNG TRA CỨU ĐIỂM SINH VIÊN
      </h1>
      <p class="text-blue-800 italic mt-2">Trường Đại học Kiến trúc Đà Nẵng</p>
    </header>

    <!-- Nội dung trang -->
    <main class="z-10 flex-1 flex items-center justify-center">
      <transition name="fade" mode="out-in">
        <router-view />
      </transition>
    </main>

    <!-- Footer -->
    <footer class="z-10 text-center text-blue-900 py-4 text-sm">
      © 2025 Trường Đại học Kiến trúc Đà Nẵng | Thiết kế bởi Bạn 🌿
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

/* 🖼️ Đây là chỗ bạn thêm ảnh nền vào */
const images = [
  'co-so-vat-chat-dai-hoc-kien-truc-da-nang-4.jpg', // Ảnh 1
  'co-so-vat-chat-dai-hoc-kien-truc-da-nang-1.jpg', // Ảnh 2
  'hoat-dong-dai-hoc-kien-truc-da-nang-3 (1).jpg',  // Ảnh 3 (có dấu cách/ngoặc)
  'lop-hoc-dai-hoc-kien-truc-da-nang-3.jpg' // Ảnh 4
]

/* ⚙️ Code tự đổi ảnh nền mỗi 8 giây */
const currentImage = ref(images[0])
const imageStatus = ref('') // '' | 'loaded' | 'error'

const getImageSrc = (name) => `/img/${encodeURIComponent(name)}`

onMounted(() => {
  setInterval(() => {
    const index = images.indexOf(currentImage.value)
    currentImage.value = images[(index + 1) % images.length]
    imageStatus.value = ''
  }, 8000)
})

const onLoad = () => {
  imageStatus.value = 'loaded'
  console.log('Background image loaded:', currentImage.value)
}

const onError = (e) => {
  imageStatus.value = 'error'
  console.error('Failed to load background image:', currentImage.value, e)
}
</script>

<style scoped>
/* Hiệu ứng chuyển ảnh */
.fade-enter-active, .fade-leave-active {
  transition: opacity 1.2s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Hiệu ứng di chuyển nền nhẹ */
@keyframes pan {
  0% {
    transform: scale(1) translateX(0);
  }
  50% {
    transform: scale(1.05) translateX(-8px);
  }
  100% {
    transform: scale(1) translateX(0);
  }
}
.animate-pan {
  animation: pan 25s ease-in-out infinite;
}
</style>
