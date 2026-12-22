<template>
    <section class="wa-section">
        <div class="wa-glow -bottom-40 -left-40"></div>

        <div class="wa-wrap">

            <div v-reveal class="wa-head">
                <p class="wa-pill">Was drinsteckt</p>
                <h2 class="wa-title">
                    Web-Apps können <span class="wa-grad">verdammt viel</span>
                </h2>
                <p class="wa-lead">
                    Eine Web-App ist keine Website mit Formular. Sie ist ein echtes System im Browser,
                    das für dich arbeitet. Das sind Bausteine, die ich regelmäßig einsetze.
                </p>
            </div>

            <!-- Bento -->
            <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
                <article v-for="(b, i) in items" :key="b.title" v-reveal="{ delay: i * 70 }" v-spot
                    class="wa-card flex flex-col p-8" :class="b.span">

                    <span class="wa-icon mb-6">
                        <component :is="b.icon" class="h-6 w-6" />
                    </span>

                    <h3 class="mb-3 text-xl font-semibold">{{ b.title }}</h3>
                    <p class="leading-relaxed text-neutral-400">{{ b.text }}</p>

                    <!-- Mini-Visual nur für die großen Karten -->
                    <div v-if="b.visual === 'bars'" class="wa-bars mt-8" aria-hidden="true">
                        <i v-for="n in 12" :key="n" :style="{ '--h': 20 + ((n * 37) % 70) + '%', '--i': n }"></i>
                    </div>
                    <div v-else-if="b.visual === 'roles'" class="mt-8 space-y-2" aria-hidden="true">
                        <div class="flex items-center gap-3 rounded-xl border border-brand/40 bg-brand/10 px-4 py-2.5 text-sm">
                            <span class="font-bold text-brand">Admin</span>
                            <span class="h-2 flex-1 rounded-full bg-white/20"></span>
                        </div>
                        <div class="flex items-center gap-3 rounded-xl border border-white/5 px-4 py-2.5 text-sm opacity-60">
                            <span class="text-neutral-400">Mitglied</span>
                            <span class="h-2 w-2/3 rounded-full bg-white/10"></span>
                        </div>
                    </div>
                </article>
            </div>

            <!-- Aussage -->
            <div v-reveal class="wa-statement mt-14">
                <p class="text-xl font-medium leading-relaxed md:text-2xl">
                    Eine Web-App ist kein Kostenpunkt -
                    <span class="wa-grad">sie ist ein Werkzeug, das dir jeden Tag Zeit zurückgibt.</span>
                </p>
            </div>
        </div>
    </section>
</template>

<script setup>
import {
    ArrowsUpDownIcon,
    ChartBarIcon,
    DevicePhoneMobileIcon,
    EnvelopeIcon,
    PencilSquareIcon,
    ShieldCheckIcon
} from '@heroicons/vue/24/outline'
import '@fontsource-variable/bricolage-grotesque'
import '@/styles/spotlight.css'

const items = [
    {
        title: 'Login, Rollen & Rechte',
        text: 'Jeder sieht und darf nur das, was er soll. Mit Schutz vor zu vielen Anmelde- und Login-Versuchen und sauberer Benutzerverwaltung.',
        icon: ShieldCheckIcon,
        span: 'lg:col-span-4',
        visual: 'roles'
    },
    {
        title: 'Als App installierbar',
        text: 'Auf Wunsch lässt sich die Web-App wie eine App am Handy installieren, mit eigener Hinweisseite ohne Internetverbindung.',
        icon: DevicePhoneMobileIcon,
        span: 'lg:col-span-2'
    },
    {
        title: 'Eigener Adminbereich',
        text: 'Inhalte, Termine, Mitglieder oder Galerie pflegst du selbst, ohne Programmierkenntnisse. Sortieren geht per Drag & Drop.',
        icon: PencilSquareIcon,
        span: 'lg:col-span-2'
    },
    {
        title: 'E-Mails im eigenen Design',
        text: 'Bestätigungen, Zu- und Absagen gehen automatisch oder mit einem Klick raus, im Look deines Unternehmens.',
        icon: EnvelopeIcon,
        span: 'lg:col-span-2'
    },
    {
        title: 'Statistik & Auswertung',
        text: 'Aufrufe, Herkunft, Geräte oder deine eigenen Kennzahlen auf einen Blick, datenschutzkonform.',
        icon: ChartBarIcon,
        span: 'lg:col-span-2',
        visual: 'bars'
    },
    {
        title: 'Drag & Drop, Uploads, Unterschrift',
        text: 'Dateien und Bilder hochladen, Einträge einfach sortieren, Unterschriften direkt am Bildschirm: Die Bedienung soll sich leicht anfühlen, nicht nach Arbeit.',
        icon: ArrowsUpDownIcon,
        span: 'lg:col-span-6'
    }
]
</script>

<style scoped>
.wa-bars {
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
    height: 5.5rem;
}

.wa-bars i {
    flex: 1;
    height: var(--h);
    border-radius: 6px 6px 2px 2px;
    background: linear-gradient(to top, rgb(31 171 171 / 0.15), rgb(31 171 171 / 0.8));
    transform-origin: bottom;
    animation: grow 1.2s calc(var(--i) * 60ms) cubic-bezier(0.16, 1, 0.3, 1) both;
}

.wa-statement {
    padding: 3rem 2rem;
    text-align: center;
    border: 1px solid rgb(31 171 171 / 0.3);
    border-radius: 28px;
    background:
        radial-gradient(ellipse 60% 140% at 50% 120%, rgb(31 171 171 / 0.2), transparent 70%),
        rgb(255 255 255 / 0.02);
}

@keyframes grow {
    from {
        transform: scaleY(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .wa-bars i {
        animation: none;
    }
}
</style>
