if ( Modernizr.cssanimations && Modernizr.mutationobserver ) {
  AOS.init( {
    offset: 50,
    duration: 1000,
    useClassNames: true,
    initClassName: false,
    animatedClassName: 'animated',
    once: true,
  } );
}