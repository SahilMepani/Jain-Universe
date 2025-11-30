<?php

/*=============================================
=            Post Type - Temples              =
=============================================*/
function tse_create_post_type() {

  $cpt_temple_labels = array(
    'name'               => __( 'Temples', 'tse' ),
    'all_items'          => __( 'All Temples', 'tse' ),
    'singular_name'      => __( 'Temple'  ),
    'add_new'            => __( 'Add New', 'tse' ),
    'add_new_item'       => __( 'Add New Temple', 'tse' ),
    'edit_item'          => __( 'Edit Temple', 'tse' ),
    'new_item'           => __( 'New Temple', 'tse' ),
    'view_item'          => __( 'View Temple', 'tse' ),
    'search_items'       => __( 'Search Temples', 'tse' ),
    'not_found'          => __( 'No Temple found', 'tse' ),
    'not_found_in_trash' => __(' No Temple found in Trash', 'tse' ),
    'parent_item_colon'  => ''
  );

  $cpt_temple_args = array(
    'labels'              => $cpt_temple_labels,
    'public'              => true,
    'exclude_from_search' => false,
    'publicly_queryable'  => true,
    'show_ui'             => true,
    'query_var'           => true,
    'hierarchical'        => true, //simple page ordering
    'has_archive'         => false, //pagination & archive page
    'capability_type'     => 'post',
    'menu_position'       => 20, //below pages
    'menu_icon'           => 'dashicons-admin-home', //defaults to post icon
    //Uncomment the following line to change the slug;
    //You must also save your permalink structure to prevent 404 errors
    //'rewrite'           => array( 'slug' => 'Temple/%skills%', 'with_front' => false ),
    'supports'            => array('title','editor','thumbnail','page-attributes', 'custom-fields'),
  );

  register_post_type( 'temple', $cpt_temple_args );


  $cpt_story_labels = array(
    'name'               => __( 'Stories', 'tse' ),
    'all_items'          => __( 'All Stories', 'tse' ),
    'singular_name'      => __( 'Story'  ),
    'add_new'            => __( 'Add New', 'tse' ),
    'add_new_item'       => __( 'Add New Story', 'tse' ),
    'edit_item'          => __( 'Edit Story', 'tse' ),
    'new_item'           => __( 'New Story', 'tse' ),
    'view_item'          => __( 'View Story', 'tse' ),
    'search_items'       => __( 'Search Stories', 'tse' ),
    'not_found'          => __( 'No Story found', 'tse' ),
    'not_found_in_trash' => __(' No Story found in Trash', 'tse' ),
    'parent_item_colon'  => ''
  );

  $cpt_story_args = array(
    'labels'              => $cpt_story_labels,
    'public'              => true,
    'exclude_from_search' => false,
    'publicly_queryable'  => true,
    'show_ui'             => true,
    'query_var'           => true,
    'hierarchical'        => true, //simple page ordering
    'has_archive'         => false, //pagination & archive page
    'capability_type'     => 'post',
    'menu_position'       => 20, //below pages
    'menu_icon'           => 'dashicons-admin-home', //defaults to post icon
    'supports'            => array('title','editor','thumbnail','page-attributes', 'custom-fields'),
  );

  register_post_type( 'story', $cpt_story_args );

  // flush_rewrite_rules();
}


