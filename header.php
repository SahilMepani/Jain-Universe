<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-K3L92JM');</script>
  <!-- End Google Tag Manager -->

  <!-- HTML Boilerplte v6.01 -->
  <meta charset="<?php bloginfo( 'charset' ); ?>" />
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <title><?php wp_title( '-', true, 'right' ); ?></title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- PWA - A2HS -->
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="Add to Home">
  <!-- Favicons -->
  <link rel="apple-touch-icon" sizes="180x180" href="<?php echo get_template_directory_uri(); ?>/apple-touch-icon.png">
  <link rel="icon" type="image/png" sizes="32x32" href="<?php echo get_template_directory_uri(); ?>/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="<?php echo get_template_directory_uri(); ?>/favicon-16x16.png">
  <!-- PWA -->
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="application-name" content="JainUniverse">
  <meta name="apple-mobile-web-app-title" content="JainUniverse">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <link rel="manifest" href="<?php echo home_url(); ?>/manifest.json">
  <link rel="mask-icon" href="<?php echo get_template_directory_uri(); ?>/safari-pinned-tab.svg" color="#fac900">
  <meta name="msapplication-starturl" content="/?utm_source=homescreen">
  <meta name="msapplication-TileColor" content="#da532c">
  <meta name="theme-color" content="#fac900">
  <!-- Favicons -->
  <link rel="apple-touch-icon" sizes="180x180" href="<?php echo get_template_directory_uri(); ?>/apple-touch-icon.png">
  <link rel="icon" type="image/png" sizes="32x32" href="<?php echo get_template_directory_uri(); ?>/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="<?php echo get_template_directory_uri(); ?>/favicon-16x16.png">
  <link rel="profile" href="https://gmpg.org/xfn/11" />
  <?php if ( is_singular() && pings_open( get_queried_object() ) ) : ?>
    <link rel="pingback" href="<?php bloginfo( 'pingback_url' ); ?>">
  <?php endif; ?>
  <?php wp_head(); ?>
</head>

<body <?php body_class( 'site-wrapper' ); ?>>

<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K3L92JM"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->

