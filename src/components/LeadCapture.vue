<script setup lang="ts">
import { ref } from 'vue';
const contact=ref('');const message=ref('');
function submit(){const value=contact.value.trim();if(!value)return;const subject=encodeURIComponent('Yêu cầu tư vấn vật liệu');const body=encodeURIComponent(`Thông tin liên hệ: ${value}\nTrang gửi: ${location.pathname}`);location.href=`mailto:hello@gachmenhoangnhan.vn?subject=${subject}&body=${body}`;message.value='Ứng dụng email sẽ mở để bạn gửi yêu cầu.'}
</script>
<template><section class="newsletter"><div><p class="eyebrow">TƯ VẤN CHỌN VẬT LIỆU</p><h2>Ý TƯỞNG CỦA BẠN<br/>BẮT ĐẦU TỪ ĐÂY.</h2><p>Để lại thông tin, chuyên viên Hoàng Nhân sẽ liên hệ tư vấn.</p></div><form class="lead-form" @submit.prevent="submit"><label for="lead-contact">NHẬP SỐ ĐIỆN THOẠI HOẶC EMAIL</label><div><input id="lead-contact" v-model="contact" placeholder="Số điện thoại / Email" required/><button type="submit">GỬI YÊU CẦU <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></button></div><small class="form-message">{{message}}</small></form></section></template>
