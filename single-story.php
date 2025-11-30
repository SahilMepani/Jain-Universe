<?php get_header(); ?>

<div class="container py-4 py-md-5">
  <?php if ( have_posts() ) : the_post(); ?>

  <article id="post-<?php the_ID(); ?>" <?php post_class('clearfix'); ?>>

    <header class="mb-3">
      <h3 class="story-title my-0"><?php the_title(); ?></h3>
      <div class="post-meta mt-0-5">
        by
        <?php
          foreach( ( get_the_terms( $post->ID, 'author' ) ) as $author ) {
            echo $author->name;
          }
        ?>
      </div> <!-- .post-meta -->
    </header>

    <?php the_content(); ?>

    <?php if ( $audio_file = get_field('audio_file') ) { ?>

      <?php echo do_shortcode('[audio m4a=' . $audio_file . ']'); ?>

      <div class="mt-3">
        <a href="<?php the_field('audio_file'); ?>?view=download" download class="btn btn-md btn-yellow">Download</a>
      </div> <!-- .mt-3 -->

    <?php } ?>

    <div id="disqus_thread" class="mt-4 mt-md-5">Loading Comments....</div>

    <script>
      /*----------  disqusLoader.js v1.0 - Lazy Loader  ----------*/
      /* https://github.com/osvaldasvalutis/disqusLoader.js/blob/master/jquery.disqusloader.js */
      (function($,window,document,undefined){"use strict";var $win=$(window),throttle=function(a,b){var c,d;return function(){var e=this,f=arguments,g=+new Date;c&&g<c+a?(clearTimeout(d),d=setTimeout(function(){c=g,b.apply(e,f)},a)):(c=g,b.apply(e,f))}},throttleTO=false,laziness=false,disqusConfig=false,scriptUrl=false,scriptStatus="unloaded",$instance=$(),init=function(){if(!$instance.length||$instance.data("disqusLoaderStatus")=="loaded")return true;var winST=$win.scrollTop();if($instance.offset().top-winST>$win.height()*laziness||winST-$instance.offset().top-$instance.outerHeight()-$win.height()*laziness>0)return true;$("#disqus_thread").removeAttr("id");$instance.attr("id","disqus_thread").data("disqusLoaderStatus","loaded");if(scriptStatus=="loaded"){DISQUS.reset({reload:true,config:disqusConfig})}else{window.disqus_config=disqusConfig;if(scriptStatus=="unloaded"){scriptStatus="loading";$.ajax({url:scriptUrl,async:true,cache:true,dataType:"script",success:function(){scriptStatus="loaded"}})}}};$win.on("scroll resize",throttle(throttleTO,init));$.disqusLoader=function(element,options){options=$.extend({},{laziness:1,throttle:250,scriptUrl:false,disqusConfig:false},options);laziness=options.laziness+1;throttleTO=options.throttle;disqusConfig=options.disqusConfig;scriptUrl=scriptUrl===false?options.scriptUrl:scriptUrl;$instance=(typeof element=="string"?$(element):element).eq(0);$instance.data("disqusLoaderStatus","unloaded");init()}})(jQuery,window,document);

      /*----------  Disqus Lazy Loader  ----------*/
      jQuery.disqusLoader( '#disqus_thread', {
        scriptUrl: '//https-www-jainuniverse-com.disqus.com/embed.js',
      });
    </script>

  </article> <!-- .type-story -->

  <?php endif; ?>
</div> <!-- .container -->

<?php get_footer(); ?>