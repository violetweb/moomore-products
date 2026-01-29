<?php
global $products;
?>
<p <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_title', true ) ); ?>
    <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_description', true ) ); ?>
    <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_blurb', true ) ); ?>
    <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_tagline', true ) ); ?>
    <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_blurb_title', true ) ); ?>
    <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_logo', true ) ); ?>
    <?php echo wp_kses_data( wp_get_attachment_image_url(get_post_meta( $communities->ID, 'moo_community_banner', true )),"thumbnail"); ?>
     <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_features', true ) ); ?>
    <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_look_images', true ) ); ?>
       <?php echo wp_kses_data( get_post_meta( $communities->ID, 'moo_community_siteplans', true ) ); ?>
   

</p>