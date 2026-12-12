<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { collections, posts, products, projects, questions } from '../data';
import type { HomeContent } from '../lib/content';
import { fetchHomeContent } from '../lib/content';
import HeroPanels from '../components/HeroPanels.vue';
import CollectionShowcase from '../components/CollectionShowcase.vue';
import ShowroomBento from '../components/ShowroomBento.vue';
import ProductSection from '../components/ProductSection.vue';
import PillarGrid from '../components/PillarGrid.vue';
import ProjectGrid from '../components/ProjectGrid.vue';
import JournalGrid from '../components/JournalGrid.vue';
import CommitmentBand from '../components/CommitmentBand.vue';
import StoneAndPartners from '../components/StoneAndPartners.vue';
import LeadCapture from '../components/LeadCapture.vue';
import { hero } from '../data';
const content=ref<HomeContent>({hero,collections,products,projects,posts,questions:questions.map(([question,answer])=>({question,answer}))});
onMounted(async()=>{content.value=await fetchHomeContent()});
</script>

<template><main><HeroPanels :items="content.hero"/><div class="brand-divider"><span>GẠCH MEN HOÀNG NHÂN</span><i>—</i><span>VẬT LIỆU KIẾN TRÚC</span></div><CollectionShowcase :items="content.collections"/><ShowroomBento/><ProductSection :products="content.products"/><PillarGrid/><ProjectGrid :projects="content.projects"/><JournalGrid :posts="content.posts"/><CommitmentBand/><StoneAndPartners/><LeadCapture/></main></template>
