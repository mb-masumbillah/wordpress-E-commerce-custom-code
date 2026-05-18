/* ==========================================================================
   নতুন সমাধান: কার্ট খালি হলে ডিফল্ট নোটিশ মুছে উইজেট দেখানো এবং প্রোডাক্ট থাকলে লুকানো
   ========================================================================== */

/* .go-to-product eta className */


add_action('wp_footer', 'fix_custom_cart_empty_toggle');
function fix_custom_cart_empty_toggle() {
    ?>
    <style type="text/css">
        /* কার্টে প্রোডাক্ট থাকলে কাস্টম উইজেট সব পেজে ডিফল্টভাবে হাইড থাকবে */
        .go-to-product {
            display: none !important;
        }
        
        /* কার্ট যদি পুরোপুরি খালি হয়, তবে সিএসএস দিয়ে ডিফল্ট মেসেজ হাইড এবং আপনার উইজেট শো হবে */
        .woocommerce-cart .woocommerce.cart-empty,
        .woocommerce-cart .woocommerce-info,
        .woocommerce-cart .return-to-shop {
            display: none !important;
        }
    </style>

    <script type="text/javascript">
    jQuery(document).ready(function($) {
        function check_cart_status() {
            // কার্ট পেজে কোনো প্রোডাক্ট টেবিল বা রো আছে কি না তা দেখা
            var has_items = $('.shop_table.cart tbody tr.cart_item').length > 0;
            
            // যদি কার্ট খালি হয় অথবা ডিফল্ট empty মেসেজ ক্লাসের যেকোনো একটি চলে আসে
            if ( !has_items || $('.cart-empty').length > 0 || $('.woocommerce-info').length > 0 ) {
                // ডিফল্ট জিনিসগুলো মুছে আপনার উইজেট দেখাবে
                $('.woocommerce-info, .return-to-shop, .cart-empty').css('display', 'none', 'important');
                $('.go-to-product').attr('style', 'display: block !important');
            } else {
                // কার্টে প্রোডাক্ট থাকলে উইজেট হাইড থাকবে
                $('.go-to-product').attr('style', 'display: none !important');
            }
        }

        // পেজ লোড হওয়া মাত্রই রান করবে
        check_cart_status();

        // ব্যবহারকারী যখনই কার্ট পেজ থেকে প্রোডাক্ট ডিলিট (রিমুভ) করবে
        $(document).body.on('removed_from_cart updated_cart_totals', function() {
            setTimeout(function() {
                check_cart_status();
                // যদি ডিলিট করার পর পেজ রিলোড না হয়ে ডিফল্ট লেখা আসে, তবে জোরপূর্বক পেজ রিফ্রেশ করবে নিখুঁত ফলাফলের জন্য
                if ($('.cart-empty').length > 0) {
                    window.location.reload();
                }
            }, 200);
        });
        
        // প্রোডাক্ট পেজে 'অ্যাড টু কার্ট' করলে উইজেট সাথে সাথে হাইড হবে
        $(document).body.on('added_to_cart', function() {
            $('.go-to-product').attr('style', 'display: none !important');
        });
    });
    </script>
    <?php
}


/* ==========================================================================
   প্রোডাক্ট রিমুভ (×) বাটনে ক্লিক করলে সরাসরি কার্ট পেজে রিডাইরেক্ট করার কোড
   ========================================================================== */

// ১. পিএইচপি ব্যাকএন্ড রিডাইরেক্ট: প্রোডাক্ট ডিলিট হওয়ার সাথে সাথে পেজ রিফ্রেশ করে কার্ট ইউআরএল-এ পাঠাবে
add_action( 'template_redirect', 'impress_cart_remove_redirect' );
function impress_cart_remove_redirect() {
    // যদি কার্ট পেজ হয় এবং ইউআরএল-এ remove_item (ডিলিট করার রিকোয়েস্ট) থাকে
    if ( is_cart() && isset( $_GET['remove_item'] ) ) {
        // ডিলিট প্রসেস শেষ করে সরাসরি মেইন কার্ট পেজে রিডাইরেক্ট করবে
        wp_safe_redirect( 'https://impresssystems.webfissure.com/cart/' );
        exit;
    }
}

// ২. ফ্রন্টএন্ড জেকোয়েরি: রিমুভ বাটনের ডিফল্ট AJAX একশন ব্লক করে সরাসরি ইউআরএল-এ হিট করানো
add_action( 'wp_footer', 'impress_cart_remove_js_script' );
function impress_cart_remove_js_script() {
    if ( is_cart() ) { // শুধু কার্ট পেজে রান হবে
        ?>
        <script type="text/javascript">
        jQuery(document).ready(function($) {
            // রিমুভ (×) বাটনে ক্লিক করলে WooCommerce-এর ভেতরের AJAX লক করে দেওয়া হচ্ছে
            $(document).on('click', '.product-remove a.remove', function(e) {
                e.preventDefault(); // ডিফল্ট AJAX প্রসেস থামিয়ে দেওয়া হলো
                
                var target_url = $(this).attr('href');
                if (target_url) {
                    // সরাসরি ব্রাউজারকে ওই ইউআরএল-এ রিডাইরেক্ট করা হচ্ছে
                    window.location.href = target_url;
                }
            });
        });
        </script>
        <?php
    }
}
