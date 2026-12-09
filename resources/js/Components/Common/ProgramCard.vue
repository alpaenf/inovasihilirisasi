<script setup>
import { Link } from '@inertiajs/vue3';
import { ArrowRight } from 'lucide-vue-next';

defineProps({
  program: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <div class="group bg-white rounded-2xl border border-[#E5EAE5] p-6 sm:p-8 flex flex-col justify-between hover:border-[#22C55E]/60 hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300">
    <div>
      <div v-if="program.code" class="mb-4">
        <span class="inline-flex items-center px-3 py-1 rounded-lg text-xs font-extrabold bg-[#DCFCE7] text-[#14532D] border border-[#22C55E]/30 tracking-wider">
          {{ program.code }}
        </span>
      </div>

      <h3 class="text-xl font-bold text-[#14532D] mb-3 group-hover:text-[#22C55E] transition-colors">
        {{ program.name }}
      </h3>

      <p class="text-sm text-[#647067] leading-relaxed line-clamp-3">
        {{ program.short_description }}
      </p>

      <div v-if="program.location || (program.commodities && program.commodities.length > 0)" class="mt-4 pt-3 border-t border-[#E5EAE5]/40 flex flex-wrap gap-1.5">
        <span v-if="program.location" class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F7FAF7] text-[#14532D] border border-[#E5EAE5]">
          {{ program.location.split(',')[0] }}
        </span>
        <span
          v-for="c in (program.commodities || []).slice(0, 2)"
          :key="c"
          class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-800"
        >
          {{ c }}
        </span>
      </div>
    </div>

    <div class="pt-6 mt-6 border-t border-[#E5EAE5]/60 flex items-center justify-between gap-3">
      <Link
        :href="`/program/${program.slug}`"
        class="inline-flex items-center gap-2 text-sm font-bold text-[#14532D] group-hover:text-[#22C55E] transition-colors"
      >
        <span>Lihat Detail Program</span>
        <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>

      <div
        v-if="program.youtube_url || program.instagram_url"
        class="flex items-center gap-1.5 shrink-0"
      >
        <a
          v-if="program.youtube_url"
          :href="program.youtube_url"
          target="_blank"
          rel="noopener noreferrer"
          :title="`YouTube ${program.name}`"
          :aria-label="`YouTube ${program.name}`"
          class="w-9 h-9 rounded-xl bg-[#F7FAF7] border border-[#E5EAE5] text-[#647067] hover:bg-red-50 hover:border-red-200 hover:text-red-600 flex items-center justify-center transition-colors"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </a>

        <a
          v-if="program.instagram_url"
          :href="program.instagram_url"
          target="_blank"
          rel="noopener noreferrer"
          :title="`Instagram ${program.name}`"
          :aria-label="`Instagram ${program.name}`"
          class="w-9 h-9 rounded-xl bg-[#F7FAF7] border border-[#E5EAE5] text-[#647067] hover:bg-pink-50 hover:border-pink-200 hover:text-pink-600 flex items-center justify-center transition-colors"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

