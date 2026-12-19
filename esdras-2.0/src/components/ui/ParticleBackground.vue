
<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as THREE from 'three'

const canvas = ref<HTMLCanvasElement | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.OrthographicCamera | null = null
let geometry: THREE.BufferGeometry | null = null
let material: THREE.PointsMaterial | null = null
let animationFrame = 0

let basePositions = new Float32Array()
let pointerActive = false
let aspect = 1

const pointer = new THREE.Vector2()

function resize() {
  if (!canvas.value || !renderer || !camera) return

  const width = canvas.value.clientWidth
  const height = canvas.value.clientHeight

  if (!width || !height) return

  aspect = width / height

  camera.left = -aspect * 5
  camera.right = aspect * 5
  camera.top = 5
  camera.bottom = -5
  camera.updateProjectionMatrix()

  renderer.setSize(width, height, false)
}

function handlePointerMove(event: PointerEvent) {
  if (!canvas.value) return

  const rect = canvas.value.getBoundingClientRect()

  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom

  pointerActive = inside

  if (!inside) return

  const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)

  pointer.set(x * aspect * 5, y * 5)
}


function animate() {
  animationFrame = requestAnimationFrame(animate)

  if (!renderer || !scene || !camera || !geometry) return

  const positionAttribute = geometry.getAttribute(
    'position',
  ) as THREE.BufferAttribute

  const positions = positionAttribute.array as Float32Array

  for (let i = 0; i < positions.length; i += 3) {
    const baseX = basePositions[i] ?? 0
    const baseY = basePositions[i + 1] ?? 0
    const baseZ = basePositions[i + 2] ?? 0

    let offsetX = 0
    let offsetY = 0

    if (pointerActive) {
      const dx = baseX - pointer.x
      const dy = baseY - pointer.y

      const distance = Math.sqrt(dx * dx + dy * dy)
      const radius = 1.4

      if (distance < radius && distance > 0.001) {
        const force = (1 - distance / radius) * 0.4

        offsetX = (dx / distance) * force
        offsetY = (dy / distance) * force
      }
    }

    positions[i] = baseX + offsetX
    positions[i + 1] = baseY + offsetY
    positions[i + 2] = baseZ
  }

  positionAttribute.needsUpdate = true

  renderer.render(scene, camera)
}


onMounted(() => {
  if (!canvas.value) return

  const width = canvas.value.clientWidth
  const height = canvas.value.clientHeight

  if (!width || !height) return

  aspect = width / height

  scene = new THREE.Scene()

  camera = new THREE.OrthographicCamera(
    -aspect * 5,
    aspect * 5,
    5,
    -5,
    0.1,
    100,
  )

  camera.position.z = 10

  renderer = new THREE.WebGLRenderer({
    canvas: canvas.value,
    alpha: true,
    antialias: true,
  })

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(width, height, false)

  const particleCount = 650
  const positions = new Float32Array(particleCount * 3)

  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (Math.random() * 2 - 1) * aspect * 5
    positions[i + 1] = (Math.random() * 2 - 1) * 5
    positions[i + 2] = (Math.random() * 2 - 1) * 2
  }

  basePositions = positions.slice()

  geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3),
  )

  material = new THREE.PointsMaterial({
    color: 0x94a3b8,
    size: 0.035,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  })

  const particles = new THREE.Points(geometry, material)
  scene.add(particles)

  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', handlePointerMove)

  animate()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)

  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', handlePointerMove)

  geometry?.dispose()
  material?.dispose()
  renderer?.dispose()
})
</script>

<template>
  <canvas
    ref="canvas"
    class="pointer-events-none absolute inset-0 h-full w-full"
    aria-hidden="true"
  />
</template>
