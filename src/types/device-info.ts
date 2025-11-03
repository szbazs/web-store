export interface GraphicsDeviceInfo {
  "Model name": string
  Launch: string
  "Code name": string
  "Fab (nm)": number
  "Die size (mm2)": number
  "Bus interface": string
  "Core clock (MHz)": number | string
  "Core config": string
  "Memory Bandwidth (GB/s)": number
  "Memory Bus type": string
  "Memory Bus width (bit)": number | string
  Vendor: string
  "Fillrate Pixel (GP/s)": number
  "Fillrate Texture (GT/s)": number
  "TDP (Watts)": number
  "Release price (USD) MSRP": string
  "SM count": number | string
  Process: string
  "Transistors (billion)": number
  "L Cache (MB)": number
  "Memory Size (GiB)": number
  "Clock speeds Memory (MT/s)": number
  "Release price (USD) Founders Edition": string
  "Clock speeds Boost core clock (MHz)": number
  "Single-precision TFLOPS": number | string
  "Double-precision TFLOPS": number | string
  "Half-precision TFLOPS": number | string
  "Pixel/unified shader count": number
  "GPU Type": string
}
