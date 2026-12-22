<template>
    <section class="wa-section wa-section-alt">
        <div class="wa-glow -left-40 top-1/3"></div>

        <div class="wa-wrap">

            <div v-reveal class="wa-head">
                <p class="wa-pill">Was ich baue</p>
                <h2 class="wa-title">
                    Web-Apps für <span class="wa-grad">jeden Anwendungsfall</span>
                </h2>
                <p class="wa-lead">
                    Ob Verein, Selbstständiger oder Unternehmen: Alles, was Daten, Benutzer und Abläufe
                    hat, lässt sich als Web-App umsetzen. Das sind typische Einsatzgebiete.
                </p>
            </div>

            <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article v-for="(c, i) in cases" :key="c.title" v-reveal="{ delay: i * 80 }" v-spot
                    class="wa-card p-8 lg:p-9">

                    <span class="wa-big" aria-hidden="true">0{{ i + 1 }}</span>

                    <span class="wa-icon mb-6">
                        <component :is="c.icon" class="h-6 w-6" />
                    </span>

                    <h3 class="mb-4 text-xl font-semibold">{{ c.title }}</h3>
                    <p class="leading-relaxed text-neutral-400">{{ c.text }}</p>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup>
import {
    ChartBarSquareIcon,
    ClipboardDocumentCheckIcon,
    DocumentTextIcon,
    TableCellsIcon,
    UserGroupIcon,
    Squares2X2Icon
} from '@heroicons/vue/24/outline'
import '@fontsource-variable/bricolage-grotesque'
import '@/styles/spotlight.css'

const cases = [
    {
        title: 'Verwaltung & Mitglieder',
        text: 'Vereine, Teams oder Kunden mit Login: Mitglieder, Termine und Inhalte pflegst du selbst in einem eigenen Adminbereich.',
        icon: UserGroupIcon
    },
    {
        title: 'Anmeldesysteme',
        text: 'Online-Anmeldungen mit allen Angaben, Zu- oder Absage per Klick, automatischer Bestätigung per E-Mail und auf Wunsch digitaler Unterschrift.',
        icon: ClipboardDocumentCheckIcon
    },
    {
        title: 'Ersatz für Excel',
        text: 'Aus verstreuten Tabellen wird ein System mit einer Datenquelle, Suche, Filtern und klaren Zugriffsrechten.',
        icon: TableCellsIcon
    },
    {
        title: 'Plattformen & SaaS',
        text: 'Eigene Plattformen mit Benutzerkonten, Daten und Funktionen, die Nutzer wirklich täglich verwenden.',
        icon: Squares2X2Icon
    },
    {
        title: 'Content-Systeme',
        text: 'Neuigkeiten, Galerien oder sogar Audio-Uploads pflegen und automatisch auf der Seite darstellen.',
        icon: DocumentTextIcon
    },
    {
        title: 'Dashboards & Auswertungen',
        text: 'Kennzahlen, Statistiken und Berichte auf einen Blick, genau so, wie du sie für Entscheidungen brauchst.',
        icon: ChartBarSquareIcon
    }
]
</script>

<style scoped>
.wa-big {
    position: absolute !important;
    right: 1.5rem;
    top: 0.6rem;
    font-family: 'Bricolage Grotesque Variable', ui-sans-serif, sans-serif;
    font-size: 5.5rem;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.05em;
    color: transparent;
    -webkit-text-stroke: 1.5px rgb(255 255 255 / 0.1);
    transition: -webkit-text-stroke-color 0.3s;
}

.wa-card:hover .wa-big {
    -webkit-text-stroke-color: rgb(31 171 171 / 0.6);
}
</style>
