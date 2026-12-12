(() => {
  const header = document.querySelector('[data-header]');
  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 32);
  updateHeader(); window.addEventListener('scroll', updateHeader, { passive: true });
  const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '×' : '☰'; });
  const modal = document.querySelector('.qa-modal');
  document.querySelectorAll('.qa-card').forEach((card) => card.addEventListener('click', () => { modal.querySelector('h3').textContent = card.dataset.question; modal.querySelector('.modal-answer').textContent = card.dataset.answer; modal.showModal(); }));
  modal?.querySelector('.modal-close')?.addEventListener('click', () => modal.close());
  modal?.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  document.querySelectorAll('[data-lead-form]').forEach((form) => form.addEventListener('submit', async (e) => {
    e.preventDefault(); const input = form.querySelector('[name="contact"]'); const message = form.querySelector('.form-message'); const value = input.value.trim(); const isEmail = value.includes('@');
    const payload = { [isEmail ? 'email' : 'phone']: value, sourcePage: location.pathname };
    message.textContent = 'Đang gửi thông tin…';
    try { const response = await fetch(`${window.GACHMENHOANGNHAN_API || ''}/api/public/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Gửi chưa thành công'); message.textContent = data.message || 'Cảm ơn bạn, chúng tôi sẽ liên hệ sớm.'; form.reset(); }
    catch (err) { message.textContent = err.message || 'Chưa thể gửi. Vui lòng gọi 0777 08 18 38.'; }
  }));
})();
