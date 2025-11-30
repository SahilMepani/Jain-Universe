<?php get_header(); ?>

<section class="temple-gallery-slider-section">

  <div class="temple-gallery-slider" itemscope itemtype="http://schema.org/ImageGallery">

    <?php $i = 0; foreach( get_field( 'gallery' ) as $slide_image ) { $i++; ?>
      <div
        class="slide"
        data-index="<?php echo $i; ?>"
        itemprop="associatedMedia"
        itemscope itemtype="http://schema.org/ImageObject">
        <a
          href="<?php echo $slide_image['sizes']['w1920'] ?>"
          data-size="<?php echo $slide_image['sizes']['w1920-width']; ?>x<?php echo $slide_image['sizes']['w1920-height']; ?>"
          data-description="<?php echo $slide_image['description']; ?>" title="open in gallery"
          itemprop="contentUrl">
          <img
            data-flickity-lazyload-src="<?php echo wp_get_attachment_image_url( $slide_image['id'], 'h500' ) ?>"
            data-flickity-lazyload-srcset="<?php echo wp_get_attachment_image_srcset( $slide_image['id'], 'h500' ) ?>"
            sizes="<?php echo wp_get_attachment_image_sizes( $slide_image['id'], 'h500' ) ?>"
            alt="<?php echo $slide_image['alt']; ?>"
            width="<?php echo $slide_image['sizes']['h500-width']; ?>"
            height="<?php echo $slide_image['sizes']['h500-height']; ?>"
            class="img-responsive"
          />
        </a>
      </div> <!-- .slide -->
    <?php } ?>

  </div> <!-- .temple-gallery-slider -->

</section> <!-- .temple-gallery-slider-section -->

<?php if ( have_posts() ) : the_post(); ?>

