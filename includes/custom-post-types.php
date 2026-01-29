<?php
/**
 * Admin area settings and hooks.
 *
 * @package Moo_Products
 * @subpackage  Moo_Products
 */

defined( 'ABSPATH' ) || exit;

if ( ! function_exists('register_products_post_type') ) {

	function register_products_post_type() {
            $labels = array(
                'name'                  => _x( 'Products', 'Post Type General Name', 'product-plugin'),
                'singular_name'         => _x( 'Product', 'Post Type Singular Name','product-plugin' ),
                'menu_name'             => __( 'Products' ),
                'name_admin_bar'        => __( 'Products' ),
                'archives'              => __( 'Product Archives' ),
                'attributes'            => __( 'Product Attributes' ),
                'parent_item_colon'     => __( 'Parent Product:' ),
                'all_items'             => __( 'Products' ),
                'add_new_item'          => __( 'Add New Product' ),
                'add_new'               => __( 'Add New Product' ),
                'new_item'              => __( 'New Product' ),
                'edit_item'             => __( 'Edit Product' ),
                'update_item'           => __( 'Update Product' ),
                'view_item'             => __( 'View Product' ),
                'view_items'            => __( 'View Product' ),
                'search_items'          => __( 'Search Product' ),
                'not_found'             => __( 'Product Not found'),
                'not_found_in_trash'    => __( 'Product Not found in Trash' ),
                'featured_image'        => __( 'Featured Product Image' ),
                'set_featured_image'    => __( 'Set featured Product image' ),
                'remove_featured_image' => __( 'Remove featured Product image' ),
                'use_featured_image'    => __( 'Use as featured Product image' ),
                'insert_into_item'      => __( 'Insert into Product' ),
                'uploaded_to_this_item' => __( 'Uploaded to this Product' ),
                'items_list'            => __( 'Product list' ),
                'items_list_navigation' => __( 'Product list navigation' ),
                'filter_items_list'     => __( 'Filter Product list' ),
        );

    $args = array(
        'label'               => __( 'Products', 'product-plugin' ),
        'description'         => __( 'Products', 'product-plugin' ),
		'labels'                => $labels,
		'show_in_rest'			=> true,	
		'taxonomies'            => array( 'product-category'),
		'supports'              => array( 'title', 'editor','thumbnail','custom-fields' ),		
		'hierarchical'          => false,
		'public'                => true,
		'show_ui'               => true,
		'show_in_menu'          => true,
		'menu_position'         => 10,
		'show_in_admin_bar'     => true,
		'show_in_nav_menus'     => true,
		'can_export'            => true,
		'has_archive'           => true,
		'exclude_from_search'   => true,	
		'show_in_menu' 			=> 'mooproducts',	
		 'rewrite' => [        
            'slug' => esc_html__( 'products', 'product-plugin' ),
        ],	
    
        );

	register_post_type( 'product', $args );
}

	add_action('init', 'acetronic_brand_post_type');
	function acetronic_brand_post_type()
	{

		register_post_type(
			'acetronic_brands',
			array(
				'labels' => array(
					'name' => __('Brands'),
					'singular_name' => __('Brands'),
					'add_new_item' => __('Add New Brand'),
					'edit_item' => __('Edit Brand'),
				),
				'public' => true,
				'has_archive' => true,
				'exclude_from_search' => true,
				'rewrite' => array('slug' => 'brands-item', 'with_front' => TRUE),
				'supports' => array('title', 'editor', 'page-attributes', 'thumbnail', 'custom-fields'),
				'show_in_rest' => true,
				'menu_icon' => get_template_directory_uri() . '/includes/posts/img/services.png'
			)
		);
	}

	function moo_products_admin_menu()
	{

		$parent_slug = 'mooproducts';

		add_menu_page(
			__('Products', 'products-plugin'),
			__('Products', 'products-plugin'),
			'manage_options',
			'mooproducts',
			'moo_products_admin_page_contents',
			'dashicons-admin-site-alt',
			10
		);

		add_submenu_page(
			$parent_slug,
			'All Products',
			'All Products',
			'manage_options',
			'edit.php?post_type=product'
		);

		add_submenu_page(
			$parent_slug,
			'Add new',
			'Add new',
			'manage_options',
			'post-new.php?post_type=product'
		);

		add_submenu_page(
			$parent_slug,
			'Categories',
			'Categories',
			'manage_options',
			'edit-tags.php?taxonomy=product-category&post_type=product'
		);


	}
	
function register_products_taxonomies() {

	register_taxonomy( 
		'product-category', 
		'product', 
		array(
		'label'        => 'Product Categories',
		'labels'       => array(
			'menu_name' => __( 'Product Categories', 'moomore' )
		),
		'rewrite'      => array(
			'slug' => 'product-category'
		),
		'hierarchical' => true,
		'show_admin_column'	=> true,
		'show_in_rest' => true,
		'show_in_menu'	=> 'mooproducts'
		
	) );


		//register taxonomy for custom post tags
		register_taxonomy(
			'product-tag', //taxonomy 
			'product', //post-type
			array(
				'hierarchical' => false,				
				'label' => __('Custom Tags', 'product-plugin'),
				'labels' => array(
					'menu_name' => __('Product Tags', 'product-plugin')
				),
				'singular_name' => __('Tag', 'product-plugin'),
				'rewrite' => true,
				'query_var' => true,
				'show_in_rest' => true,
				'show_in_menu' => false,
				'show_admin_column' => true,
				
				
			)
		);
	
}


/**
 * Register all post meta parameters / fields
 * These will map to your custom post type collection fields.
 * setMeta(...meta, 'name-of-your-postmeta-field')
 */
function moo_gutenberg_register_post_meta() {


		register_post_meta(
			'product',
			'product_video_cover',
			array(				
				'type' => 'object',
				'single'	=> true,				
				'show_in_rest'  => array(
					'schema'    => array(
						'type'          => 'object',
						'properties'    => array( 
							    'ind' => array(
									'type' => 'number'
								),
								'video_url'    => array(
									'type' => 'string'
								),
								'video_title'	=> array(
									'type'	=> 'string'
								),
								'video_content' => array(
									'type' => 'string'
								),
								'video_overlay_color' => array(
									'type' => 'string'
								),
								'video_text_color' => array(
									'type' => 'string'
								)
								
						)
					)
				)
			)
		);

    register_post_meta(
		'product',		
        'product_title',        
		array(
			'show_in_rest' => true,
			'single'       => true,
			'type'         => 'string',
		)
	);
     register_post_meta(
		'product',		
        'product_description',        
		array(
			'show_in_rest' => true,
			'single'       => true,
			'type'         => 'string',
		)
	);
	register_post_meta(
		'product',
		'product_brand',
		array(
			'show_in_rest' => true,
			'single' => true,
			'type' => 'string',
		)
	);
	
	register_post_meta(
		'product',
		'product_blurb',
		array(
			'single' => true,
			'type' => 'object',
			'show_in_rest' => array(
				'schema' => array(
					'type' => 'object',
					'properties' => array(
							
						'title' => array(
							'type' => 'string'
						),
						'blurb' => array(
							'type' => 'string'
						),
						'image' => array(
							'type' => 'string'
						),
						'textColor' => array(
							'type' => 'string'
						),
						'backgroundColor' => array(
							'type' => 'string'
						),
						'buttonText' => array(
							'type' => 'string'
						),
						'buttonHref' => array(
							'type' => 'string'
						),
						'buttonColor' => array(
							'type' => 'string'
						),
						'buttonTextColor' => array(
							'type' => 'string'
						)
					)
				)

			)
		)

	);

register_post_meta(
		'product',
		'product_brand',
		array(
			'single' => true,
			'type' => 'object',
			'show_in_rest' => array(
				'schema' => array(
					'type' => 'object',
					'properties' => array(
						'ind' => array(
							'type' => 'number'
						),
						'brand_logo' => array(
							'type' => 'string'
						),
						'brand_name' => array(
							'type' => 'string'
						),
						'brand_description' => array(
							'type' => 'string'
						)
					)
				)

			)
		)
						);

	register_post_meta(
		'product',		
        'product_short_description',        
		array(
			'show_in_rest' => true,
			'single'       => true,
			'type'         => 'string',
		)
	);
	register_post_meta(
		'product',		
        'product_tagline',        
		array(
			'show_in_rest' => true,
			'single'       => true,
			'type'         => 'string',
		)
	);

		register_post_meta(
			'product',
			'product_circle',
			array(
				'type' => 'object',
				'single'	=> true,				
				'show_in_rest'  => array(
					'schema'    => array(
						'type'          => 'object',
						'properties'    => array(  
								'title'    => array(
									'type' => 'string'
								),                                    
								'tagline'    => array(
									'type'=> 'string'
								),
								'image' => array(
									'type' => 'string'
								),
								'item1' => array(								
									'type' => 'object',
									'properties' => array(
										'title' => array(
											'type'=> 'string'
										),
										'blurb' => array(
											'type' => 'string'
										)
									),
								),
								'item2' => array(
									'type' => 'object',
									'properties' => array(
										'title' => array(
											'type'=> 'string'
										),
										'blurb' => array(
											'type' => 'string'
										)
									)
								),
								'item3' => array(
									'type' => 'object',
									'properties' => array(
										'title' => array(
											'type'=> 'string'
										),
										'blurb' => array(
											'type' => 'string'
										)
									)
								),
								'item4' => array(
									'type' => 'object',
									'properties' => array(
										'title' => array(
											'type'=> 'string'
										),
										'blurb' => array(
											'type' => 'string'
										)
									)
								),
							)
						) 
                         
                )
           
			)
		);

    register_post_meta(
        'product',
        'product_options',
        array(
            'single'    => true,
			'type'      => 'array',
            'show_in_rest'  => array(
                'schema'    => array(
                    'type'          => 'array',
                    'properties'    => array(  
                            'id'    => array(
                                'type' => 'number'
                            ),                                    
                            'option'    => array(
                                'type'=> 'string'
                            )
                        )
                    ) 
                          
                )
            )

    );
     register_post_meta(
		'product',		
        'product_image',        
		array(			
			'show_in_rest' => true,
			'single'       => true,
			'type'         => 'string',
		)
	);
		register_post_meta(
			'product',
			'product_features',
			array(
            'single'    => true,
            'type'      => 'object',
            'show_in_rest'  => array(
				'schema'    => array(
					'type'          => 'array',
					'properties'    => array(                          
								'id' => array(
								'type' => 'number'
								),                                  
								'feature' => array(
								'type' => 'string'
								)
							) 
						)
					)
			  )
		);

		register_post_meta(
			'product',
			'product_specifications',
			array(
				'single' => true,
				'type' => 'object',
				'show_in_rest' => array(
					'schema' => array(
						'type' => 'array',
						'properties' => array(
							'id' => array(
								'type' => 'number'
							),
							'spec' => array(
								'type' => 'string'
							)
						)
					)
				)
			)
		);

    register_post_meta(
        'product',
        'product_pdfs',
        array(
            'single'    => true,
            'type'      => 'object',
            'show_in_rest'  => array(
                    'schema'    => array(
                        'type'          => 'array',
                        'properties'    => array(                          
                                    'media_id' => array(
                                    'type' => 'number'
                                    ),
                                  
                                    'media_name' => array(
                                    'type' => 'string'
                                    ),
                                    'media_url' => array(
                                    'type' => 'string'
                                    ),
                                ) 
                          
                        )
                )
            
        )  

		
    );


		register_post_meta(
			'product',
			'product_gallery',
			array(
				'single' => true,
				'type' => 'object',
				'show_in_rest' => array(
					'schema' => array(
						'type' => 'array',
						'properties' => array(
							'media_id' => array(
								'type' => 'number'
							),

							'media_name' => array(
								'type' => 'string'
							),
							'media_url' => array(
								'type' => 'string'
							),
						)

					)
				)

			)


		);
}

function moo_products_admin_page_content() {
	return '<div>hello</div>';
}
  
/** 
 * gutenberg enqueues up the block editor 
 * scripts from the build directory 
 * *************************/

	
	function moo_custom_attributes_editor_scripts() {
		
		
		wp_enqueue_style('wpb-google-fonts-com', '//fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap', '', null);

		wp_register_style('bootstrap_css', MOOMORE_PLUGIN_URI . 'build/style-index.css', false, '1.0.0');
		wp_register_script('custom-attributes', MOOMORE_PLUGIN_URI . 'build/index.js',	array('wp-blocks', 'wp-dom', 'wp-dom-ready', 'wp-edit-post'), 	filemtime( MOOMORE_PLUGIN_URI . 'build/index.js' ));
		wp_enqueue_script( 'custom-attributes' );
		wp_register_style('blocks-editor-style', MOOMORE_PLUGIN_URI . 'build/index.css',array('wp-edit-blocks'));
		wp_enqueue_style( 'blocks-editor-style');
		wp_enqueue_style('bootstrap_css');
	}
	
 		function load_admin_script()
        {
            wp_enqueue_script('admin-scripts', MOOMORE_PLUGIN_URI . 'includes/assets/admin.js', array(), '', false);
            wp_register_style('bootstrap_css', MOOMORE_PLUGIN_URI . 'build/style-index.css', false, '1.0.0');
            wp_register_style('content_css', MOOMORE_PLUGIN_URI . 'build/index.css', false, '1.0.0');
            wp_register_style('wpb-google-fonts', '//fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap', false, '1.0.0');            

            wp_enqueue_style('bootstrap_css');
            wp_enqueue_style('wpb-google-fonts');
            wp_enqueue_style('content_css');
          //  wp_enqueue_media();
          //  add_thickbox();
        }


	function myguten_register_template()
	{
		$post_type_object = get_post_type_object('product');
		$post_type_object->template = array(
			array('moomore/products')
		);
	}



	function moo_add_new_block_category($block_categories, $block_editor_context)
	{
		if (!($block_editor_context instanceof WP_Block_Editor_Context)) {
			return $block_categories;
		}
		/*/I'm showing this category, only if the user is on the 'custom post type'.
		if (in_array($block_editor_context->post->post_type, ['post', 'product'])) {
	
		return array_merge(
			$block_categories,
			[
				[
					'slug' => 'moo-products-category',
					'title' => esc_html__('Moo Products Category', 'product-plugin'),
					'icon' => 'dashicon dashicon-wordpress', // Slug of a WordPress Dashicon or custom SVG
				],
			]
		);
		}
		*/
	}


	
	add_filter('template_include', 'products_plugin_templates');
	function products_plugin_templates( $template ) {
		
		$post_types = array('product');

		if (is_singular($post_types)) {
			$template = MOOMORE_PLUGIN_PATH . 'templates/single-products.php';
		}else if (is_post_type_archive($post_types)){
			$template = MOOMORE_PLUGIN_PATH . 'templates/archive-products.php';
		}

		return $template;
	}

	
}