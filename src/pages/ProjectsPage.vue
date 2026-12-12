<script setup lang="ts">
import PageHero from '../components/PageHero.vue';
import { projects } from '../data';
</script>

<template>
  <main class="projects-page">
    <PageHero
      title="DỰ ÁN TIÊU BIỂU"
      eyebrow="CÙNG KIẾN TẠO KHÔNG GIAN"
      description="Vật liệu Hoàng Nhân đồng hành cùng những công trình mang dấu ấn riêng."
    />

    <section class="project-archive" aria-labelledby="project-archive-title">
      <div class="archive-heading">
        <div>
          <p class="eyebrow">DẤU ẤN TỪ NHỮNG LỰA CHỌN TINH TUYỂN</p>
          <h2 id="project-archive-title">Không gian đẹp<br /><em>bắt đầu từ vật liệu.</em></h2>
        </div>
        <div class="archive-heading-note">
          <p>Mỗi công trình là một câu chuyện riêng về ánh sáng, chất liệu và nhịp sống.</p>
          <span class="archive-counter"><strong>{{ String(projects.length).padStart(2, '0') }}</strong><small>DỰ ÁN<br />TIÊU BIỂU</small></span>
        </div>
      </div>

      <div class="project-archive-grid">
        <RouterLink
          v-for="(project, index) in projects"
          :key="project.slug"
          class="archive-project-card"
          :class="{ 'archive-project-card--featured': index === 0 }"
          :to="`/du-an/${project.slug}`"
        >
          <span class="archive-project-image">
            <img :src="project.image" :alt="`${project.title} — ${project.location}`" loading="lazy" />
            <span class="archive-project-number">{{ String(index + 1).padStart(2, '0') }} <i></i> {{ String(projects.length).padStart(2, '0') }}</span>
            <span class="archive-project-arrow"><font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></span>
          </span>
          <span class="archive-project-meta"><span class="archive-project-location">{{ project.location }}</span><span class="archive-project-type">CÔNG TRÌNH ĐỒNG HÀNH</span></span>
          <strong class="archive-project-title">{{ project.title }}</strong>
          <span class="archive-project-summary">{{ project.summary }}</span>
        </RouterLink>
      </div>

      <div class="archive-cta">
        <p>Bạn đang chuẩn bị cho một công trình mới?</p>
        <RouterLink to="/lien-he">CÙNG TRAO ĐỔI VỚI HOÀNG NHÂN <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink>
      </div>
    </section>
  </main>
</template>
