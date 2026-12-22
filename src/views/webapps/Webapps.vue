<template>
    <Layout>
        <Hero />

        <ProblemSolutionSection />

        <UseCasesSection />

        <FeaturesSection />

        <ProjectsSection />

        <WhenCustomDevelopment />

        <ProcessSection />

        <TechStackSection />

        <HostingSection />

        <Testimonial />

        <WebAppPricingSection />

        <WebsiteTeaser />

        <PricingCta />

        <Faq />

        <Cta />

        <SocialSection />

    </Layout>
</template>
<script setup>
import Layout from '@/components/layout/Layout.vue';
import SocialSection from '@/components/SocialSection.vue';
import Hero from './components/Hero.vue';
import ProblemSolutionSection from './components/ProblemSolutionSection.vue';
import UseCasesSection from './components/UseCasesSection.vue';
import FeaturesSection from './components/FeaturesSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import WhenCustomDevelopment from './components/WhenCustomDevelopment.vue';
import ProcessSection from './components/ProcessSection.vue';
import TechStackSection from './components/TechStackSection.vue';
import HostingSection from './components/HostingSection.vue';
import Testimonial from './components/Testimonial.vue';
import WebAppPricingSection from './components/WebAppPricingSection.vue';
import WebsiteTeaser from './components/WebsiteTeaser.vue';
import PricingCta from './components/PricingCta.vue';
import Faq from './components/Faq.vue';
import Cta from './components/Cta.vue';
import { useHead } from '@unhead/vue'
import { ldScript, faqNode } from '@/seo/jsonld.js'
import { webappFaqs } from '@/faqs.js'

useHead({
    script: [ldScript(faqNode(webappFaqs))],

    title: 'Web-App entwickeln lassen | Laravel & Vue in Villach - Lukas Korbitsch',

    meta: [
        {
            name: 'description',
            content: 'Maßgeschneiderte Web-Apps mit Laravel und Vue: Verwaltungssysteme, Anmeldeplattformen, Kundenportale und interne Tools statt Excel-Chaos. Individuell entwickelt in Villach, ohne Baukasten.'
        },

        // Open Graph
        {
            property: 'og:title',
            content: 'Web-App entwickeln lassen | Laravel & Vue - Lukas Korbitsch'
        },
        {
            property: 'og:description',
            content: 'Individuelle Web-Apps mit Login, Adminbereich und eigenen Abläufen. Statt Excel-Listen und Standardsoftware: ein System, das genau zu dir passt.'
        },
        {
            property: 'og:image',
            content: 'https://korbitsch.at/images/logo.png'
        },
        {
            property: 'og:url',
            content: 'https://korbitsch.at/webapps'
        },
        {
            property: 'og:type',
            content: 'website'
        },

        // Twitter
        {
            name: 'twitter:card',
            content: 'summary_large_image'
        },
        {
            name: 'twitter:title',
            content: 'Web-App entwickeln lassen | Laravel & Vue'
        },
        {
            name: 'twitter:description',
            content: 'Individuelle Web-Apps mit Laravel und Vue - statt Excel-Chaos und Standardsoftware.'
        },
        {
            name: 'twitter:image',
            content: 'https://korbitsch.at/images/logo.png'
        },

        // SEO Basics
        {
            name: 'robots',
            content: 'index, follow'
        },
        {
            name: 'author',
            content: 'Lukas Korbitsch'
        },
        {
            name: 'keywords',
            content: 'Web-App entwickeln lassen, Laravel Entwickler Österreich, Webanwendung entwickeln, Vereinsverwaltung Web-App, Excel ersetzen, SaaS Entwicklung Österreich, Vue Laravel Entwickler, Individualsoftware Villach'
        }
    ],

    link: [
        {
            rel: 'canonical',
            href: 'https://korbitsch.at/webapps'
        }
    ]
})
</script>
