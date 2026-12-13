<script setup lang="ts">
import { ref } from 'vue';
import PageHero from '../components/PageHero.vue';
import QuestionGrid from '../components/QuestionGrid.vue';
import LeadFallback from '../components/LeadFallback.vue';
import { questions as fallbackQuestions } from '../data';
import { copyLead, submitLead, type LeadStatus } from '../lib/lead';
import type { QuestionItem } from '../types';

const questions = ref<QuestionItem[]>(fallbackQuestions.map(([question, answer]) => ({ question, answer })));
const form = ref({ fullName: '', phone: '', email: '', note: '' });
const message = ref('');
const sending = ref(false);
const status = ref<LeadStatus | null>(null);
const sentFields = ref<Record<string, string>>({});
const copied = ref(false);

async function submit() {
  if (sending.value) return;
  sending.value = true;
  message.value = 'Đang gửi yêu cầu…';
  const fields = {
    'Họ tên': form.value.fullName.trim(),
    'Điện thoại': form.value.phone.trim(),
    Email: form.value.email.trim() || 'Chưa cung cấp',
    'Nhu cầu': form.value.note.trim() || 'Cần tư vấn thêm',
  };
  sentFields.value = fields;
  status.value = await submitLead(fields);
  sending.value = false;
  if (status.value === 'sent') {
    message.value = 'Cảm ơn bạn, chuyên viên Hoàng Nhân sẽ liên hệ sớm.';
    form.value = { fullName: '', phone: '', email: '', note: '' };
    return;
  }
  message.value = '';
  copied.value = await copyLead(fields);
}
</script>

<template>
  <main>
    <PageHero
      title="LIÊN HỆ HOÀNG NHÂN"
      eyebrow="CHÚNG TÔI LUÔN SẴN SÀNG LẮNG NGHE"
      description="Chia sẻ ý tưởng, đội ngũ của chúng tôi sẽ cùng bạn tìm giải pháp vật liệu phù hợp."
    />

    <section class="contact-connect" aria-labelledby="contact-title">
      <div class="contact-layout">
        <div class="contact-information">
          <p class="contact-kicker"><span></span> KẾT NỐI VỚI CHUYÊN VIÊN</p>
          <p class="contact-index">TƯ VẤN VẬT LIỆU · HẢI PHÒNG</p>
          <h2 id="contact-title">Cùng bạn chọn<br /><em>đúng chất liệu.</em></h2>
          <p class="contact-intro-copy">Từ một viên gạch đầu tiên đến tổng thể không gian, Hoàng Nhân sẵn sàng lắng nghe và tư vấn giải pháp phù hợp với nhu cầu của bạn.</p>

          <div class="contact-methods" aria-label="Thông tin liên hệ">
            <a class="contact-method" href="tel:0934219292">
              <span class="contact-method-icon"><font-awesome-icon class="ui-icon" icon="phone" aria-hidden="true" /></span>
              <span class="contact-method-copy"><small>GỌI TƯ VẤN</small><strong>0934 219 292</strong></span>
              <font-awesome-icon class="contact-method-arrow ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" />
            </a>
            <a class="contact-method" href="tel:0869032345">
              <span class="contact-method-icon"><font-awesome-icon class="ui-icon" icon="phone" aria-hidden="true" /></span>
              <span class="contact-method-copy"><small>HOTLINE</small><strong>0869 032 345</strong></span>
              <font-awesome-icon class="contact-method-arrow ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" />
            </a>
            <a class="contact-method" href="mailto:hello@gachmenhoangnhan.vn">
              <span class="contact-method-icon"><font-awesome-icon class="ui-icon" icon="envelope" aria-hidden="true" /></span>
              <span class="contact-method-copy"><small>EMAIL</small><strong>hello@gachmenhoangnhan.vn</strong></span>
              <font-awesome-icon class="contact-method-arrow ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" />
            </a>
          </div>

          <a class="contact-address" href="https://maps.app.goo.gl/TqEg57ARusxQWsiJ6" target="_blank" rel="noopener noreferrer">
            <span class="contact-address-icon"><font-awesome-icon class="ui-icon" icon="location-dot" aria-hidden="true" /></span>
            <span><small>GHÉ THĂM SHOWROOM</small><strong>Đại Lộc 5, Đại Hợp, Kiến Thụy,<br />TP. Hải Phòng</strong></span>
            <span class="contact-address-link">CHỈ ĐƯỜNG <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></span>
          </a>
        </div>

        <div class="contact-form-panel">
          <div class="contact-form-heading">
            <span class="contact-form-index">01 <i></i> 02</span>
            <p class="eyebrow">GỬI LỜI NHẮN CHO CHÚNG TÔI</p>
            <h3>Nhận tư vấn<br />theo nhu cầu của bạn.</h3>
            <p>Để lại thông tin, chuyên viên Hoàng Nhân sẽ liên hệ và hỗ trợ bạn sớm nhất.</p>
          </div>

          <form class="contact-form contact-form--refined" @submit.prevent="submit">
            <div class="contact-fields">
              <label class="contact-field">
                <span>HỌ VÀ TÊN <i>*</i></span>
                <input v-model="form.fullName" name="name" autocomplete="name" placeholder="Tên của bạn" required />
              </label>
              <label class="contact-field">
                <span>SỐ ĐIỆN THOẠI <i>*</i></span>
                <input v-model="form.phone" name="tel" type="tel" autocomplete="tel" inputmode="tel" placeholder="09xx xxx xxx" required />
              </label>
              <label class="contact-field contact-field--wide">
                <span>EMAIL <small>(KHÔNG BẮT BUỘC)</small></span>
                <input v-model="form.email" name="email" type="email" autocomplete="email" placeholder="email@cuaban.com" />
              </label>
              <label class="contact-field contact-field--wide">
                <span>BẠN ĐANG QUAN TÂM ĐIỀU GÌ?</span>
                <textarea v-model="form.note" name="note" placeholder="Ví dụ: chọn gạch lát nền cho nhà mới, cần tư vấn kích thước…" rows="4" />
              </label>
            </div>
            <div class="contact-form-actions">
              <button class="button button-dark" type="submit" :disabled="sending">GỬI YÊU CẦU <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></button>
              <small class="form-message" aria-live="polite">{{ message || 'Thông tin của bạn chỉ dùng để liên hệ tư vấn.' }}</small>
            </div>
            <LeadFallback v-if="status === 'fallback' || status === 'error'" :fields="sentFields" :copied="copied" :failed="status === 'error'" />
          </form>
        </div>
      </div>
    </section>

    <QuestionGrid :questions="questions" />
  </main>
</template>
