<?php
/*====================================================
=            Custom validation for phone fields      =
====================================================*/
// https://docs.gravityforms.com/gform_phone_formats/
add_filter( 'gform_phone_formats', 'indian_phone_format' );
function indian_phone_format( $phone_formats ) {
  $phone_formats['indian'] = array(
    'label'       => 'Indian',
    'mask'        => '9999999999', // min and max 10 digts
    'regex'       => '([6-9]\d{9})',
    'instruction' => 'Invalid Number. Number must start with 6,7,8,9 and must be of 10 digits',
  );
  return $phone_formats;
}


/*================================================
=            Add INR in gravity forms            =
================================================*/
add_filter( 'gform_currencies', 'add_inr_currency' );
function add_inr_currency( $currencies ) {
  $currencies['INR'] = array(
    'name'               => __( 'India Rupee', 'gravityforms' ),
    'symbol_left'        => '₹',
    'symbol_right'       => '',
    'symbol_padding'     => ' ',
    'thousand_separator' => ',',
    'decimal_separator'  => '.',
    'decimals'           => 2
  );
  return $currencies;
}


/**
 * Gravity Wiz // Gravity Forms // Give First Validation Error Focus
 * http://gravitywiz.com/
 */
add_filter( 'gform_pre_render', 'gw_first_error_focus' );
function gw_first_error_focus( $form ) {
  add_filter( 'gform_confirmation_anchor_' . $form['id'], '__return_false' );
  ?>
  <script type="text/javascript">
      if( window['jQuery'] ) {
        ( function( $ ) {
            $( document ).bind( 'gform_post_render', function() {
                var $firstError = $( 'li.gfield.gfield_error:first' );
                if( $firstError.length > 0 ) {
                    $firstError.find( 'input, select, textarea' ).eq( 0 ).focus();
                    document.body.scrollTop = $firstError.offset().top;
                }
            } );
        } )( jQuery );
      }
  </script>
  <?php
  return $form;
}


/*=============================================================
=            Change Gravity Form submission loader            =
=============================================================*/
function gf_spinner_replace( $image_src, $form ) {
  return  get_stylesheet_directory_uri() . '/images/data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; // relative to you theme images folder, blank image
}
add_filter( 'gform_ajax_spinner_url', 'gf_spinner_replace', 10, 2 );