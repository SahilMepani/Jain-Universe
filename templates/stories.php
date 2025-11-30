<?php /* Template Name: Stories */ ?>

<?php get_header(); ?>

<div class="container py-4 py-md-5">

  <h6>Listen to amazing "Dharma Kathas" by Shalibhadra bhai Shah. Updated every week.</h6>

  <?php
    // $paged = ( get_query_var('paged') ) ? get_query_var( 'paged' ) : 1;
    $args = array(
      'post_type'      => 'story',
      'posts_per_page' => -1,
      // 'orderby'     => 'menu_order',
      // 'order'       => 'ASC',
      // 'paged'          => $paged
    );
    $custom_query = new WP_Query( $args );
  ?>

  <?php if ( $custom_query->have_posts() ) : ?>
  <ul class="list-accordion-stories">
    <?php while ( $custom_query->have_posts() ) : $custom_query->the_post(); ?>

        <li>

          <h4 class="heading"><?php the_title(); ?></h4>

          <div class="content-block">
            <div class="inner-block">

              <?php the_content(); ?>

              <?php if ( $audio_file = get_field('audio_file') ) { ?>

                <?php echo do_shortcode('[audio m4a=' . $audio_file . ']'); ?>

                <div class="mt-3">
                  <a href="<?php the_field('audio_file'); ?>?view=download" download class="btn btn-md btn-yellow">Download</a>
                </div> <!-- .mt-3 -->

              <?php } ?>

            </div> <!-- .inner-block -->
          </div> <!-- .content-block -->

        </li>

      <?php endwhile; ?>

    </ul> <!-- .list-accordion-stories -->
    <?php wp_reset_postdata(); ?>

  <?php endif; ?>

</div> <!-- .container -->

<?php get_footer(); ?>