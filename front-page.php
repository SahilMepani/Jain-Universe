<?php get_header(); ?>

<div class="container reset-sm-max-container py-md-5 py-lg-7">

  <div class="d-md-flex flex-md-wrap mx-md-n1-5">
    <?php
      $paged = ( get_query_var('paged') ) ? get_query_var( 'paged' ) : 1;
      $args = array(
        'post_type'      => 'temple',
        'posts_per_page' => -1,
        'paged'          => $paged
      );
      $custom_query = new WP_Query( $args );
      $post_count = $custom_query->post_count;
    ?>

    <?php if ( $custom_query->have_posts() ) : ?>
    <?php while ( $custom_query->have_posts() ) : $custom_query->the_post(); ?>

      <?php get_template_part('template-parts/temple-card'); ?>

    <?php endwhile; ?>
      <?php wp_reset_query(); ?>
    <?php endif; ?>
  </div> <!-- .mx-lg-n1-5 -->

</div> <!-- .main-container -->

<div class="container pt-4 pt-md-0 pb-4 text-center">
  <h6>New prachin tirth added every week</h6>
</div> <!-- .container -->


<?php get_footer(); ?>