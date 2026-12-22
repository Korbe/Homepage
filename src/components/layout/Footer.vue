<template>
    <footer class="bg-black py-12 text-center text-neutral-300 text-sm border-t border-neutral-800">

        <div class="flex justify-center pb-5">
            <RouterLink to="/" class="flex items-center gap-2">
                <img src="@/assets/logo-big-invert.svg" alt="Korbitsch.at" class="h-28 w-auto" />
            </RouterLink>
        </div>



        <Credit />

        <div class="container mx-auto px-6">
            <p>&copy; {{ currentYear }} Korbitsch.at. Alle Rechte vorbehalten.</p>

            <div class="mt-2 flex justify-center gap-4">
                <router-link to="/impressum" class="hover:text-neutral-300">
                    Impressum
                </router-link>

                <a href="/agb.pdf" target="_blank" rel="noopener" class="hover:text-neutral-300">
                    AGB
                </a>

                <router-link to="/datenschutz" class="hover:text-neutral-300">
                    Datenschutz
                </router-link>

                <button type="button" @click="resetCookieConsent" class="hover:text-neutral-300">
                    Cookie-Einstellungen
                </button>
            </div>
        </div>
    </footer>
</template>

<script setup>
import Credit from '../Credit.vue'
import { useCookieConsent } from '@/composables/useCookieConsent'

const currentYear = new Date().getFullYear()
const { reset: resetCookieConsent } = useCookieConsent()
</script>