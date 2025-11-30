// Template gallery slider
/* ------------------------------------------------- */
function templeGallerySlider() {
  $( '.temple-gallery-slider' ).each( function() {

    var $gallery = $( this );

    var $galleryFlickityInstance = $( this ).flickity( {
      setGallerySize: false,
      freeScroll: true,
      freeScrollFriction: 0.03,
      prevNextButtons: false,
      pageDots: false,
      wrapAround: true,
      lazyLoad: 10,
      cellAlign: 'left',
      fullscreen: false
    } );

    $galleryFlickityInstance.on( 'staticClick.flickity', function ( event, pointer, cellElement, cellIndex ) {

      if ( ! cellElement ) {
        return;
      }

      getItems = function () {
        var items = [];
        $gallery.find( 'a' ).each( function () {

          var $href = $( this ).attr( 'href' ),
            $size = $( this ).data( 'size' ).split( 'x' ),
            $width = $size[ 0 ],
            $height = $size[ 1 ];

          var item = {
            src: $href,
            w: $width,
            h: $height,
            msrc: $( this ).data( 'thumb' ),
            title: $( this ).data( 'description' ),
          }

          items.push( item );
        } );
        return items;
      }
      var items = getItems();

      var $pswp = $( '.pswp' )[ 0 ];

      var options = {
        index: cellIndex,
        closeOnScroll: false,

        // Add small to big animation
        // getThumbBoundsFn: function ( index ) {

        //   // find thumbnail element
        //   var thumbnail = document.querySelectorAll( '.temple-gallery-slider .slide' )[ index ];

        //   // get window scroll Y
        //   var pageYScroll = window.pageYOffset || document.documentElement.scrollTop;
        //   // optionally get horizontal scroll

        //   // get position of element relative to viewport
        //   var rect = thumbnail.getBoundingClientRect();

        //   // w = width
        //   return {
        //     x: rect.left,
        //     y: rect.top + pageYScroll,
        //     w: rect.width
        //   };

        //   // Good guide on how to get element coordinates:
        //   // http://javascript.info/tutorial/coordinates
        // },
        // bgOpacity: 0.7,

        showHideOpacity: true,
        history: false,
      }

      // Initialize PhotoSwipe
      var gallery = new PhotoSwipe( $pswp, PhotoSwipeUI_Default, items, options );
      gallery.init();

    } ); // staticClick

  }); // each

}
templeGallerySlider();

$( '.temple-gallery-slider a' ).click( function(e) {
  e.preventDefault();
});

// $( '.temple-gallery-slider' ).on( 'click', '.slide', function () {
//   $( '.temple-gallery-slider' ).flickity( 'viewFullscreen' );
// } );


// Template content slider
/* ------------------------------------------------- */
function templeContentSlider() {
  $( '.temple-content-slider' ).each( function () {

    $( this ).flickity( {
      prevNextButtons: false,
      pageDots: false,
      dragThreshold: 20,
      adaptiveHeight: true,
      watchCSS: true,
    } );

  } );
}
templeContentSlider();


// Template content slider change
/* ------------------------------------------------- */
$( '.temple-content-slider' ).on( 'change.flickity', function ( event, index ) {
  $( '.temple-content-slider-nav button' ).removeClass( 'js-active' );
  $( '.temple-content-slider-nav button[data-slide-index="' + index  + '"]' ).addClass( 'js-active' );
} );


// Template content slider navigation
/* ------------------------------------------------- */
$( '.temple-content-slider-nav' ).on( 'click', '.btn', function () {
  // go to slide
  var slideIndex = $( this ).data( 'slide-index' );
  $( '.temple-content-slider' ).flickity( 'select', slideIndex );
} );