<template>
    <section class="wa-section">
        <div class="wa-glow left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>

        <div class="wa-wrap">
            <div v-reveal v-spot class="wa-card mx-auto max-w-4xl p-8 text-center md:p-14">
                <p class="wa-pill">Nur eine Website?</p>

                <h2 class="wa-title mx-auto mb-6 max-w-3xl">
                    Nicht jede Seite braucht <span class="wa-grad">Login und Datenbank</span>.
                </h2>

                <p class="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-neutral-300">
                    Wenn du dein Unternehmen vorstellen, Anfragen bekommen und bei Google gefunden werden willst,
                    ist eine schnelle, individuell entwickelte Website oder Landingpage genau richtig.
                </p>

                <RouterLink to="/websites" class="wa-btn wa-btn-ghost">
                    Zu den Websites
                    <ArrowUpRightIcon class="h-5 w-5" />
                </RouterLink>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ArrowUpRightIcon } from '@heroicons/vue/24/outline'
import { RouterLink } from 'vue-router'
import '@fontsource-variable/bricolage-grotesque'
import '@/styles/spotlight.css'
</script>
