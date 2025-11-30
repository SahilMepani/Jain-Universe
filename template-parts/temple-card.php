<div class="temple-card px-md-1-5">
  <a href="<?php the_permalink(); ?>" id="post-<?php the_ID(); ?>">
    <div class="inner-card">

      <div class="img-block img-cover-parent">
        <?php $image_data = wp_get_attachment_image_src( get_post_thumbnail_id( $post->ID ), 'w1200' ); ?>
        <img
          src="<?php echo wp_get_attachment_image_url( get_post_thumbnail_id(), 'w1200' ) ?>"
          srcset="<?php echo wp_get_attachment_image_srcset( get_post_thumbnail_id() ) ?>"
          sizes="(min-width: 768px) 50vw, (min-width: 992px) 33.333333vw, 100vw"
          alt=""
          width="<?php echo $image_data[1]; ?>"
          height="<?php echo $image_data[2]; ?>"
          class="img-cover"
          loading="lazy"
        />
      </div> <!-- .img-block -->
      <div class="content-block">
        <div class="tags-block mb-1 mb-md-2">
          <span class="tag">
            <?php
              foreach( ( get_the_terms( $post->ID, 'mulnayak' ) ) as $mulnayak ) {
                echo $mulnayak->name;
              }
            ?>
          </span>
        </div> <!-- .tags-block -->
        <h4 class="temple-heading mt-0"><?php the_title(); ?></h4>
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
      </div> <!-- .content-block -->

    </div> <!-- .inner-card -->
  </a> <!-- .temple-card -->
</div> <!-- .temple-card -->