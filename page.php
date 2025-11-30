<?php get_header(); ?>

<div class="py-4 py-md-5">

  <?php if ( have_posts() ) : the_post(); ?>

    <div id="post-<?php the_ID(); ?>" <?php post_class(); ?>>

      <div class="container w-lg-75 w-xl-50 mx-auto mb-3">
        <h1 class="page-title h3"> <?php the_title(); ?> </h1>
        <?php the_content(); ?>
      </div> <!-- .container -->

    </div> <!-- .type -->

  <?php else : ?>

    <h2><?php _e( 'Not Found', 'tse' ); ?></h2>
    <p><?php _e( 'Sorry, but you are looking for something that isn&#8217;t here.', 'tse' ); ?></p>

  <?php endif; ?>

</div>

<?php get_footer(); ?>