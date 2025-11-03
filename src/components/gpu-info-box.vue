<script setup lang="ts">
import type { GraphicsDeviceInfo } from "@/types/device-info"

const props = defineProps<{
  gpu: GraphicsDeviceInfo
}>()
</script>

<template>
  <div class="info-box">
    <img src="../img/gpu.png" />
    <span>{{ props.gpu["Vendor"] }}</span>
    <span>{{ props.gpu["Model name"] }}</span>
    <span>{{ props.gpu["Memory Size (GiB)"] }}GB</span>
    <span>
      {{ props.gpu["Release price (USD) MSRP"] ?? "N/A" }}
      USD
    </span>
  </div>
</template>

<style>
.info-box {
  display: flex;
  flex-direction: column;
  background-color: #f1f1f1;

  max-width: 300px;
  height: max-content;
  padding: 1.5rem;

  border-radius: 2rem;
  border: 1px solid rgb(228, 228, 228);
}

.info-box img {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 1rem;
  margin-bottom: 1rem;
}
</style>
