document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('orderForm');
  const phone = '966500000000';

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const meds = document.getElementById('meds').value.trim();
      const details = document.getElementById('details').value.trim();

      const message = `مرحبا، أريد طلب دواء/مادة من الصيدلية.%0Aالاسم: ${encodeURIComponent(name)}%0Aالدواء: ${encodeURIComponent(meds)}%0Aملاحظات: ${encodeURIComponent(details || 'لا توجد')}`;
      const url = `https://wa.me/${phone}?text=${message}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }
});
