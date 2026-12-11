<script setup lang="ts">
import { computed } from "vue";
import type { TourLog } from "@utpost/shared";

const props = defineProps<{ logs: TourLog[] }>();

const WIDTH = 600;
const HEIGHT = 200;
const PADDING = 24;

// Mätpunkter utan höjd kan inte ritas
const points = computed(() =>
  props.logs
    .filter((log) => log.elevation_m !== null)
    .map((log) => ({
      time: new Date(log.recorded_at).getTime(),
      elevation: log.elevation_m as number,
    }))
    .sort((a, b) => a.time - b.time),
);

const minElevation = computed(() =>
  Math.min(...points.value.map((p) => p.elevation)),
);
const maxElevation = computed(() =>
  Math.max(...points.value.map((p) => p.elevation)),
);

const path = computed(() => {
  if (points.value.length < 2) return "";

  const minTime = points.value[0].time;
  const maxTime = points.value[points.value.length - 1].time;
  const timeSpan = maxTime - minTime || 1;
  const elevationSpan = maxElevation.value - minElevation.value || 1;

  return points.value
    .map((p, i) => {
      const x =
        PADDING + ((p.time - minTime) / timeSpan) * (WIDTH - 2 * PADDING);
      const y =
        HEIGHT -
        PADDING -
        ((p.elevation - minElevation.value) / elevationSpan) *
          (HEIGHT - 2 * PADDING);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
});
</script>

<template>
  <section class="elevation-profile">
    <h2>Höjdprofil</h2>
    <p v-if="points.length < 2" class="muted">
      Det finns inte tillräckligt med höjddata för att rita en profil.
    </p>
    <svg
      v-else
      :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
      role="img"
      :aria-label="`Höjdprofil från ${minElevation} till ${maxElevation} meter över havet`"
    >
      <line
        :x1="PADDING"
        :y1="HEIGHT - PADDING"
        :x2="WIDTH - PADDING"
        :y2="HEIGHT - PADDING"
        class="axis"
      />
      <line
        :x1="PADDING"
        :y1="PADDING"
        :x2="PADDING"
        :y2="HEIGHT - PADDING"
        class="axis"
      />
      <path :d="path" fill="none" class="line" stroke-width="2" />
      <text :x="PADDING + 4" :y="PADDING" font-size="12" class="label">
        {{ maxElevation }} m
      </text>
      <text
        :x="PADDING + 4"
        :y="HEIGHT - PADDING - 4"
        font-size="12"
        class="label"
      >
        {{ minElevation }} m
      </text>
    </svg>
  </section>
</template>

<style scoped>
.elevation-profile svg {
  width: 100%;
  height: auto;
}
.axis {
  stroke: var(--color-border);
}
.line {
  stroke: var(--color-heading);
}
.label {
  fill: var(--color-text);
}
.muted {
  color: var(--color-text);
  font-size: 14px;
}
</style>
