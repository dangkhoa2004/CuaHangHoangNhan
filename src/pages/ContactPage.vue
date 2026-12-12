<script setup lang="ts">
import { ref } from 'vue';
import PageHero from '../components/PageHero.vue';
import QuestionGrid from '../components/QuestionGrid.vue';
import { questions as fallbackQuestions } from '../data';
import type { QuestionItem } from '../types';

const questions = ref<QuestionItem[]>(fallbackQuestions.map(([question, answer]) => ({ question, answer })));
const form=ref({fullName:'',phone:'',email:'',note:''});
const message=ref('');

function submit(){const subject=encodeURIComponent('Yêu cầu tư vấn vật liệu');const body=encodeURIComponent(`Họ tên: ${form.value.fullName}\nĐiện thoại: ${form.value.phone}\nEmail: ${form.value.email}\nNhu cầu: ${form.value.note}`);message.value='Ứng dụng email sẽ mở để bạn gửi yêu cầu.';location.href=`mailto:hello@gachmenhoangnhan.vn?subject=${subject}&body=${body}`}
</script>
<template><main><PageHero title="LIÊN HỆ HOÀNG NHÂN" eyebrow="CHÚNG TÔI LUÔN SẴN SÀNG LẮNG NGHE" description="Chia sẻ ý tưởng, đội ngũ của chúng tôi sẽ cùng bạn tìm giải pháp vật liệu phù hợp."/><section class="content-area"><div class="detail-grid"><div><p class="eyebrow">KẾT NỐI VỚI CHUYÊN VIÊN</p><h2>Hãy kể chúng tôi nghe<br/>về không gian của bạn.</h2><p>Hotline: <a href="tel:0934219292">0934 219 292</a><br/>Email: hello@gachmenhoangnhan.vn</p><p>Showroom TP. Hồ Chí Minh<br/>Showroom Hà Nội<br/>Kho miền Nam &amp; miền Bắc</p></div><form class="contact-form" @submit.prevent="submit"><input v-model="form.fullName" placeholder="Họ và tên" required/><input v-model="form.phone" placeholder="Số điện thoại"/><input v-model="form.email" type="email" placeholder="Email"/><textarea v-model="form.note" placeholder="Chia sẻ nhu cầu của bạn" rows="5"/><button class="button button-dark">GỬI YÊU CẦU <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></button><small class="form-message">{{message}}</small></form></div></section><QuestionGrid :questions="questions"/></main></template>
