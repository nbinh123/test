<template>
  <div>
    <p>Bạn đã bấm <b>{{ count }}</b> lần</p>
    <button @click="count++">Bấm tôi!</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<style scoped>
button {
  padding: 8px 16px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
