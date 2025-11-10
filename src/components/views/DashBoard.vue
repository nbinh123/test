<template>
  <div
    class="min-h-screen w-screen flex flex-col justify-center items-center relative overflow-hidden font-poppins"
  >
    <!-- 🌄 Ảnh nền động -->
    <div
      class="absolute inset-0 bg-cover bg-center animate-bgMove"
      style="background-image: url('/img/bg.jpg');"
    ></div>

    <!-- Lớp làm mờ nhẹ -->
    <div class="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>

    <!-- Khối nội dung -->
    <div
      class="relative w-full max-w-2xl bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-10 z-10 transition-all duration-300 hover:shadow-indigo-200"
    >
      <!-- 📘 Tiêu đề -->
      <div class="text-center mb-8">
        <img src="/img/download.png" alt="Logo" class="w-16 h-16 mx-auto mb-3" />
        <h1 class="text-3xl font-bold text-blue-700 mb-2">
          Quản lý file sinh viên
        </h1>
        <p class="text-gray-600 text-sm">
          Tải ảnh lên, xem trước và xuất dữ liệu ra Excel
        </p>
      </div>

      <!-- 📷 Upload ảnh -->
      <div class="flex flex-col items-center gap-4">
        <!-- Nút chọn ảnh -->
        <label
          class="cursor-pointer border border-gray-300 rounded-xl p-3 w-full max-w-md text-gray-600 text-center bg-white/80 hover:border-indigo-400"
        >
          <input type="file" accept="image/*" @change="onFileChange" class="hidden" />
          <span v-if="!selectedFile">📷 Chọn ảnh để tải lên</span>
          <span v-else>{{ selectedFile.name }}</span>
        </label>

        <!-- Preview ảnh ngay khi chọn -->
        <div v-if="previewUrl" class="text-center mt-2">
          <p class="text-sm text-gray-700 mb-1">Xem trước ảnh:</p>
          <img
            :src="previewUrl"
            alt="Preview"
            class="mx-auto rounded-xl border border-gray-300 shadow-md max-h-64"
          />
        </div>

        <button
          @click="upload"
          :disabled="uploading || !selectedFile"
          class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow hover:shadow-lg transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <span v-if="!uploading">Tải ảnh lên</span>
          <span v-else>Đang tải...</span>
        </button>

        <!-- Thanh tiến trình -->
        <div v-if="progress > 0 && progress < 100" class="w-full max-w-md">
          <div class="w-full bg-gray-200 rounded-full h-3">
            <div
              class="bg-green-500 h-3 rounded-full transition-all"
              :style="{ width: progress + '%' }"
            ></div>
          </div>
          <p class="text-center text-sm text-gray-500 mt-1">
            {{ progress.toFixed(0) }}%
          </p>
        </div>

        <!-- Hiển thị ảnh sau khi upload thành công -->
        <div v-if="uploadedFileUrl" class="text-center mt-4">
          <p class="text-sm text-gray-700 mb-2">✅ Upload thành công:</p>
          <img
            :src="uploadedFileUrl"
            alt="Uploaded"
            class="mx-auto rounded-xl border border-gray-300 shadow-md max-h-64"
          />
        </div>

        <!-- Xuất toàn bộ điểm -->
        <div class="border-t border-gray-300 pt-8 mt-8 text-center w-full max-w-md">
          <h2 class="text-xl font-semibold mb-4 text-gray-700">
            Xuất toàn bộ điểm sinh viên
          </h2>
          <button
            @click="exportAllScores"
            class="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow hover:shadow-lg transition-all"
          >
            Xuất file Excel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import axios from "axios";

const selectedFile = ref(null);
const previewUrl = ref("");        // URL preview ảnh ngay khi chọn
const uploadedFileUrl = ref("");   // URL ảnh sau khi upload
const progress = ref(0);
const uploading = ref(false);

// Khi chọn file ảnh
const onFileChange = (e) => {
  if (!e.target.files.length) return;
  selectedFile.value = e.target.files[0];

  // Tạo URL preview
  previewUrl.value = URL.createObjectURL(selectedFile.value);
};

// Upload ảnh
const upload = async () => {
  if (!selectedFile.value) return alert("Chọn ảnh trước!");
  const formData = new FormData();
  formData.append("file", selectedFile.value);
  uploading.value = true;
  progress.value = 0;

  try {
    const res = await axios.post(
      "http://localhost:5000/api/students/upload",
      formData,
      {
        onUploadProgress: (e) => (progress.value = (e.loaded / e.total) * 100),
      }
    );
    uploadedFileUrl.value = res.data.url; // url ảnh trả về từ server
  } catch {
    alert("Lỗi upload ảnh!");
  } finally {
    uploading.value = false;
  }
};

// Xuất toàn bộ điểm sinh viên (Excel)
const exportAllScores = async () => {
  try {
    const res = await axios.get("http://localhost:5000/student/down", {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "bang_diem_sinh_vien.xlsx");
    document.body.appendChild(link);
    link.click();
  } catch {
    alert("Lỗi khi xuất file Excel!");
  }
};
</script>

<style scoped>
@keyframes bgMove {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
.animate-bgMove {
  animation: bgMove 25s ease-in-out infinite;
  background-size: 120% 120%;
}
</style>