<article id="post-<?php the_ID(); ?>" <?php post_class('clearfix'); ?>>

  <div class="temple-header-section">
    <header class="temple-header py-2 pt-md-4 pb-lg-4">
      <div class="container">

        <div class="tags-block mb-1-5 mb-md-2 clearfix">
            <span class="tag">
              <?php
                foreach( ( get_the_terms( $post->ID, 'mulnayak' ) ) as $mulnayak ) {
                  echo $mulnayak->name;
                }
              ?>
            </span>
          </div> <!-- .tags-block -->

        <h1 class="heading h3 mt-0 mb-0-5"><?php the_title(); ?></h1>
        <div class="terms-block">
          <?php
            foreach( ( get_the_terms( $post->ID, 'city' ) ) as $city ) {
              echo $city->name . ', ';
            }
            foreach( ( get_the_terms( $post->ID, 'state' ) ) as $state ) {
              echo $state->name;
            }
          ?>
        </div> <!-- .terms-block -->

        <ul class="temple-list-overview mt-3 mb-2">
          <li class="full-width">
            <span class="label">Location</span> <!-- .label -->
            <?php the_field('address'); ?>
          </li>
          <?php if ( ( get_field('video_link') != '' ) || ( get_field('audio_file') != '' ) ) { ?>
            <li class="is-split">
              <?php if ( get_field('video_link') != '' ) { ?>
                <div>
                  <i class="icon-cam icon-font-before icon"></i>
                  <a href="<?php the_field('video_link'); ?>" class="popup-video"><?php _e( 'Watch Video', 'tse' ); ?></a>
                </div>
              <?php } ?>
              <?php if ( get_field('audio_file') != '' ) { ?>
                <div>
                  <i class="icon-music icon-font-before icon"></i>
                  <a href="<?php the_field('audio'); ?>"><?php _e( 'Listen Audio', 'tse' ); ?></a>
                </div>
              <?php } ?>
            </li> <!-- .split -->
          <?php } ?>
          <?php $contacts = get_field('contacts') ?>
          <?php if ( $contacts = get_field('contacts') ) { ?>
            <li>
              <span class="label">Phone Number</span> <!-- .label -->
              <?php foreach( $contacts as $contact ) { ?>
                <?php echo $contact['number']; ?>
                <?php echo ($name = $contact['name']) ? '- ' . $name : ''; ?> <br />
              <?php } ?>
            </li>
          <?php } ?>
          <?php if ( get_field('accomodation') == 'yes' || get_field('food') == 'yes' ) { ?>
            <li>
            <span class="label">Available</span>
              <?php if ( get_field('accomodation') == 'yes' ) { ?>
                <?php _e( 'Dharmashala', 'tse' ); ?>
              <?php } ?>
              <?php if ( get_field('food') == 'yes' ) { ?>
                <?php _e( '| Bhojanshala', 'tse' ) ?>
              <?php } ?>
            </li>
          <?php } ?>
          <?php if ( get_field('nearest_railway_station') != '' ) { ?>
            <li>
              <span class="label">Railway Station</span>
              <?php the_field('nearest_railway_station'); ?> <span class="distance">- <?php the_field('nearest_railway_station_km'); ?> KM</span>
          </li>
          <?php } ?>
          <?php if ( get_field('nearest_airport') != '' ) { ?>
            <li>
              <span class="label">Airport</span>
              <?php the_field('nearest_airport'); ?> <span class="distance">- <?php the_field('nearest_airport_km'); ?> KM</
          </li>
          <?php } ?>
        </ul>

      </div> <!-- .container -->
    </header> <!-- .temple-header-section -->

    <?php if ( $single_map = get_field('single_map') ) { ?>
      <div class="temple-map-block">
        <iframe src="<?php echo $single_map; ?>" frameborder="0" style="border:0;" allowfullscreen="" aria-hidden="false" tabindex="0" loading="lazy"></iframe>
      </div>
    <?php } ?>
  </div> <!-- .header-section -->

  <section class="bg-brown-2 d-xl-none">
    <ul class="temple-content-slider-nav">
      <li>
        <button class="btn js-active ripple-dark" data-slide-index="0">
        <span><?php _e( 'History', 'tse' ); ?></span>
        </button>
      </li>
      <li>
        <button class="btn ripple-dark" data-slide-index="1">
        <span><?php _e( 'Nearest Tirth', 'tse' ); ?></span>
        </button>
      </li>
    </ul> <!-- .temple-details-slider-nav -->
  </section>

  <section class="temple-content-slider">

    <section class="history-section slide">

      <div class="container">
        <div class="inner-container py-3 py-lg-5">

          <h4 class="d-none d-xl-block">History</h4>

          <?php the_content(); ?>

        </div> <!-- .inner-container -->
      </div> <!-- .container -->

    </section> <!-- .history-section -->

    <?php if ( $tirths = get_field('nearest_tirth') ) { ?>
      <section class="nearest-tirth-section slide d-xl-flex">

        <div class="d-xl-flex flex-xl-column w-xl-100">
          <div class="container w-xl-100">
            <div class="inner-container py-3 py-lg-5">

              <h4 class="d-none d-xl-block">Nearest (Panch Tirth)</h4>

              <ul class="temple-list-overview">
                <?php foreach( $tirths as $tirth ) { ?>
                  <li>
                    <?php if ( $tirth['type'] == 'link' ) { ?>
                      <a href="<?php echo $tirth['link']['url']; ?>"><?php echo $tirth['link']['title']; ?></a>
                    <?php } else { ?>
                      <?php echo $tirth['text']; ?>
                    <?php } ?>
                    <span class="distance">(<?php echo $tirth['distance']; ?> <?php _e( 'KM', 'tse' ); ?>)</span>
                  </li>
                <?php } ?>
              </ul>

            </div> <!-- .inner-container -->
          </div> <!-- .container -->

          <?php if ( $nearest_tirth_map = get_field('nearest_tirth_map') ) { ?>
            <div class="nearest-map-block flex-xl-grow-1">
              <iframe src="<?php echo $nearest_tirth_map; ?>" frameborder="0" style="border:0;" allowfullscreen="" aria-hidden="false" tabindex="0" loading="lazy"></iframe>
            </div> <!-- .map-block -->
          <?php } ?>
        </div> <!-- .d-flex -->

      </section> <!-- .nearest-tirth-section -->
    <?php } ?>

  </section> <!-- .temple-content-slider -->

</article> <!-- .type-temple -->

<div class="single-type-nav">
  <div class="prev"><?php previous_post_link( '%link', __( 'Prev Tirth', 'tse' ) ); ?></div>
  <div class="next"><?php next_post_link( '%link', __( 'Next Tirth', 'tse' ) ); ?></div>
</div> <!-- .single-type-nav -->

<?php else : ?>

  <h2><?php _e( 'Not Found', 'tse' ); ?></h2>
  <p><?php _e( 'Sorry, but you are looking for something that isn&#8217;t here.', 'tse' ); ?></p>

<?php endif; ?>

<?php get_footer(); ?>