/*================================
=            Taxonomy            =
================================*/
function tse_build_taxonomies() {

  /*----------  Country  ----------*/
  $country_labels = array(
    'name'                       => __( 'Countries', 'tse' ),
    'singular_name'              => __( 'Country', 'tse' ),
    'search_items'               => __( 'Search Countries', 'tse' ),
    'popular_items'              => __( 'Popular Countries', 'tse' ),
    'all_items'                  => __( 'All Countries', 'tse' ),
    'parent_item'                => __( 'Parent Country', 'tse' ),
    'parent_item_colon'          => __( 'Parent Country:', 'tse' ),
    'edit_item'                  => __( 'Edit Country', 'tse' ),
    'update_item'                => __( 'Update Country', 'tse' ),
    'add_new_item'               => __( 'Add New Country', 'tse' ),
    'new_item_name'              => __( 'New Country Name', 'tse' ),
    'separate_items_with_commas' => __( 'Separate Countries with commas', 'tse' ),
    'add_or_remove_items'        => __( 'Add or remove Countries', 'tse' ),
    'choose_from_most_used'      => __( 'Choose from the most used Countries', 'tse' ),
    'menu_name'                  => __( 'Countries' )
  );

  register_taxonomy(
    'country', // taxonomy name
    array( 'temple', 'tse' ), // post type
    array(
      'labels'            => $country_labels,
      'public'            => true,
      'show_ui'           => true,
      'hierarchical'      => true,
      'show_admin_column' => true
    )
  );

  /*----------  State  ----------*/
  $state_labels = array(
    'name'                       => __( 'States', 'tse' ),
    'singular_name'              => __( 'State', 'tse' ),
    'search_items'               => __( 'Search States', 'tse' ),
    'popular_items'              => __( 'Popular States', 'tse' ),
    'all_items'                  => __( 'All States', 'tse' ),
    'parent_item'                => __( 'Parent State', 'tse' ),
    'parent_item_colon'          => __( 'Parent State:', 'tse' ),
    'edit_item'                  => __( 'Edit State', 'tse' ),
    'update_item'                => __( 'Update State', 'tse' ),
    'add_new_item'               => __( 'Add New State', 'tse' ),
    'new_item_name'              => __( 'New State Name', 'tse' ),
    'separate_items_with_commas' => __( 'Separate States with commas', 'tse' ),
    'add_or_remove_items'        => __( 'Add or remove States', 'tse' ),
    'choose_from_most_used'      => __( 'Choose from the most used States', 'tse' ),
    'menu_name'                  => __( 'States' )
  );

  register_taxonomy(
    'state', // taxonomy name
    array( 'temple', 'tse' ), // post type
    array(
      'labels'            => $state_labels,
      'public'            => true,
      'show_ui'           => true,
      'hierarchical'      => true,
      'show_admin_column' => true
    )
  );

  /*---------- City  ----------*/
  $city_labels = array(
    'name'                       => __( 'Cities', 'tse' ),
    'singular_name'              => __( 'City', 'tse' ),
    'search_items'               => __( 'Search Cities', 'tse' ),
    'popular_items'              => __( 'Popular Cities', 'tse' ),
    'all_items'                  => __( 'All Cities', 'tse' ),
    'parent_item'                => __( 'Parent City', 'tse' ),
    'parent_item_colon'          => __( 'Parent City:', 'tse' ),
    'edit_item'                  => __( 'Edit City', 'tse' ),
    'update_item'                => __( 'Update City', 'tse' ),
    'add_new_item'               => __( 'Add New City', 'tse' ),
    'new_item_name'              => __( 'New City Name', 'tse' ),
    'separate_items_with_commas' => __( 'Separate Cities with commas', 'tse' ),
    'add_or_remove_items'        => __( 'Add or remove Cities', 'tse' ),
    'choose_from_most_used'      => __( 'Choose from the most used Cities', 'tse' ),
    'menu_name'                  => __( 'Cities' )
  );

  register_taxonomy(
    'city', // taxonomy name
    array( 'temple', 'tse' ), // post type
    array(
      'labels'            => $city_labels,
      'public'            => true,
      'show_ui'           => true,
      'hierarchical'      => true,
      'show_admin_column' => true
    )
  );

  /*---------- Village  ----------*/
  $village_labels = array(
    'name'                       => __( 'Villages', 'tse' ),
    'singular_name'              => __( 'Village', 'tse' ),
    'search_items'               => __( 'Search Villages', 'tse' ),
    'popular_items'              => __( 'Popular Villages', 'tse' ),
    'all_items'                  => __( 'All Villages', 'tse' ),
    'parent_item'                => __( 'Parent Village', 'tse' ),
    'parent_item_colon'          => __( 'Parent Village:', 'tse' ),
    'edit_item'                  => __( 'Edit Village', 'tse' ),
    'update_item'                => __( 'Update Village', 'tse' ),
    'add_new_item'               => __( 'Add New Village', 'tse' ),
    'new_item_name'              => __( 'New Village Name', 'tse' ),
    'separate_items_with_commas' => __( 'Separate Villages with commas', 'tse' ),
    'add_or_remove_items'        => __( 'Add or remove Villages', 'tse' ),
    'choose_from_most_used'      => __( 'Choose from the most used Villages', 'tse' ),
    'menu_name'                  => __( 'Villages' )
  );

  register_taxonomy(
    'village', // taxonomy name
    array( 'temple', 'tse' ), // post type
    array(
      'labels'            => $village_labels,
      'public'            => true,
      'show_ui'           => true,
      'hierarchical'      => true,
      'show_admin_column' => true
    )
  );

  /*---------- Mulnayak  ----------*/
  $mulnayak_labels = array(
    'name'                       => __( 'Mulnayak', 'tse' ),
    'singular_name'              => __( 'Mulnayak', 'tse' ),
    'search_items'               => __( 'Search Mulnayak', 'tse' ),
    'popular_items'              => __( 'Popular Mulnayak', 'tse' ),
    'all_items'                  => __( 'All Mulnayak', 'tse' ),
    'parent_item'                => __( 'Parent Mulnayak', 'tse' ),
    'parent_item_colon'          => __( 'Parent Mulnayak:', 'tse' ),
    'edit_item'                  => __( 'Edit Mulnayak', 'tse' ),
    'update_item'                => __( 'Update Mulnayak', 'tse' ),
    'add_new_item'               => __( 'Add New Mulnayak', 'tse' ),
    'new_item_name'              => __( 'New Mulnayak Name', 'tse' ),
    'separate_items_with_commas' => __( 'Separate Mulnayak with commas', 'tse' ),
    'add_or_remove_items'        => __( 'Add or remove Mulnayak', 'tse' ),
    'choose_from_most_used'      => __( 'Choose from the most used Mulnayak', 'tse' ),
    'menu_name'                  => __( 'Mulnayak' )
  );

  register_taxonomy(
    'mulnayak', // taxonomy name
    array( 'temple', 'tse' ), // post type
    array(
      'labels'            => $mulnayak_labels,
      'public'            => true,
      'show_ui'           => true,
      'hierarchical'      => true,
      'show_admin_column' => true
    )
  );

  /*---------- Format - Story  ----------*/
  $format_labels = array(
    'name'                       => __( 'Format', 'tse' ),
    'singular_name'              => __( 'Format', 'tse' ),
    'search_items'               => __( 'Search Formats', 'tse' ),
    'popular_items'              => __( 'Popular Formats', 'tse' ),
    'all_items'                  => __( 'All Formats', 'tse' ),
    'parent_item'                => __( 'Parent Format', 'tse' ),
    'parent_item_colon'          => __( 'Parent Format:', 'tse' ),
    'edit_item'                  => __( 'Edit Format', 'tse' ),
    'update_item'                => __( 'Update Format', 'tse' ),
    'add_new_item'               => __( 'Add New Format', 'tse' ),
    'new_item_name'              => __( 'New Format Name', 'tse' ),
    'separate_items_with_commas' => __( 'Separate Format with commas', 'tse' ),
    'add_or_remove_items'        => __( 'Add or remove Formats', 'tse' ),
    'choose_from_most_used'      => __( 'Choose from the most used Formats', 'tse' ),
    'menu_name'                  => __( 'Formats' )
  );

  register_taxonomy(
    'format', // taxonomy name
    array( 'story', 'tse' ), // post type
    array(
      'labels'            => $format_labels,
      'public'            => true,
      'show_ui'           => true,
      'hierarchical'      => true,
      'show_admin_column' => true
    )
  );


  /*---------- Author - Story  ----------*/
  $format_labels = array(
    'name'                       => __( 'Author', 'tse' ),
    'singular_name'              => __( 'Author', 'tse' ),
    'search_items'               => __( 'Search Authors', 'tse' ),
    'popular_items'              => __( 'Popular Authors', 'tse' ),
    'all_items'                  => __( 'All Authors', 'tse' ),
    'parent_item'                => __( 'Parent Author', 'tse' ),
    'parent_item_colon'          => __( 'Parent Author:', 'tse' ),
    'edit_item'                  => __( 'Edit Author', 'tse' ),
    'update_item'                => __( 'Update Author', 'tse' ),
    'add_new_item'               => __( 'Add New Author', 'tse' ),
    'new_item_name'              => __( 'New Author Name', 'tse' ),
    'separate_items_with_commas' => __( 'Separate Author with commas', 'tse' ),
    'add_or_remove_items'        => __( 'Add or remove Authors', 'tse' ),
    'choose_from_most_used'      => __( 'Choose from the most used Authors', 'tse' ),
    'menu_name'                  => __( 'Authors' )
  );

  register_taxonomy(
    'author', // taxonomy name
    array( 'story', 'tse' ), // post type
    array(
      'labels'            => $format_labels,
      'public'            => true,
      'show_ui'           => true,
      'hierarchical'      => true,
      'show_admin_column' => true
    )
  );

}
add_action( 'init', 'tse_build_taxonomies', 0 );
add_action( 'init', 'tse_create_post_type' );