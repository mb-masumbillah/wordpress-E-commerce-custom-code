<script>
document.addEventListener("DOMContentLoaded", () => {
    const productLinks = document.querySelectorAll(".woocommerce-table--order-details .product-name a");

    productLinks.forEach(link => {
        const originalText = link.textContent.trim();

        if (originalText.length > 0) {
            const slug = originalText
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');

            const newHref = `${window.location.origin}/p/${slug}`;
            link.href = newHref;
        }
    });
});
</script>