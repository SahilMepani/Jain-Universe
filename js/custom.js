jQuery( document ).ready( function( $ ) {;
// Stories
/* ================================================= */
$( '.list-accordion-stories .content-block' ).css( {'display': 'none'} );
$( 'body' ).on( 'click', '.list-accordion-stories .heading', function ( e ) {
	$( '.list-accordion-stories .heading' ).removeClass( 'js-active' );
	$( '.list-accordion-stories .content-block' ).slideUp( 'fast' );
	if ( $( this ).next().is( ':hidden' ) == true ) {
		$( this ).addClass( 'js-active' );
		$( this ).next().slideDown( 'fast' );
	}
} );;
AOS.init( {
  offset: 50,
  duration: 1000,
  useClassNames: true,
  initClassName: false,
  animatedClassName: 'animated',
  once: true,
} );;
/*!
 * Flickity fullscreen v1.1.1
 * Enable fullscreen view for Flickity
 */

/*jshint browser: true, undef: true, unused: true, strict: true*/

( function ( window, factory ) {
  // universal module definition
  /*jshint strict: false */ /*globals define, module, require */
  if ( typeof define == 'function' && define.amd ) {
    // AMD
    define( [
      'flickity/js/index',
    ], factory );
  } else if ( typeof module == 'object' && module.exports ) {
    // CommonJS
    module.exports = factory(
      require( 'flickity' )
    );
  } else {
    // browser global
    factory(
      window.Flickity
    );
  }

}( window, function factory( Flickity ) {

  'use strict';

  Flickity.createMethods.push( '_createFullscreen' );
  var proto = Flickity.prototype;


  proto._createFullscreen = function () {
    this.isFullscreen = false;

    if ( !this.options.fullscreen ) {
      return;
    }
    // buttons
    this.viewFullscreenButton = new FullscreenButton( 'view', this );
    this.exitFullscreenButton = new FullscreenButton( 'exit', this );

    this.on( 'activate', this._changeFullscreenActive );
    this.on( 'deactivate', this._changeFullscreenActive );
  };

  // ----- activation ----- //

  proto._changeFullscreenActive = function () {
    var childMethod = this.isActive ? 'appendChild' : 'removeChild';
    this.element[ childMethod ]( this.viewFullscreenButton.element );
    this.element[ childMethod ]( this.exitFullscreenButton.element );
    // activate or deactivate buttons
    var activeMethod = this.isActive ? 'activate' : 'deactivate';
    this.viewFullscreenButton[ activeMethod ]();
    this.exitFullscreenButton[ activeMethod ]();
  };

  // ----- view, exit, toggle ----- //

  proto.viewFullscreen = function () {
    this._changeFullscreen( true );
    this.focus();
  };

  proto.exitFullscreen = function () {
    this._changeFullscreen( false );
  };

  proto._changeFullscreen = function ( isView ) {
    if ( this.isFullscreen == isView ) {
      return;
    }
    this.isFullscreen = isView;
    var classMethod = isView ? 'add' : 'remove';
    document.documentElement.classList[ classMethod ]( 'is-flickity-fullscreen' );
    this.element.classList[ classMethod ]( 'is-fullscreen' );
    this.resize();
    // HACK extra reposition on fullscreen for images
    if ( this.isFullscreen ) {
      this.reposition();
    }
    this.dispatchEvent( 'fullscreenChange', null, [ isView ] );
  };

  proto.toggleFullscreen = function () {
    this._changeFullscreen( !this.isFullscreen );
  };

  // ----- setGallerySize ----- //

  // overwrite so fullscreen cells are full height
  var setGallerySize = proto.setGallerySize;
  proto.setGallerySize = function () {
    if ( !this.options.setGallerySize ) {
      return;
    }
    if ( this.isFullscreen ) {
      // remove height style on fullscreen
      this.viewport.style.height = '';
    } else {
      // otherwise, do normal
      setGallerySize.call( this );
    }
  };

  // ----- keyboard ----- //

  // ESC key closes full screen
  Flickity.keyboardHandlers[ 27 ] = function () {
    this.exitFullscreen();
  };

  // ----- FullscreenButton ----- //

  function FullscreenButton( name, flickity ) {
    this.name = name;
    this.createButton();
    this.createIcon();
    // events
    // trigger viewFullscreen or exitFullscreen on click
    this.onClick = function () {
      flickity[ name + 'Fullscreen' ]();
    };
    this.clickHandler = this.onClick.bind( this );
  }

  FullscreenButton.prototype.createButton = function () {
    var element = this.element = document.createElement( 'button' );
    element.className = 'flickity-button flickity-fullscreen-button ' +
      'flickity-fullscreen-button-' + this.name;
    // prevent button from submitting form
    element.setAttribute( 'type', 'button' );
    // set label
    var label = capitalize( this.name + ' full-screen' );
    element.setAttribute( 'aria-label', label );
    element.title = label;
  };

  function capitalize( text ) {
    return text[ 0 ].toUpperCase() + text.slice( 1 );
  }

  var svgURI = 'http://www.w3.org/2000/svg';

  var pathDirections = {
    view: 'M15,20,7,28h5v4H0V20H4v5l8-8Zm5-5,8-8v5h4V0H20V4h5l-8,8Z',
    exit: 'M32,3l-7,7h5v4H18V2h4V7l7-7ZM3,32l7-7v5h4V18H2v4H7L0,29Z',
  };

  FullscreenButton.prototype.createIcon = function () {
    var svg = document.createElementNS( svgURI, 'svg' );
    svg.setAttribute( 'class', 'flickity-button-icon' );
    svg.setAttribute( 'viewBox', '0 0 32 32' );
    // path & direction
    var path = document.createElementNS( svgURI, 'path' );
    var direction = pathDirections[ this.name ];
    path.setAttribute( 'd', direction );
    // put it together
    svg.appendChild( path );
    this.element.appendChild( svg );
  };

  FullscreenButton.prototype.activate = function () {
    this.element.addEventListener( 'click', this.clickHandler );
  };

  FullscreenButton.prototype.deactivate = function () {
    this.element.removeEventListener( 'click', this.clickHandler );
  };

  Flickity.FullscreenButton = FullscreenButton;

  // ----- fin ----- //

  return Flickity;

} ) );;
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


// Temple content slider change
/* ------------------------------------------------- */
$( '.temple-content-slider' ).on( 'change.flickity', function ( event, index ) {
  $( '.temple-content-slider-nav button' ).removeClass( 'js-active' );
  $( '.temple-content-slider-nav button[data-slide-index="' + index  + '"]' ).addClass( 'js-active' );
} );


// Temple content slider navigation
/* ------------------------------------------------- */
$( '.temple-content-slider-nav' ).on( 'click', '.btn', function () {
  // go to slide
  var slideIndex = $( this ).data( 'slide-index' );
  $( '.temple-content-slider' ).flickity( 'select', slideIndex );
} );;
$( '.header-nav-toggle' ).click( function( e ) {
  $( this ).toggleClass( 'js-active' );
  $( '.header-nav' ).toggleClass( 'js-active' );
  e.preventDefault();
} );

$( '.header-nav-close' ).click( function( e ) {
  $( '.header-nav-toggle' ).toggleClass( 'js-active' );
  $( '.header-nav' ).toggleClass( 'js-active' );
  e.preventDefault();
} );

/* Add dropdown arrow for mobile parent menu */
$( '.header-nav-parent-menu > li.menu-item-has-children > a' ).append( '<span></span>' );
$( '.header-nav-parent-menu > li.menu-item-has-children > a span' ).on( 'click', function( e ) {
  e.preventDefault();
  $( this ).parent( 'a' ).siblings( '.sub-menu' ).toggleClass( 'js-active' );
} );;
// imgCover on resize
////////////////////////////////////////////////
const debounceImgCover = debounce(
  function () {
    const images = document.querySelectorAll( '.img-cover' );
    images.forEach( img => imgCover( img ) );
  }, 200
);
window.addEventListener( 'resize', debounceImgCover );;
/*==============================================
=            Magnific Popup - Basic            =
==============================================*/
// $( '.popup-link' ).magnificPopup( {
// 	mainClass: 'mfp-fade'
// } );


/*====================================================
=            Manually Open Magnific Popup            =
====================================================*/
// $( '.trigger-form' ).on( 'click', function() {
// 	$.magnificPopup.open({
//     items: {
//       src: '.popup-block'
//     },
//     type: 'inline',
//     mainClass: 'mfp-zoom-in', // add class for animation
//     removalDelay: 500, // delay removal by X to allow out-animation
//   });
// } );



/*=======================================================
=            Open gallery from external link            =
=======================================================*/
// $( '.view-gallery' ).on( 'click', function() {
// 	$( '.gallery' ).magnificPopup( 'open' );
// 	// $(this).next().magnificPopup('open');
// } );


/*================================================
=            Magnific Popup - Gallery            =
================================================*/
// $( '.gallery-grid' ).magnificPopup( {
// 	delegate: 'a', // child items selector, by clicking on it popup will open
// 	type: 'image',
// 	gallery: {
// 		enabled: true,
// 		preload: [ 0, 1 ]
// 	},
// 	mainClass: 'mfp-zoom-in mfp-fade', // add class for animation
// 	removalDelay: 300, // delay removal by X to allow out-animation
// 	titleSrc: 'title', // custom function will nest inside image: {}
// 	callbacks: {
// 		imageLoadComplete: function() {
// 			var self = this;
// 			setTimeout( function() {
// 				self.wrap.addClass( 'mfp-image-loaded' );
// 			}, 16 );
// 		},
// 		close: function() {
// 			this.wrap.removeClass( 'mfp-image-loaded' );
// 		}
// 	}
// } );


/*==============================================
=            Magnific Popup - Video            =
==============================================*/
$( '.popup-video' ).magnificPopup( {
	type: 'iframe',
	removalDelay: 300,
	mainClass: 'mfp-fade',
	fixedContentPos: false, // disable scrollbar
  iframe: {
    patterns: {
      youtube: {
        index: 'youtube.com/', // String that detects type of video (in this case YouTube). Simply via url.indexOf(index).
        id: 'v=', // String that splits URL in a two parts, second part should be %id%
        // Or null - full URL will be returned
        // Or a function that should return %id%, for example:
        // id: function(url) { return 'parsed id'; }
        src: '//www.youtube.com/embed/%id%?autoplay=1&rel=0' // URL that will be set as a source for iframe.
      }
      ,
      vimeo: {
        index: 'vimeo.com/',
        id: '/',
        src: '//player.vimeo.com/video/%id%?autoplay=1'
      }
    }
  }
} );


/*====================================================
=            Magnific Popup - Members Bio            =
====================================================*/
// all the popup should have a same class
/*$( '.list-members' ).magnificPopup( {
  delegate: 'a',
  mainClass: 'mfp-move-from-top',
  removalDelay: 500, // delay removal by X to allow out-animation
  midClick: true,
  gallery: {
    enabled: true
  }
} );*/


/*====================================================
=            Open a popup after 2 seconds            =
====================================================*/
// setTimeout( function() {
// 	$.magnificPopup.open( {
// 		items: {
// 			src: '#subscribe-modal'
// 		},
// 		removalDelay: 300,
// 		mainClass: 'mfp-fade',
// 	} );
// }, 2000 );


/*====================================
=            Custom Title            =
====================================*/
// $( '.list-members' ).magnificPopup( {
// 	image: {
// 		titleSrc: function( item ) {
// 			return item.el.attr( 'title' ) + ' - <a href="' + item.el.parents( 'li' ).find( '.download-link' ).attr( 'href' ) + '">Download</a>';
// 		}
// 	}
// } );


/*=======================================================================
=            Next/Previous Arrows for gallery inside content            =
=======================================================================*/
// $( '.element' ).magnificPopup( {
// 	callbacks: {
// 		buildControls: function() {
// 			// re-appends controls inside the main container
// 			this.content.append( this.arrowLeft.add( this.arrowRight ) ); //content is predefined property. Check API
// 		}
// 	}
// } )


/*==============================================================================================
=            Open on load and custom close with cookie set - REQUIRES cookie plugin            =
==============================================================================================*/
// if ( $( 'body' ).hasClass( 'page-template-literature' ) ) {
// 	if ( Cookies.get( '2022' ) != '1' ) {
// 		$.magnificPopup.open( {
// 			items: {
// 				src: '#terms-modal'
// 			},
// 			removalDelay: 300,
// 			mainClass: 'mfp-fade terms-modal',
// 			closeOnBgClick: false,
// 			showCloseBtn: false,
// 			enableEscapeKey: false
// 		} );

// 		$( '.terms-modal .btn-accept' ).click( function( e ) {
// 			$.magnificPopup.close();
// 			Cookies.set( '2022', '1', {
// 				expires: 1
// 			} );
// 		} );
// 	}
// };
// Toggle share
/* ------------------------------------------------- */
$( '#toggle-share' ).click( function () {
  $( this ).toggleClass( 'js-active' );
  $( '.header-share-section' ).toggleClass( 'js-active' );
} )


// Ripple effect on buttons
/* ------------------------------------------------- */
$( document ).ready( function () {
  $( '.ripple-light, .ripple-dark' ).rkmd_rippleEffect();
} );

( function ( $ ) {
  $.fn.rkmd_rippleEffect = function () {
    var btn, self, ripple, size, rippleX, rippleY, eWidth, eHeight;

    btn = $( this ).not( '[disabled], .disabled' );

    btn.on( 'mousedown', function ( e ) {
      self = $( this );

      // Disable right click
      if ( e.button === 2 ) {
        return false;
      }

      if ( self.find( '.ripple' ).length === 0 ) {
        self.prepend( '<b class="ripple"></b>' );
      }
      ripple = self.find( '.ripple' );
      ripple.removeClass( 'animated' );

      eWidth = self.outerWidth();
      eHeight = self.outerHeight();
      size = Math.max( eWidth, eHeight );
      ripple.css( {'width': size, 'height': size} );

      rippleX = parseInt( e.pageX - self.offset().left ) - ( size / 2 );
      rippleY = parseInt( e.pageY - self.offset().top ) - ( size / 2 );

      ripple.css( {'top': rippleY + 'px', 'left': rippleX + 'px'} ).addClass( 'animated' );

      setTimeout( function () {
        ripple.remove();
      }, 800 );

    } );
  };
}( jQuery ) );;
} ); // Document Ready


/*=================================
=            Buggyfill            =
=================================*/
/* Polyfill for vh,vw units on iphone4,5 */
window.viewportUnitsBuggyfill.init( {
  refreshDebounceWait: 50,
  hacks: window.viewportUnitsBuggyfillHacks
} );