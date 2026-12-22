<template>
    <section class="wa-section">
        <div class="wa-glow -bottom-40 -right-40"></div>

        <div class="wa-wrap">

            <div v-reveal class="wa-head">
                <p class="wa-pill">Leistungen</p>
                <h2 class="wa-title">Wobei kann ich dir <span class="wa-grad">helfen</span>?</h2>
                <p class="wa-lead">
                    Drei klare Wege - je nachdem, ob du eine Web-App oder eine Website brauchst
                    oder Unterstützung vor Ort suchst.
                </p>
            </div>

            <div class="grid gap-6 md:grid-cols-2">

                <!-- Schwerpunkt: Web Apps -->
                <router-link to="/webapps" v-reveal v-spot
                    class="wa-card wa-card-hot group flex flex-col p-8 md:col-span-2 lg:p-12">
                    <span class="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                        Schwerpunkt
                    </span>

                    <div class="flex flex-1 flex-col gap-8 md:flex-row md:items-center">
                        <div class="flex-1">
                            <p class="mb-2 text-sm font-medium uppercase tracking-widest text-brand">Web-Apps mit Laravel</p>
                            <h3 class="wa-num mb-4 text-3xl md:text-4xl">Web-Apps, die dir Arbeit abnehmen</h3>
                            <p class="mb-8 max-w-xl text-lg leading-relaxed text-neutral-300">
                                Verwaltungen, Anmeldesysteme, Plattformen und interne Tools statt Excel-Chaos -
                                mit Login, eigenem Adminbereich und genau deinen Abläufen.
                            </p>
                            <span class="inline-flex items-center gap-2 font-semibold text-brand">
                                Mehr erfahren
                                <ArrowRightIcon class="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                            </span>
                        </div>
                        <CodeWindowIllo class="mx-auto h-44 w-auto shrink-0 transition-transform duration-500 group-hover:scale-105 md:h-56" />
                    </div>
                </router-link>

                <!-- Websites -->
                <router-link to="/websites" v-reveal="{ delay: 100 }" v-spot class="wa-card group flex flex-col p-8">
                    <div class="mb-5 flex items-start justify-between">
                        <p class="text-sm font-medium uppercase tracking-widest text-neutral-400">Websites &amp; Landingpages</p>
                        <FramesIllo class="h-16 w-auto transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />
                    </div>
                    <h3 class="wa-num mb-3 text-2xl">Websites ohne Baukasten</h3>
                    <p class="mb-6 text-neutral-400">
                        Schnelle, individuell entwickelte Websites und Landingpages, die bei Google gefunden werden.
                    </p>
                    <span class="mt-auto inline-flex items-center gap-2 font-medium text-neutral-200 group-hover:text-brand">
                        Website anfragen
                        <ArrowRightIcon class="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                </router-link>

                <!-- PC Hilfe -->
                <router-link to="/pc-hilfe" v-reveal="{ delay: 200 }" v-spot class="wa-card group flex flex-col p-8">
                    <div class="mb-5 flex items-start justify-between">
                        <p class="text-sm font-medium uppercase tracking-widest text-neutral-400">Vor Ort Service</p>
                        <ToolboxIllo class="h-16 w-auto transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />
                    </div>
                    <h3 class="wa-num mb-3 text-2xl">PC Hilfe bei dir zu Hause</h3>
                    <p class="mb-6 text-neutral-400">Hilfe bei PC, Smartphone und Technikproblemen - direkt bei dir vor Ort.</p>
                    <span class="mt-auto inline-flex items-center gap-2 font-medium text-neutral-200 group-hover:text-brand">
                        Hilfe anfragen
                        <ArrowRightIcon class="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                </router-link>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ArrowRightIcon } from '@heroicons/vue/24/outline'
import CodeWindowIllo from '@/components/illustrations/CodeWindowIllo.vue'
import ToolboxIllo from '@/components/illustrations/ToolboxIllo.vue'
import FramesIllo from '@/components/illustrations/FramesIllo.vue'
import '@fontsource-variable/bricolage-grotesque'
import '@/styles/spotlight.css'
</script>
