<script>
document.addEventListener("DOMContentLoaded", () => {
    const productLinks = document.querySelectorAll(".woocommerce-orders-table td a, .woocommerce-table--order-details td a, table td a");

    productLinks.forEach(link => {
        const originalText = link.textContent.trim();

        if (originalText.length > 0 && !link.classList.contains('button')) {
            const slug = originalText
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');

            const newHref = `${window.location.origin}/${slug}`;
            link.href = newHref;
        }
    });
});
</script>