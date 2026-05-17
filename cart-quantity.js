<script>
(function() {

  /* ── helper: thousand separator ── */
  function formatNumber(x) {
    var parts = parseFloat(x).toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  /* ── update row subtotal + sidebar totals ── */
  function updatePrices() {
    var grandTotal = 0;

    document.querySelectorAll('tr.cart_item').forEach(function(row) {
      var priceEl = row.querySelector('td.product-price .woocommerce-Price-amount bdi');
      var subEl   = row.querySelector('td.product-subtotal .woocommerce-Price-amount bdi');
      var qtyEl   = row.querySelector('input.qty');
      if (!priceEl || !subEl || !qtyEl) return;

      var unitPrice = parseFloat(priceEl.textContent.replace(/[^0-9.]/g, ''));
      var qty       = parseInt(qtyEl.value) || 1;
      var subtotal  = unitPrice * qty;
      grandTotal   += subtotal;

      var sym = priceEl.querySelector('.woocommerce-Price-currencySymbol')
                  ? priceEl.querySelector('.woocommerce-Price-currencySymbol').outerHTML
                  : '$';
      subEl.innerHTML = sym + formatNumber(subtotal);
    });

    /* update sidebar subtotal + total */
    document.querySelectorAll('.cart_totals .shop_table .woocommerce-Price-amount bdi').forEach(function(el) {
      var sym = el.querySelector('.woocommerce-Price-currencySymbol')
                  ? el.querySelector('.woocommerce-Price-currencySymbol').outerHTML
                  : '$';
      el.innerHTML = sym + formatNumber(grandTotal);
    });
  }

  /* ── auto submit Update Cart after 800ms ── */
  var updateTimer = null;
  function triggerCartUpdate() {
    clearTimeout(updateTimer);
    updateTimer = setTimeout(function() {
      var btn = document.querySelector('button[name="update_cart"], input[name="update_cart"]');
      if (btn) { btn.removeAttribute('disabled'); btn.click(); }
    }, 800);
  }

  /* ── inject −/+ buttons ── */
  function injectQtyButtons() {
    document.querySelectorAll('.woocommerce .quantity').forEach(function(wrapper) {
      if (wrapper.querySelector('.qty-btn-minus')) return;
      var qtyInput = wrapper.querySelector('input.qty');
      if (!qtyInput) return;

      var minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'qty-btn-minus';
      minusBtn.textContent = '−';
      minusBtn.setAttribute('aria-label', 'Decrease quantity');

      var plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'qty-btn-plus';
      plusBtn.textContent = '+';
      plusBtn.setAttribute('aria-label', 'Increase quantity');

      wrapper.insertBefore(minusBtn, qtyInput);
      qtyInput.insertAdjacentElement('afterend', plusBtn);

      minusBtn.addEventListener('click', function() {
        var val = parseInt(qtyInput.value) || 0;
        var min = parseInt(qtyInput.getAttribute('min')) || 0;
        if (val > min) {
          qtyInput.value = val - 1;
          qtyInput.dispatchEvent(new Event('change', { bubbles: true }));
          updatePrices();
          triggerCartUpdate();
        }
      });

      plusBtn.addEventListener('click', function() {
        var val = parseInt(qtyInput.value) || 0;
        var max = parseInt(qtyInput.getAttribute('max')) || 9999;
        if (val < max) {
          qtyInput.value = val + 1;
          qtyInput.dispatchEvent(new Event('change', { bubbles: true }));
          updatePrices();
          triggerCartUpdate();
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function() {
    injectQtyButtons();
    var body = document.querySelector('body');
    if (body) {
      var observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
          if (mutation.addedNodes.length) {
            injectQtyButtons();
          }
        });
      });
      observer.observe(body, { childList: true, subtree: true });
    }
  });

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    injectQtyButtons();
  }

})();






document.addEventListener("DOMContentLoaded", () => {
    const returnToShopLink = document.querySelector(".return-to-shop a.button");
    if (returnToShopLink) {
        returnToShopLink.href = `${window.location.origin}/products`;
    }
});
</script>