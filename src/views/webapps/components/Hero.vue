<template>
    <HeroShell tag="Web-Apps mit Laravel · Villach" :lines="['Web-Apps,', 'die dir', 'Arbeit']" hot="abnehmen."
        sr-title="Web-Apps, die dir Arbeit abnehmen" :marquee="marquee">

        <p class="hx-rise mt-8 max-w-xl text-lg leading-relaxed text-neutral-300 md:text-xl" style="--d: 700ms">
            Schluss mit Excel-Listen, Zettelwirtschaft und Software, die nie ganz passt. Ich entwickle
            maßgeschneiderte Web-Apps mit Laravel und Vue: mit Login, eigenem Adminbereich und genau den
            Abläufen, die du wirklich brauchst. Läuft im Browser, auf jedem Gerät, auf Wunsch sogar als App
            am Handy.
        </p>

        <div class="hx-rise mt-10 flex flex-wrap items-center gap-4" style="--d: 820ms">
            <router-link to="/contact"
                class="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-brand px-7 py-4 font-semibold text-black transition hover:scale-[1.03]">
                <span class="relative z-10">Kostenloses Erstgespräch</span>
                <ArrowUpRightIcon
                    class="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span
                    class="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
            </router-link>

            <a href="#pricing"
                class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 font-medium text-neutral-100 backdrop-blur transition hover:border-brand hover:text-brand">
                Preis ansehen
            </a>
        </div>

        <p class="hx-rise mt-8 text-sm text-neutral-400" style="--d: 940ms">
            Du brauchst nur eine Website oder Landingpage?
            <router-link to="/websites" class="text-brand hover:underline">Zu den Websites →</router-link>
        </p>

        <!-- Rechts: App-Szene -->
        <template #scene>
            <div class="relative ml-auto aspect-[1/1.08] w-full max-w-[520px]">

                <!-- App-Fenster -->
                <div class="hx-par absolute inset-x-[2%] top-[14%]" style="--k: 1">
                    <div class="hx-rise" style="--d: 600ms">
                        <div class="animate-float-soft">
                            <div class="win-border">
                                <div class="overflow-hidden rounded-[22px] bg-neutral-900/90 backdrop-blur-xl">

                                    <!-- Chrome -->
                                    <div class="flex items-center gap-3 border-b border-white/10 bg-white/5 px-4 py-3">
                                        <div class="flex gap-1.5">
                                            <span class="h-2.5 w-2.5 rounded-full bg-red-400/70"></span>
                                            <span class="h-2.5 w-2.5 rounded-full bg-yellow-400/70"></span>
                                            <span class="h-2.5 w-2.5 rounded-full bg-green-400/70"></span>
                                        </div>
                                        <div
                                            class="flex flex-1 items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 font-mono text-[11px] text-neutral-300">
                                            <LockClosedIcon class="h-3 w-3 text-brand" />
                                            app.deine-firma.at
                                        </div>
                                    </div>

                                    <!-- App-Layout: Sidebar + Inhalt -->
                                    <div class="flex">
                                        <div class="build flex w-[18%] flex-col items-center gap-3 border-r border-white/10 bg-black/20 py-5"
                                            style="--b: 1.0s">
                                            <span class="h-5 w-5 rounded-md bg-linear-to-br from-brand to-accent"></span>
                                            <span class="h-1.5 w-6 rounded-full bg-brand"></span>
                                            <span class="h-1.5 w-6 rounded-full bg-white/20"></span>
                                            <span class="h-1.5 w-6 rounded-full bg-white/20"></span>
                                            <span class="h-1.5 w-6 rounded-full bg-white/20"></span>
                                        </div>

                                        <div class="flex-1 space-y-3.5 p-4">
                                            <!-- Kennzahlen -->
                                            <div class="grid grid-cols-3 gap-2.5">
                                                <div v-for="(c, i) in 3" :key="c"
                                                    class="build rounded-xl border border-white/10 bg-white/5 p-2.5"
                                                    :style="{ '--b': 1.2 + i * 0.15 + 's' }">
                                                    <span class="mb-1.5 block h-1.5 w-1/2 rounded-full bg-white/25"></span>
                                                    <span class="block h-3 w-3/4 rounded-full"
                                                        :class="i === 1 ? 'bg-accent/80' : 'bg-brand/80'"></span>
                                                </div>
                                            </div>

                                            <!-- Diagramm -->
                                            <div class="build rounded-xl border border-white/10 bg-white/5 p-3" style="--b: 1.65s">
                                                <div class="flex h-14 items-end gap-1.5">
                                                    <i v-for="n in 10" :key="n" class="bar flex-1 rounded-t-sm bg-linear-to-t from-brand/20 to-brand"
                                                        :style="{ '--h': 25 + ((n * 41) % 70) + '%', '--i': n }"></i>
                                                </div>
                                            </div>

                                            <!-- Tabelle -->
                                            <div class="build space-y-2" style="--b: 1.9s">
                                                <div v-for="r in 3" :key="r"
                                                    class="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-2">
                                                    <span class="h-3.5 w-3.5 rounded-full bg-white/15"></span>
                                                    <span class="h-1.5 flex-1 rounded-full bg-white/15"></span>
                                                    <span class="h-3.5 w-9 rounded-full"
                                                        :class="r === 1 ? 'bg-brand/70' : 'bg-white/10'"></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Benachrichtigung -->
                <div class="hx-par absolute -right-2 top-[0%] w-[52%]" style="--k: 1.8">
                    <div class="hx-rise" style="--d: 900ms">
                        <div class="animate-float-soft-slow">
                            <div
                                class="rounded-2xl border border-white/10 bg-neutral-900/80 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl">
                                <p class="text-[11px] uppercase tracking-widest text-neutral-400">Neue Anmeldung</p>
                                <p class="mb-2 text-lg font-bold text-brand">Bestätigt ✓</p>
                                <p class="font-mono text-[11px] text-neutral-400">E-Mail ist raus</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Code -->
                <div class="hx-par absolute -left-6 bottom-[4%]" style="--k: 2.2">
                    <div class="hx-rise" style="--d: 1050ms">
                        <div class="animate-float-soft">
                            <div
                                class="rounded-2xl border border-white/10 bg-neutral-900/85 p-4 pr-6 font-mono text-[12px] leading-relaxed shadow-2xl shadow-black/50 backdrop-blur-xl">
                                <p><span class="text-brand">Route</span>::get(<span class="text-accent">'/app'</span>)</p>
                                <p><span class="text-neutral-500">// deine Logik</span></p>
                                <p><span class="text-brand">return</span> inertia(<span class="text-accent">'Dashboard'</span>)<span class="caret"></span></p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Chips -->
                <div class="hx-par absolute bottom-[12%] right-[0%]" style="--k: 1.4">
                    <div class="hx-rise" style="--d: 1150ms">
                        <div class="animate-float-soft-slow">
                            <div
                                class="flex items-center gap-2 rounded-full border border-white/10 bg-neutral-900/80 py-2 pl-3 pr-4 text-sm shadow-xl shadow-black/40 backdrop-blur-xl">
                                <DevicePhoneMobileIcon class="h-5 w-5 text-brand" />
                                Als App installierbar
                            </div>
                        </div>
                    </div>
                </div>

                <div class="hx-par absolute left-[6%] top-[3%]" style="--k: 1.2">
                    <div class="hx-rise" style="--d: 1250ms">
                        <div class="animate-float-soft-slow">
                            <div
                                class="flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 py-2 pl-3 pr-4 text-sm text-brand shadow-xl shadow-black/40 backdrop-blur-xl">
                                <CodeBracketIcon class="h-4 w-4" />
                                Laravel + Vue 3
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </HeroShell>
</template>

