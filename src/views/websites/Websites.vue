<template>
    <Layout>
        <Hero />

        <ProblemSolutionSection />

        <WhenCustomDevelopment />

        <WhyDifferentSection />

        <BenefitsSection />

        <ProjectsSection />

        <ProcessSection />

        <HostingSection />

        <TechStackSection />

        <Testimonial />

        <Pricing />

        <WebAppTeaser />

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
import WhenCustomDevelopment from './components/WhenCustomDevelopment.vue';
import WhyDifferentSection from './components/WhyDifferentSection.vue';
import BenefitsSection from './components/BenefitsSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import ProcessSection from './components/ProcessSection.vue';
import HostingSection from './components/HostingSection.vue';
import TechStackSection from './components/TechStackSection.vue';
import Testimonial from './components/Testimonial.vue';
import Pricing from './components/Pricing.vue';
import WebAppTeaser from './components/WebAppTeaser.vue';
import PricingCta from './components/PricingCta.vue';
import Faq from './components/Faq.vue';
import Cta from './components/Cta.vue';
import { useHead } from '@unhead/vue'
import { ldScript, faqNode } from '@/seo/jsonld.js'
import { websiteFaqs } from '@/faqs.js'

useHead({
    script: [ldScript(faqNode(websiteFaqs))],

    title: 'Website & Landingpage erstellen in Villach | Ohne Baukasten - Lukas Korbitsch',

    meta: [
        {
            name: 'description',
            content: 'Individuelle Websites und Landingpages in Villach - mit Vue entwickelt, schnell, SEO-optimiert und ohne WordPress oder Baukasten. Für Unternehmen, Selbstständige und Vereine, die online gefunden werden wollen.'
        },

        // Open Graph
        {
            property: 'og:title',
            content: 'Website & Landingpage erstellen in Villach - Lukas Korbitsch'
        },
        {
            property: 'og:description',
            content: 'Individuelle Websites und Landingpages ohne Baukasten: schnell, bei Google gefunden und exakt auf dein Unternehmen zugeschnitten.'
        },
        {
            property: 'og:image',
            content: 'https://korbitsch.at/images/logo.png'
        },
        {
            property: 'og:url',
            content: 'https://korbitsch.at/websites'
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
            content: 'Website & Landingpage erstellen in Villach'
        },
        {
            name: 'twitter:description',
            content: 'Websites und Landingpages ohne Baukasten - schnell, SEO-optimiert und individuell entwickelt.'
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
            content: 'Website erstellen Villach, Landingpage erstellen, Webdesign Villach, Unternehmenswebsite, Website ohne WordPress, Website Agentur Villach, Website Kärnten'
        }
    ],

    link: [
        {
            rel: 'canonical',
            href: 'https://korbitsch.at/websites'
        }
    ]
})
</script>
