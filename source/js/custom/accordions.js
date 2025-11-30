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
} );