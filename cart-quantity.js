<script>
(function() {

  const formatNumber = (x) => {
    const parts = parseFloat(x).toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  const updatePrices = () => {
    let grandTotal = 0;

    document.querySelectorAll('tr.cart_item').forEach((row) => {
      const priceEl = row.querySelector('td.product-price .woocommerce-Price-amount bdi');
      const subEl   = row.querySelector('td.product-subtotal .woocommerce-Price-amount bdi');
      const qtyEl   = row.querySelector('input.qty');
      if (!priceEl || !subEl || !qtyEl) return;

      const unitPrice = parseFloat(priceEl.textContent.replace(/[^0-9.]/g, ''));
      const qty       = parseInt(qtyEl.value) || 1;
      const subtotal  = unitPrice * qty;
      grandTotal     += subtotal;

      const sym = priceEl.querySelector('.woocommerce-Price-currencySymbol')?.outerHTML ?? '$';
      subEl.innerHTML = sym + formatNumber(subtotal);
    });

    document.querySelectorAll('.cart_totals .shop_table .woocommerce-Price-amount bdi').forEach((el) => {
      const sym = el.querySelector('.woocommerce-Price-currencySymbol')?.outerHTML ?? '$';
      el.innerHTML = sym + formatNumber(grandTotal);
    });
  };

  let updateTimer = null;

  const triggerCartUpdate = () => {
    clearTimeout(updateTimer);
    updateTimer = setTimeout(() => {
      const btn = document.querySelector('button[name="update_cart"], input[name="update_cart"]');
      if (btn) { btn.removeAttribute('disabled'); btn.click(); }
    }, 800);
  };

  const injectQtyButtons = () => {
    document.querySelectorAll('.woocommerce .quantity').forEach((wrapper) => {
      if (wrapper.querySelector('.qty-btn-minus') || wrapper.querySelector('.qty-btn-plus')) return;

      const qtyInput = wrapper.querySelector('input.qty');
      if (!qtyInput) return;

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'qty-btn-minus';
      minusBtn.textContent = '−';
      minusBtn.setAttribute('aria-label', 'Decrease quantity');

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'qty-btn-plus';
      plusBtn.textContent = '+';
      plusBtn.setAttribute('aria-label', 'Increase quantity');

      wrapper.insertBefore(minusBtn, qtyInput);
      qtyInput.insertAdjacentElement('afterend', plusBtn);

      minusBtn.addEventListener('click', () => {
        const val = parseInt(qtyInput.value) || 0;
        const min = parseInt(qtyInput.getAttribute('min')) || 0;
        if (val > min) {
          qtyInput.value = val - 1;
          qtyInput.dispatchEvent(new Event('change', { bubbles: true }));
          updatePrices();
          triggerCartUpdate();
        }
      });

      plusBtn.addEventListener('click', () => {
        const val = parseInt(qtyInput.value) || 0;
        const max = parseInt(qtyInput.getAttribute('max')) || 9999;
        if (val < max) {
          qtyInput.value = val + 1;
          qtyInput.dispatchEvent(new Event('change', { bubbles: true }));
          updatePrices();
          triggerCartUpdate();
        }
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectQtyButtons();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) injectQtyButtons();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    injectQtyButtons();
  }

})();
</script>