<header class="site-header" role="banner">

  <section class="header-navigation-section clearfix">
    <div class="container">
      <div class="header-logo">
        <a href="<?php echo esc_url( home_url() ); ?>" title="<?php esc_attr_e( get_bloginfo( 'name' ) ); ?>" aria-label="Go to Home" <?php echo (is_front_page()) ? 'aria-current="page"' : ''; ?> class="ripple-light">
          <span><?php bloginfo('description'); ?></span>
        </a>
      </div>

      <div class="header-actions-block">
        <button id="toggle-share" class="btn ripple-light" aria-label="<?php _e( 'Share', 'tse' ); ?>" aria-haspopup="true" aria-controls="header-share" aria-expanded="false">
          <i class="icon-share icon-font-before"></i>
        </button>
      </div> <!-- .header-actions-block -->

      <button class="btn header-nav-toggle icon-font-before" aria-label="<?php _e( 'show primary navigation', 'tse' ); ?>" aria-haspopup="true" aria-expanded="false" aria-controls="siteMenu"><?php _e( 'Menu', 'tse' ); ?></button>

      <nav class="header-nav cleafix" role="navigation" aria-label="<?php _e( 'primary navigation', 'tse' ); ?>">
        <button class="btn header-nav-close icon-font-before" aria-label="<?php _e( 'close primary navigation' ); ?>" aria-haspopup="true" aria-expanded="true" aria-controls="siteMenu"></button>
        <?php wp_nav_menu( array(
          'theme_location' => 'header-menu',
          'container' => 'false',
          'menu_class' => 'header-nav-parent-menu',
          'items_wrap'	=> '<ul id="siteMenu" class="%2$s">%3$s</ul>',
          )
        ); ?>

      </nav> <!-- .header-nav -->
    </div> <!-- .container -->
  </section> <!-- .header-navigation-section -->

  <section id="header-share" class="header-share-section clearfix">
    <div class="container">
      <ul>
        <li><span class="label">Share:</span></li>
        <li>
          <a href="https://facebook.com/sharer/sharer.php?u=<?php echo urlencode( get_permalink() ); ?>" target="_blank" aria-label="<?php _e( 'Share via Facebook', 'tse' ); ?>" rel="noreferrer noopener" class="ripple-light">
            <i class="icon icon-facebook"></i>
          </a>
        </li>
        <li>
          <a href="https://twitter.com/intent/tweet/?text=<?php echo urlencode( get_bloginfo( 'description' ) ); ?>&amp;url=<?php echo urlencode( get_permalink() ); ?>" target="_blank" aria-label="<?php _e( 'Share via Twitter', 'tse' ); ?>" rel="noreferrer noopener" class="ripple-light">
            <i class="icon icon-twitter"></i>
          </a>
        </li>
        <li>
          <a href="mailto:?subject=<?php echo urlencode( get_the_title() ); ?>&amp;body=<?php echo urlencode( get_bloginfo( 'description' ) ); ?> <?php echo urlencode( get_permalink() ); ?>" target="_blank" aria-label="<?php _e( 'Share via Email', 'tse' ); ?>" rel="noreferrer noopener" class="ripple-light">
            <i class="icon icon-mail"></i>
          </a>
        </li>
        <li>
          <a href="https://pinterest.com/pin/create/button/?url=<?php echo urlencode( get_permalink() ); ?>&amp;media=<?php echo urlencode( get_permalink() ); ?>&amp;description=Explore%20Jain%20Prachin%20Temples.%20Tithis%20and%20Kalyanak%20Calendars%2C%20Pravachans%2C%20Stavans%2C%20and%20Books" target="_blank" aria-label="<?php _e( 'Share via Pinterest', 'tse' ); ?>" rel="noreferrer noopener" class="ripple-light">
            <i class="icon icon-pinterest"></i>
          </a>
        </li>
        <li>
          <a href="web.whatsapp.com:/send?text=<?php echo urlencode( get_bloginfo( 'description' ) ); ?> <?php echo urlencode( get_permalink() ); ?>" target="_blank" aria-label="<?php _e( 'Share via Whatsapp', 'tse' ); ?>" rel="noreferrer noopener" class="ripple-light">
            <i class="icon icon-whatsapp"></i>
          </a>
        </li>
      </ul> <!-- .social-icons -->
    </div> <!-- .container -->
  </section> <!-- .header-share-section -->

</header> <!-- .site-header -->

<main class="site-content" role="main">

<!-- Common Add to Homescreen Template -->
<div class="ath-block">
  <div class="ath-body">
    <img src="" alt="PWA" class="ath-logo">
    <div class="ath-title">
      <p></p>
    </div>
      <div class="ath-btns-block">
        <button class="btn btn-no"></button>
        <button class="btn btn-yes"></button>
      </div> <!-- .ath-btns-block -->
    </div>
  </div>
</div>

<script>
  var ath = addToHomescreen( {
    appName: "JainUniverse",
    // displayPace: 0,
    // debug: "ipad",
    lifespan: 15,
    logging: true,
    // startDelay: 15, does not work
    // autostart: false, does not work
    minSessions: 1,
    athWrapper: ".ath-block",
    showClasses: [ "animated", "d-block" ],
    showClass: "d-block",
    hideClass: "d-none",
    promptDlg: {
      title: ".ath-title",
      body: ".ath-body",
      logo: ".ath-logo",
      cancel: ".btn-no",
      install: ".btn-yes",
      action: {
        "ok": "Yes",
        "cancel": "No"
      }
    },
    customPrompt: {
      title: "Add to Home screen",
			src: "<?php echo get_template_directory_uri(); ?>/android-chrome-512x512.png",
			cancelMsg: "No",
			installMsg: "Yes"
    },
    customCriteria: true,
  } );
  // ath.clearSession();
</script>
<script>
  if ( "serviceWorker" in navigator ) {
    navigator.serviceWorker.register( "/sw.js" )
      .then( function ( registration ) { // Registration was successful
      console.log( "ServiceWorker registration successful with scope: ", registration.scope );
    } ).catch( function ( err ) { // registration failed :(
      console.log( "ServiceWorker registration failed: ", err );
    } );
  }
</script>