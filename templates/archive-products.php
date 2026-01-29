<?php

$container_class = apply_filters( 'neve_container_class_filter', 'container', 'communities-archive' );
get_header();
?>
<style>
  a.category:hover,
  a.category:active,
  .category.active {
    background: #333333;
    color: #fff;
     padding: 5px 15px;
    margin-right: 20px;
  }
  a.category {
    display:inline-block;
    background: #dddddd;
    color: #333;
    padding: 5px 15px;
    margin-right: 20px;
  }
  span.type {position:absolute; top:0; left:0; font-size:10px;
    background:#eeeeee;
    text-align:center;
    padding:5px 10px;
    color: #333;
}
.row {
  display: -ms-flexbox; /* IE10 */
  display: flex;
  -ms-flex-wrap: wrap; /* IE10 */
  flex-wrap: wrap;
  padding: 0 4px;
}
.bi-arrow-right-circle-fill{
    vertical-align:bottom;
    position:absolute;
    right:0;
}
/* Create four equal columns that sits next to each other */
.column {
  -ms-flex: 33.333%; /* IE10 */
  flex: 33.3333%;
  max-width: 33.333%;
  padding: 0 4px;
}
a.community {
    position:relative;
    display:block;
   
}
.column img {
  margin-top: 8px;
  vertical-align: middle;
  width: 100%;
}
.category {
    background: #eeeeee;
    padding: 10px 15px;
}
.community-title {
    background-color:#333;
    color:#fff;
    padding:10px 20px;
    width:100%;
    display:block;
   
}
/* Responsive layout - makes a two column-layout instead of four columns */
@media screen and (max-width: 800px) {
  .column {
    -ms-flex: 50%;
    flex: 50%;
    max-width: 50%;
  }
}

/* Responsive layout - makes the two columns stack on top of each other instead of next to each other */
@media screen and (max-width: 600px) {
  .column {
    -ms-flex: 100%;
    flex: 100%;
    max-width: 100%;
  }
}
</style>
<?php
  $terms = get_terms([
  'taxonomy' => 'communities-category',
  'hide_empty' => false,
]);

?>

<div class="<?php echo esc_attr( $container_class ); ?>">

		<div id="wrapper">	
            <div id="screen-map">
<!--menu -->
<div class="hide qrt-section qrt-section-sf">
      <div class="row">
        <div class="col-lg-12">
          <h3 class="filter"> <span> FILTER </span></h3>
        </div>
      </div>
    <div class="qrt-filter qrt-mb-40">
        <?php if (sizeof($terms)>0){?>
                <a href="#" data-filter="*" class="category active"><i class="fas fa-filter"></i>All Categories</a>
            <?php
            foreach($terms as $cat){?>
                <a href="#" class="category" data-filter=".<?php echo $cat->slug;?>"><?php echo $cat->name;?></a>
             <?php 
             }
      }?>

    </div> 
</div>
</div>	
			<div class="row">
				         <?php if ( have_posts() ) { 
                            $num_posts = wp_count_posts( "communities")->publish;
                            $counter = 0;
                          ?>       
                            <div class="row">
                                <?php while ( have_posts() ) {
                                    $counter++;
                                    the_post(); 
                                    if ($counter == 1){
                                     echo '<div class="column">'; 
                                    }?>  

                                        <?php if ( has_post_thumbnail( get_the_ID() ) ) { ?>                                                                          
                                              <a class="community" href="<?php the_permalink(); ?>">                                             
                                                <?php the_post_thumbnail( 'large' ); ?>
                                          
                                            <?php $terms = get_the_terms( get_the_ID() , array( 'communities-category'))  ?>
                                      <?php     foreach ( $terms as $term ) {
                                                    $term_link = get_term_link( $term, array( 'communities-category') );
                                                    if( is_wp_error( $term_link ) )
                                                    continue;
                                                    echo '<span class="type">' . $term->name . '</span>';                                                    
                                                }?>
                                                <span class="community-title"><?php echo get_post_meta(get_the_ID(),'moo_community_title', true);?><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-arrow-right-circle-fill" viewBox="0 0 24 24">
  <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0M4.5 7.5a.5.5 0 0 0 0 1h5.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 1 0-.708.708L10.293 7.5z"/>
</svg></span>
                                                  </a>
                                    <?php }?>
                                    <?php if($counter % 3 == 0)  { ?>                                         
                                        </div>
                                        <div class="column">
                                    <?php }?>
                                    
                            <?php } ?>
                         </div>
            <?php wp_reset_postdata();
         } else { ?>
            <div class="archived-posts"><?php echo esc_html__( 'No posts matching the query were found.', 'your-translate-domain' ); ?></div>
         <?php } ?>
      </div>
         </div>
         </div>
   </main>
<?php
get_footer(); ?>