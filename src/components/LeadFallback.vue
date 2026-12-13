<script setup lang="ts">
import { computed } from 'vue';
import { contact } from '../contact';
import { leadMailto } from '../lib/lead';

const props = defineProps<{ fields: Record<string, string>; copied: boolean; failed?: boolean }>();
const mailto = computed(() => leadMailto(props.fields));
</script>

<template>
  <div class="lead-fallback" role="status">
    <p v-if="failed">Chưa gửi được yêu cầu. Bạn có thể gửi theo một trong các cách dưới đây.</p>
    <p v-else>Chọn cách gửi yêu cầu cho Hoàng Nhân:</p>
    <p v-if="copied" class="lead-fallback-note">Nội dung đã được sao chép, bạn chỉ cần dán vào Zalo.</p>
    <div class="lead-fallback-actions">
      <a :href="contact.zalo" target="_blank" rel="noopener noreferrer">NHẮN ZALO</a>
      <a :href="`tel:${contact.phone}`">GỌI {{ contact.phoneLabel }}</a>
      <a :href="mailto">GỬI EMAIL</a>
    </div>
  </div>
</template>
