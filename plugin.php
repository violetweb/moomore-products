<?php
/**
 * Plugin Name: Moomore Products Plugin
 * Plugin URI: https://moomore.ca/
 * Description: This plugin it's designed to support the AceTronic Products; 
 * Version: 1.0.1
 * Author: Valerie Trotter
 * Author URI: https://moomore.ca/
 * Text Domain: product-plugin
 * Domain Path: /languages/
 * License: http://www.gnu.org/licenses/gpl.html
 */


// Block direct access to the main plugin file.
defined('ABSPATH') or die('No script kiddies please!');

// Init all plugins constants
if (!defined('MOOMORE_PLUGIN_PATH')) {
    define('MOOMORE_PLUGIN_PATH', plugin_dir_path(__FILE__));
}
if (!defined('MOOMORE_PLUGIN_URI')) {
    define('MOOMORE_PLUGIN_URI', plugin_dir_url(__FILE__));
}

// Main Class
if (!class_exists('MoomoreProducts')) {

    class MoomoreProducts
    {

        protected static $_instance = null;

        public static function getInstance()
        {
            if (is_null(self::$_instance)) {
                self::$_instance = new self();
            }
            return self::$_instance;
        }

        public function init(){
            add_action('admin_menu', 'moo_products_admin_menu');
            add_action('init', 'register_products_post_type', 0);
            add_action('init', 'register_products_taxonomies');
            add_action('enqueue_block_editor_assets', 'moo_custom_attributes_editor_scripts');
            add_filter('block_categories_all', 'moo_add_new_block_category', 10, 2);         
            add_action('init', 'moo_gutenberg_register_post_meta'); //moo_gutenberg_register_post_meta
            add_action('init', 'myguten_register_template');
          

           
        }

        public function __construct()
        {
            $this->includes();
            $this->init_hooks();
         
             
        }


        private function init_hooks()
        {

           
            register_activation_hook(__FILE__, array($this, 'activate'));
            register_deactivation_hook(__FILE__, array($this, 'deactivate'));

        }

        function wpb_add_google_fonts()
        {
            wp_enqueue_style('wpb-google-fonts-com', '//fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap', '', null);
        }
  

        private function includes()
        {
            include_once MOOMORE_PLUGIN_PATH . 'includes/custom-post-types.php';           
        }

        function activate()
        {
          
            flush_rewrite_rules();
        }

        function deactivate()
        {
            flush_rewrite_rules();
        }

    }
}

$MoomoreProducts = MoomoreProducts::getInstance();
$MoomoreProducts->init();