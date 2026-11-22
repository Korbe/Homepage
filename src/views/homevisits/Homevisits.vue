<template>
  <Layout>

    <Hero />

    <HomeVisitProblemsSection />

    <HomeVisitWhySection />

    <ServiceProcessSection />

    <HomeVisitTrustSection />

    <HomeVisitPricingSection />

    <Faq />

    <Cta />

    <SocialSection />

  </Layout>
</template>
<script setup>
import Layout from '@/components/layout/Layout.vue';
import Hero from './components/Hero.vue';
import ServiceProcessSection from './components/ServiceProcessSection.vue';
import Cta from './components/Cta.vue';
import HomeVisitPricingSection from './components/HomeVisitPricingSection.vue';
import { useHead } from '@unhead/vue'
import { ldScript, faqNode } from '@/seo/jsonld.js'
import { homevisitsFaqs } from '@/faqs.js'

useHead({ script: [ldScript(faqNode(homevisitsFaqs))] })
import HomeVisitProblemsSection from './components/HomeVisitProblemsSection.vue';
import HomeVisitWhySection from './components/HomeVisitWhySection.vue';
import HomeVisitTrustSection from './components/HomeVisitTrustSection.vue';
import Faq from './components/Faq.vue';
import SocialSection from '../../components/SocialSection.vue';

useHead({
  title: 'PC Hilfe Villach - IT Hausbesuch & Gaming PC Builds | Ing. Korbitsch',
  meta: [
    {
      name: 'description',
      content: 'PC Hilfe in Villach direkt bei dir zu Hause. Unterstützung bei Computer-, Smartphone- und Druckerproblemen sowie individuelle Gaming PC Builds - verständlich, schnell und zuverlässig.'
    },

    // Open Graph
    {
      property: 'og:title',
      content: 'PC Hilfe Villach - IT Hausbesuch & Gaming PC Builds | Ing. Korbitsch'
    },
    {
      property: 'og:description',
      content: 'PC Hilfe bei dir vor Ort in Villach + individuelle Gaming PCs ohne Kompromisse. Schnell, verständlich und direkt gelöst.'
    },
    {
      property: 'og:image',
      content: 'https://korbitsch.at/images/logo.png'
    },
    {
      property: 'og:url',
      content: 'https://korbitsch.at/pc-hilfe'
    },
    {
      property: 'og:type',
      content: 'website'
    },

    // SEO Basics
    {
      name: 'robots',
      content: 'index, follow'
    }
  ],
  link: [
    {
      rel: 'canonical',
      href: 'https://korbitsch.at/pc-hilfe'
    }
  ]
})
</script>