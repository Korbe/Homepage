<template>
  <router-view />
</template>
<script setup>
import { useHead } from '@unhead/vue'
import { ldScript, siteGraph } from '@/seo/jsonld.js'

// Unternehmen, Person, Website und Leistungen als JSON-LD auf jeder Seite
useHead({ script: [ldScript(siteGraph())] })
</script>
