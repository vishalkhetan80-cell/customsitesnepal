<template>
  <div class="vue-theme-studio rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-xl p-5 shadow-2xl transition-all">
    <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
      <div class="flex items-center space-x-2.5">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-emerald-500/20 text-xs">
          VUE
        </div>
        <div>
          <h4 class="text-sm font-bold text-white tracking-wide flex items-center gap-1.5">
            Vue 3 Live Aesthetic Engine
            <span class="px-2 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-300 rounded-full font-mono font-medium">Reactive</span>
          </h4>
          <p class="text-xs text-slate-400">Powered by Vue 3 reactivity & hardware accelerated CSS</p>
        </div>
      </div>

      <div class="text-right">
        <span class="text-xs font-mono text-emerald-400">60 FPS • Zero Lag</span>
      </div>
    </div>

    <!-- Interactive Color Mixer & Visual Vibe Control -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
      <div class="bg-black/30 p-3 rounded-xl border border-white/5">
        <label class="block text-[11px] font-semibold text-slate-300 mb-1.5">Primary Aura</label>
        <div class="flex items-center space-x-2">
          <input
            type="color"
            v-model="localPrimary"
            @input="updateTheme"
            class="w-8 h-8 rounded-lg border-0 cursor-pointer bg-transparent"
          />
          <span class="text-xs font-mono text-slate-300">{{ localPrimary }}</span>
        </div>
      </div>

      <div class="bg-black/30 p-3 rounded-xl border border-white/5">
        <label class="block text-[11px] font-semibold text-slate-300 mb-1.5">Accent Glow</label>
        <div class="flex items-center space-x-2">
          <input
            type="color"
            v-model="localAccent"
            @input="updateTheme"
            class="w-8 h-8 rounded-lg border-0 cursor-pointer bg-transparent"
          />
          <span class="text-xs font-mono text-slate-300">{{ localAccent }}</span>
        </div>
      </div>

      <div class="bg-black/30 p-3 rounded-xl border border-white/5">
        <label class="block text-[11px] font-semibold text-slate-300 mb-1.5">Particle Density</label>
        <div class="flex items-center space-x-2">
          <input
            type="range"
            min="10"
            max="60"
            v-model.number="density"
            @input="updateTheme"
            class="w-full accent-emerald-500 cursor-pointer"
          />
          <span class="text-xs font-mono text-emerald-400 w-6">{{ density }}</span>
        </div>
      </div>
    </div>

    <!-- Floating Effects Selector (Vue Reactive Switchers) -->
    <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
      <button
        @click="toggleHearts"
        :class="[
          'px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all',
          heartsActive ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm shadow-rose-500/20' : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white'
        ]"
      >
        <span>💖</span> Flying Hearts: {{ heartsActive ? 'ON' : 'OFF' }}
      </button>

      <button
        @click="toggleBalloons"
        :class="[
          'px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all',
          balloonsActive ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-500/20' : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white'
        ]"
      >
        <span>🎈</span> Celebration Balloons: {{ balloonsActive ? 'ON' : 'OFF' }}
      </button>

      <button
        @click="triggerConfettiBurst"
        class="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-all flex items-center gap-1.5 ml-auto"
      >
        <span>✨</span> Test Sparkle Blast
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  primaryColor?: string;
  accentColor?: string;
  flyingHearts?: boolean;
  flyingBalloons?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update-theme', payload: { primaryColor: string; accentColor: string; density: number }): void;
  (e: 'toggle-hearts', active: boolean): void;
  (e: 'toggle-balloons', active: boolean): void;
  (e: 'trigger-confetti'): void;
}>();

const localPrimary = ref(props.primaryColor || '#f43f5e');
const localAccent = ref(props.accentColor || '#fda4af');
const density = ref(35);
const heartsActive = ref(props.flyingHearts ?? true);
const balloonsActive = ref(props.flyingBalloons ?? false);

watch(() => props.primaryColor, (newVal) => {
  if (newVal) localPrimary.value = newVal;
});

watch(() => props.accentColor, (newVal) => {
  if (newVal) localAccent.value = newVal;
});

watch(() => props.flyingHearts, (newVal) => {
  if (newVal !== undefined) heartsActive.value = newVal;
});

watch(() => props.flyingBalloons, (newVal) => {
  if (newVal !== undefined) balloonsActive.value = newVal;
});

const updateTheme = () => {
  emit('update-theme', {
    primaryColor: localPrimary.value,
    accentColor: localAccent.value,
    density: density.value
  });
};

const toggleHearts = () => {
  heartsActive.value = !heartsActive.value;
  emit('toggle-hearts', heartsActive.value);
};

const toggleBalloons = () => {
  balloonsActive.value = !balloonsActive.value;
  emit('toggle-balloons', balloonsActive.value);
};

const triggerConfettiBurst = () => {
  emit('trigger-confetti');
};
</script>
