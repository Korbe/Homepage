<template>
    <section class="wa-section">
        <div class="wa-glow left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>

        <div class="wa-wrap">
            <div v-reveal v-spot class="wa-card wa-card-hot mx-auto max-w-4xl p-8 text-center md:p-14">
                <p class="wa-pill">Mehr als eine Website?</p>

                <h2 class="wa-title mx-auto mb-6 max-w-3xl">
                    Brauchst du <span class="wa-grad">Login, Daten und eigene Abläufe</span>?
                </h2>

                <p class="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-neutral-300">
                    Sobald deine Seite Benutzer verwalten, Anmeldungen speichern oder Prozesse abbilden soll,
                    reicht eine klassische Website nicht mehr aus. Dafür entwickle ich maßgeschneiderte
                    Web-Apps mit Laravel.
                </p>

                <RouterLink to="/webapps" class="wa-btn wa-btn-primary">
                    Zu den Web-Apps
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
