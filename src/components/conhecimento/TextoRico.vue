<template>
  <template v-for="(parte, i) in partes" :key="i">
    <strong v-if="parte.forte">{{ parte.x }}</strong>
    <template v-else>{{ parte.x }}</template>
  </template>
</template>

<script setup>
/** Texto com **negrito**, sem HTML: o resto sai como texto puro. */
import { computed } from 'vue'

const props = defineProps({ x: { type: String, default: '' } })

const partes = computed(() =>
  String(props.x)
    .split(/\*\*(.+?)\*\*/g)
    .map((x, i) => ({ x, forte: i % 2 === 1 }))
    .filter(p => p.x)
)
</script>
