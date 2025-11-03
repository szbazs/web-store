<script setup lang="ts">
import type { GraphicsDeviceInfo } from '@/types/device-info'
import gpuInfoBox from './gpu-info-box.vue'
import { computed } from 'vue'

const props = defineProps<{
  gpus: GraphicsDeviceInfo[]
}>()

const filtered = computed(() =>
  props.gpus.filter((gpu) => {
    const name = gpu['Model name']
    return name.includes('RTX') || name.includes('RX')
  }),
)
</script>

<template>
  <div class="gpu-list">
    <div v-for="gpu in filtered" :key="gpu['Model name']">
      <gpuInfoBox :gpu="gpu" />
    </div>
  </div>
</template>

<style>
.gpu-list {
  margin: 1rem;
  width: 70%;
  justify-self: center;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-top: 4rem;
}

@media (max-width: 600px) {
  .gpu-list {
    background-color: red;
    padding: 0;
    margin: 0;
    width: 100%;
  }
}
</style>
