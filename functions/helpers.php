<?php

/*====================================================================
=            Custom excerpt function with length argument            =
====================================================================*/
function tse_get_the_excerpt( $limit ) {
	$excerpt = explode(' ', get_the_excerpt(), $limit);
	if ( count($excerpt) >= $limit ) {
		array_pop($excerpt);
		$excerpt = implode(" ",$excerpt).'...';
	} else {
		$excerpt = implode(" ",$excerpt);
	}
	$excerpt = preg_replace('`\[[^\]]*\]`','',$excerpt);
	return $excerpt;
}


/*================================
=            Tiny URL            =
================================*/
function tse_tiny_url($url) {
	return file_get_contents('http://tinyurl.com/api-create.php?url=' . $url);
}


/*====================================
=            Text Shorter            =
====================================*/
function tse_text_shorter($input, $length) {
	// no need to trim, already shorter than trim length
	if (strlen($input) <= $length) {
		return $input;
	}
	// find last space within length
	$last_space = strrpos(substr($input, 0, $length), ' ');
	if (!$last_space)
		$last_space = $length;
	$trimmed_text = substr($input, 0, $last_space);

	//add ellipses (...)
	$trimmed_text .= '...';
	return $trimmed_text;
}