<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getGpuData } from './api/api'
import gpuList from './components/gpu-list.vue'
import type { GraphicsDeviceInfo } from '@/types/device-info'

const gpus = ref<GraphicsDeviceInfo[]>([])

onMounted(async () => {
  gpus.value = await getGpuData()
})

console.log(gpus)
</script>

<template>
  <gpuList :gpus="gpus"></gpuList>
</template>

<style>
#app,
body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;

  font-family: 'JetBrains Mono', monospace;
  font-size: 1rem;
  letter-spacing: -0.2px;
}
</style>