<script setup>
import { ArrowUpRightIcon, LockClosedIcon, DevicePhoneMobileIcon, CodeBracketIcon } from '@heroicons/vue/24/outline'
import HeroShell from '@/components/hero/HeroShell.vue'

const marquee = [
    'Laravel',
    'Vue 3',
    'Inertia.js',
    'MySQL',
    'Login & Rollen',
    'Eigener Adminbereich',
    'Als App installierbar',
    'Statt Excel & Zettelwirtschaft',
    'Persönlich aus Villach'
]
</script>

<style scoped>
.win-border {
    padding: 1.5px;
    border-radius: 24px;
    background: linear-gradient(135deg, rgb(31 171 171 / 0.9), rgb(255 255 255 / 0.08) 35%, rgb(255 255 255 / 0.04) 65%, rgb(245 165 36 / 0.7));
    box-shadow: 0 30px 80px -20px rgb(0 0 0 / 0.8), 0 0 80px -20px rgb(31 171 171 / 0.35);
}

/* Die App „baut“ sich nacheinander auf */
.build {
    opacity: 0;
    transform: translateY(14px) scale(0.97);
    animation: build 0.7s var(--b, 1s) cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.bar {
    height: var(--h);
    transform-origin: bottom;
    animation: grow 1.2s calc(1.7s + var(--i) * 60ms) cubic-bezier(0.16, 1, 0.3, 1) both;
}

.caret {
    display: inline-block;
    width: 7px;
    height: 14px;
    margin-left: 3px;
    vertical-align: -2px;
    background: var(--color-brand);
    animation: blink 1s step-end infinite;
}

@keyframes build {
    to {
        opacity: 1;
        transform: none;
    }
}

@keyframes grow {
    from {
        transform: scaleY(0);
    }
}

@keyframes blink {
    50% {
        opacity: 0;
    }
}

@media (prefers-reduced-motion: reduce) {

    .build,
    .bar,
    .caret {
        animation: none;
    }

    .build {
        opacity: 1;
        transform: none;
    }
}
</style>
