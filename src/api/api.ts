import type { GraphicsDeviceInfo } from '@/types/device-info'

const url = 'https://raw.githubusercontent.com/voidful/gpu-info-api/gpu-data/gpu.json'

export async function getGpuData(): Promise<GraphicsDeviceInfo[]> {
  const response = await fetch(url)
  if (!response.ok) return []

  const data = await response.json()

  return Object.values(data) as GraphicsDeviceInfo[]
}
