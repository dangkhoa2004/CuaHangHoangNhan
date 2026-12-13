<script setup lang="ts">
import { ref } from 'vue';
import LeadFallback from './LeadFallback.vue';
import { copyLead, submitLead, type LeadStatus } from '../lib/lead';

const contact = ref('');
const message = ref('');
const sending = ref(false);
const status = ref<LeadStatus | null>(null);
const sentFields = ref<Record<string, string>>({});
const copied = ref(false);

async function submit() {
  const value = contact.value.trim();
  if (!value || sending.value) return;
  sending.value = true;
  message.value = 'Đang gửi yêu cầu…';
  const fields = { 'Thông tin liên hệ': value, 'Trang gửi': location.pathname };
  sentFields.value = fields;
  status.value = await submitLead(fields);
  sending.value = false;
  if (status.value === 'sent') {
    message.value = 'Cảm ơn bạn, chuyên viên Hoàng Nhân sẽ liên hệ sớm.';
    contact.value = '';
    return;
  }
  message.value = '';
  copied.value = await copyLead(fields);
}
</script>
<template><section class="newsletter"><div><p class="eyebrow">TƯ VẤN CHỌN VẬT LIỆU</p><h2>Ý TƯỞNG CỦA BẠN<br/>BẮT ĐẦU TỪ ĐÂY.</h2><p>Để lại thông tin, chuyên viên Hoàng Nhân sẽ liên hệ tư vấn.</p></div><form class="lead-form" @submit.prevent="submit"><label for="lead-contact">NHẬP SỐ ĐIỆN THOẠI HOẶC EMAIL</label><div><input id="lead-contact" v-model="contact" placeholder="Số điện thoại / Email" required/><button type="submit" :disabled="sending">GỬI YÊU CẦU <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></button></div><small class="form-message" aria-live="polite">{{message}}</small><LeadFallback v-if="status === 'fallback' || status === 'error'" :fields="sentFields" :copied="copied" :failed="status === 'error'"/></form></section></template>
