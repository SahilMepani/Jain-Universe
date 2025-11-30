<?php /* Template Name: Prachin Tirth */ ?>

<?php get_header(); ?>

<?php
  $paged = ( get_query_var('paged') ) ? get_query_var( 'paged' ) : 1;
  $args = array(
    'post_type'      => 'temple',
    'posts_per_page' => -1,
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


<?php get_footer(); ?>