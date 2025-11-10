<template>
  <div class="w-full py-8">
    <div class="container mx-auto px-4">
      <!-- Header với Logo -->
      <div class="text-center mb-8 animate-fadeIn">
        <img
          src="/img/download.png"
          alt="Logo Trường ĐH Kiến Trúc Đà Nẵng"
          class="mx-auto w-24 h-24 mb-4 animate-float"
        />
        <h1 class="text-3xl font-bold text-blue-800 mb-2">
          TRƯỜNG ĐẠI HỌC KIẾN TRÚC ĐÀ NẴNG
        </h1>
        <h2 class="text-xl text-blue-600">Hệ Thống Tra Cứu Điểm</h2>
      </div>

      <!-- Form Tra Cứu -->
      <div
        class="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 animate-slideUp"
      >
        <form @submit.prevent="searchGrades" class="space-y-6">
          <div class="flex space-x-4">
            <div class="flex-1">
              <label class="block text-gray-700 mb-2">Mã Số Sinh Viên</label>
              <input
                v-model="searchForm.studentId"
                type="text"
                class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="Nhập MSSV..."
                required
              />
            </div>
            <div class="flex-1">
              <label class="block text-gray-700 mb-2">Học Kỳ</label>
              <select
                v-model="searchForm.semester"
                class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="">Tất cả</option>
                <option value="1">Học kỳ 1</option>
                <option value="2">Học kỳ 2</option>
                <option value="3">Học kỳ hè</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transform hover:scale-105 transition duration-200 flex items-center justify-center space-x-2"
          >
            <span class="material-icons">search</span>
            <span>Tra Cứu</span>
          </button>
        </form>

        <!-- Kết Quả Tra Cứu -->
        <div v-if="grades.length" class="mt-8 animate-fadeIn">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">
            Kết Quả Học Tập
          </h3>
          <div class="overflow-x-auto">
            <table class="min-w-full bg-white border rounded-lg">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Môn Học
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Số Tín Chỉ
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Điểm QT
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Điểm Thi
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Điểm TK
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  v-for="grade in grades"
                  :key="grade.id"
                  class="hover:bg-gray-50 transition"
                >
                  <td class="px-6 py-4 whitespace-nowrap">
                    {{ grade.subject }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    {{ grade.credits }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    {{ grade.midtermScore }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    {{ grade.finalScore }}
                  </td>
                  <td
                    class="px-6 py-4 whitespace-nowrap font-medium"
                    :class="{
                      'text-green-600': grade.totalScore >= 7,
                      'text-yellow-600':
                        grade.totalScore >= 5 && grade.totalScore < 7,
                      'text-red-600': grade.totalScore < 5
                    }"
                  >
                    {{ grade.totalScore }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Thống kê -->
          <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-blue-50 p-4 rounded-lg text-center">
              <p class="text-sm text-gray-600">Điểm TB Học Kỳ</p>
              <p class="text-xl font-bold text-blue-600">{{ averageScore }}</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg text-center">
              <p class="text-sm text-gray-600">Tín Chỉ Tích Lũy</p>
              <p class="text-xl font-bold text-green-600">{{ totalCredits }}</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg text-center">
              <p class="text-sm text-gray-600">Xếp Loại</p>
              <p class="text-xl font-bold text-purple-600">
                {{ classification }}
              </p>
            </div>
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="text-center py-8">
          <div
            class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"
          ></div>
          <p class="mt-4 text-gray-600">Đang tải dữ liệu...</p>
        </div>

        <!-- No Results State -->
        <div v-if="noResults" class="text-center py-8 text-gray-600">
          <span class="material-icons text-4xl mb-4 text-gray-400"
            >search_off</span
          >
          <p>Không tìm thấy kết quả. Vui lòng kiểm tra lại MSSV.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

// Dữ liệu form
const searchForm = reactive({
  studentId: '',
  semester: ''
})

// Trạng thái
const grades = ref([])
const loading = ref(false)
const noResults = ref(false)

// Dữ liệu mẫu
const sampleGrades = [
  { id: 1, subject: 'Toán Cao Cấp', credits: 3, midtermScore: 8.5, finalScore: 7.5, totalScore: 8.0 },
  { id: 2, subject: 'Vật Lý Đại Cương', credits: 4, midtermScore: 7.0, finalScore: 8.0, totalScore: 7.5 },
  { id: 3, subject: 'Kiến Trúc Máy Tính', credits: 3, midtermScore: 9.0, finalScore: 8.5, totalScore: 8.7 },
  { id: 4, subject: 'Lập Trình Cơ Bản', credits: 4, midtermScore: 8.0, finalScore: 8.0, totalScore: 8.0 }
]

// Tính điểm trung bình
const averageScore = computed(() => {
  if (!grades.value.length) return 0
  const sum = grades.value.reduce((acc, grade) => acc + grade.totalScore, 0)
  return (sum / grades.value.length).toFixed(2)
})

// Tính tổng tín chỉ
const totalCredits = computed(() => {
  return grades.value.reduce((acc, grade) => acc + grade.credits, 0)
})

// Phân loại
const classification = computed(() => {
  const score = parseFloat(averageScore.value)
  if (score >= 9.0) return 'Xuất sắc'
  if (score >= 8.0) return 'Giỏi'
  if (score >= 7.0) return 'Khá'
  if (score >= 5.0) return 'Trung bình'
  return 'Yếu'
})

// Hàm tra cứu
async function searchGrades() {
  loading.value = true
  noResults.value = false

  try {
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Giả lập delay
    grades.value = sampleGrades // Gán dữ liệu demo
    noResults.value = grades.value.length === 0
  } catch (error) {
    console.error('Lỗi khi tải dữ liệu:', error)
    grades.value = []
    noResults.value = true
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out;
}

.animate-slideUp {
  animation: slideUp 0.5s ease-out;
}
</style>
