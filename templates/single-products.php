<?php

$terms = get_the_terms(get_the_ID(),"product-category");
get_header();
?>
<style>
	h1,h2,h3,h4,h5,h6 {
		font-family: 'DM Sans';
	}
	h1 {
		font-size:3.75rem;
		line-height:130%;
	}
	h2 {
		font-size: 3rem;
		line-height:139%;
	}
	span.term {
		font-size:1rem;
		letter-spacing: 0.25rem;
		text-transform:uppercase;
	}
	body {
		font-family: 'DM Sans';
		font-size: 14px;		
	}
	p {
		font-size: 16px;
		line-height: 24px;
		margin-bottom:20px;
	}
	#feature-list li {
		font-size: 20px;
		line-height: 24px;
		padding: 80px 0;
	}
	#details {
		padding:80px 0 50px 0;
	}
	#banner {
		position:relative;
	}
	#banner img.banner {
		z-index:98;
	}
	#logo {
		position:absolute;
		width:300px;
		height:300px;
		bottom:75px;
		margin: 0 auto;
		left: calc(50% - 150px); 
		bottom:10px;
		z-index:99;

	}
	.img-fluid {
		max-width:100%;
		height: auto;
	}
ul{
	list-style:none;
	margin-left:-20px;
}
#product-info li {
  font-size: 1.25rem;
  font-weight: 500;
  margin-bottom:5px;
  border-bottom:1px solid #333;
}
#product-info li i {
	margin-right:20px;
}
	.row-cols-2 > * {
		flex: 0 0 auto;
		width: 50%;
	}
	.row {
	  --bs-gutter-x: 1.5rem;
		--bs-gutter-y: 0;
		display: flex;
		flex-wrap: wrap;
		margin-top: calc(var(--bs-gutter-y) * -1);
		margin-right: calc(var(--bs-gutter-x) * -.5);
		margin-left: calc(var(--bs-gutter-x) * -.5);
	}
	.qrt-section-description p {
		font-family: 'Outfit';
		font-size: 20px;
		line-height:150%;
		padding:40px 0 20px 0;
	}
	.btn-outline {
		border:1px solid #333333;
		background-color: #fff;
		color: #333;
		font-size:14px;
		display: inline-block;
  		font-weight: 400;
  		text-align: center;
  		white-space: nowrap;
  		vertical-align: middle;	
		padding: .375rem .75rem;
		font-size: 1rem;
		line-height: 1.5;
		border-radius: .25rem;
		transition: color .15s ease-in-out,background-color .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out;
	}
	.btn-outline:hover,
	.btn-outline:active {
		color: #bb0000;
		background-color: #fff;

	}
	ul.tags {
		margin-left: 10px;
		margin-bottom:20px;
	}
	.tags li {
		display:inline-block;
		margin-right: 20px;
		background: #eeeeee;
		color:#000;
		padding:5px 15px;
		text-align:center;
	}
	#blurb div {
		
		 padding:80px 100px;
	}
	#take-a-look > div,
	#quick-links > div {
		 background-color:#efefef; 
		 padding:50px;
	}
	#take-a-look div.col {
		padding: 15px;
	}
	.col-6 {
		-webkit-box-flex: 0;
  		-ms-flex: 0 0 50%;
  		flex: 0 0 50%;
  		max-width: 50%;
	}
	.col-4 {
		  -webkit-box-flex: 0;
  		-ms-flex: 0 0 33.3333%;
  		flex: 0 0 33.3333%;
  		max-width: 33.33333%;
	}
	.text-center {
		text-align: center;
	}
	.card {
		background-color:#fff;  
		border-bottom:5px solid #efefef; 
		border-top:1px solid #333;
		padding:20px 10px;
		margin:24px;
	}
	.col-12{
		width:100%;
	}

	#product-info h3 {
		font-size:2rem;
		font-family: "DM Sans";
	}
#product-info .h1 {
  font-size: 1.125rem;
  line-height: 1.2;
 
  font-family: "DM Sans", Sans-serif;  
  margin-bottom: 35px;  
  font-weight:700;
}
#product-info h1.title {
  font-family: "DM Sans";
  color:#111111;
 line-height: 1.2;
 
  font-family: "DM Sans", Sans-serif;  
  margin-bottom: 35px;  
  font-weight:700;
}
#product-info .feature-title {
  font-family:"DM Sans";
  color: #111111;
  
}
#product-info .sub-title,
{
  font-weight: 400;
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
#product-info .fadeInUp {
  -webkit-animation-name: fadeInUp;
  animation-name: fadeInUp;
}
#product-info .single-product-info-left p {
  font-size: 18px;
  line-height: 1.5;
  font-weight: 400;
  margin-bottom: 35px;
}
#product-info .single-product .btn {
  font-size: 14px;
  padding: 9px 20px;
  margin-bottom: 10px;
}
#product-info .single-product-info-left {
  padding:0 40px;
}
#product-info .single-product-media img {
  width:100%;
  height: auto;
  object-fit:cover;
}
#cover img {
	object-fit:cover;
	width:100%;
}
#cover {
	max-height:300px;
	overflow:hidden;
	margin:0;
	padding:0;
}
.choose-bg {
  position: absolute;
  left: 0;
  top: 0;
  width: 45%;
  height: 100%;
  background: #edf8ff;
  z-index: -1;
}
</style>
	<div class="container-fluid">		
	
				<?php
				/**
				 *  Executes actions before the post content.
				 *
				 * @since 2.3.8
				 */		

				if ( have_posts() ) {
					while ( have_posts() ) {
						the_post();   
						echo get_the_ID();?>                                             
					<!--  	<div id="cover" class="position-relative">						
							<?php // the_post_thumbnail('large', 'class=img-fluid');?>
							<div class="position-absolute top-50 start-50">
								<div class="col-12">
									<h1>title goes here</h1>
									<p>Something here</p>
								</div>
							</div>
						</div>
					-->
						<div class="container">
							<div id="product-info" class="row">
				
							<div class="col-xl-4 col-md-6 align-self-center order-md-0 order-2">
								<div class="single-product-info-left">
									<div class="content-info"><span class="sub-title wow fadeInUp">
										<div role="textbox" aria-multiline="true" aria-label="Tagline" aria-readonly="false" tagname="span" contenteditable="true" class="block-editor-rich-text__editable rich-text" style="white-space: pre-wrap; min-width: 1px;">
											<?php foreach($terms as $term){ 
												echo '<span class="term text-uppercase">' . $term->slug . '</span>';
											} ?>
									</div></span>
									<h1 class="title wow fadeInUp"><?php echo get_post_meta(get_the_ID(),"product_title",true)?></h1>
								</div>
								<p><?php echo get_post_meta(get_the_ID(), "product_short_description",true);?></p>
								<a class="btn btn-primary" href="/products/get-quote?id=17">Get Quote</a>
								</div>
							</div>
						<div class="col-xl-5 col-md-5 order-md-0 order-1 wow fadeInUp">
							<img src="<?php echo get_post_meta(get_the_ID(),"product_image",true);?>" alt="<?php echo get_post_meta(get_the_ID(),"product_title",true);?>"/>
						</div>
						<div class="col-xl-3 col-md-1 order-md-1 order-2 wow fadeInUp">
							<span class="term">FEATURES</span>
							<ul class="mb-5">
							<?php $features = get_post_meta(get_the_ID(),"product_features",false);
							if($features){
								foreach ($features as $feature){
									foreach ($feature as $f){
										echo '<li><i class="fa fa-check" aria-hidden="true"></i>' . $f["feature"] . '</li>';
									}
								}
							}
							?>
							</ul>
							<span class="term">PROCESSES</span>
							<ul>
								<li>Plastics Injection Molding</li>
								<li>Hot Stamping</li>
								<li>Mold Temperature Controller</li>
								<li>Plastic Extruder</li>
							</ul>
						</div>
					</div>
			</div>
			
				<?php $video = get_post_meta(get_the_ID(),"product_video_cover",true);
					$video_url = $video["video_url"];
					$video_content = $video['video_content'];
					$video_title = $video['video_title'];
					$video_text_color = $video['video_text_color'];
					$video_overlay_color = $video['video_overlay_color'];
				if ($video) { ?>
			<div class="row no-gutters wp-block-cover">
				<span aria-hidden="true" class="wp-block-cover__background has-background-dim"  style="background-color: <?php echo $video_overlay_color;?>; opacity: 0.5;"></span>
				<video class="wp-block-cover__video-background intrinsic-ignore" autoplay="" muted="" loop="" playsinline="" src="<?php echo $video_url;?>" data-object-fit="cover"></video>
				<div class="wp-block-cover__inner-container is-layout-flow wp-block-cover-is-layout-flow">
					<h1 class="has-text-align-center" style="color:<?php echo $video_text_color;?>"><?php echo $video_title;?></h1>
					<p class="has-text-align-center has-large-font-size" style="color:<?php echo $video_text_color; ?>"><?php echo $video_content;?></p>
				</div>
			</div>
			<?php } ?>
			
	</div>

			
				<?php $circle = get_post_meta(get_the_ID(),"product_circle",true); 
				
				if ($circle) { ?>
				<div id="circle" class="container">
							<h1 class="text-center"><?php echo $circle["title"]; ?></h1>
							<p  class="text-center"><?php echo $circle["tagline"]; ?></p>
					<div class="row">
						<div class="col-4">
							<?php echo $circle["item1"]["title"];?>
							<?php echo $circle["item1"]["blurb"]; ?>

							<?php echo $circle["item2"]["title"]; ?>
							<?php echo $circle["item2"]["blurb"]; ?>
						</div>
						<div class="col-4">
									<img src="<?php echo $circle["image"]; ?>"
										alt="<?php echo $circle["title"]; ?>" />
						</div>
						<div class="col-4">
							<?php echo $circle["item3"]["title"]; ?>
							<?php echo $circle["item3"]["blurb"]; ?>
							<?php echo $circle["item4"]["title"]; ?>
							<?php echo $circle["item4"]["blurb"]; ?>						
						</div>
					</div>
				</div>
					<?php } ?>
			<div id="gallery">
					<?php $images = get_post_meta(get_the_ID(), "product_gallery", false);
					if ($images) {
						foreach ($images as $img) { ?>
								<img src="<?php echo $img; ?>" alt="<?php echo get_post_meta(get_the_ID(), "product_title", true) ?>" />;
							<?php
						}
					}
					?>
			</div>
			</div>

		
				<?php $blurb = get_post_meta(get_the_ID(), "product_blurb", false);	
				foreach ($blurb as $b) {		
					
					$blurbtitle = $b['title'];
					$blurb = $b['blurb'];
					$buttonText = $b['buttonText'];
					$buttonColor = $b['buttonColor'];
					$buttonHref = $b['buttonHref'];
					$buttonTextColor = $b['buttonTextColor'];
					$text_color = $b['textColor'];
					$background_color = $b['backgroundColor'];
				}?>
					<div id="blurb" class="container-fluid"  style="background-color: <?php echo $background_color; ?>;">
				<div class="wp_block_cover">
					<div class="container">
						<h2 style="color: <?php echo $text_color;?>;"><?php echo $blurbtitle;?></h2>
						<p style="color: <?php echo $text_color; ?>;"><?php echo $blurb;?></p>
						<p><a class="btn" style="background: <?php echo $buttonColor; ?>; color: <?php echo $buttonTextColor?>;" href="<?php echo $buttonHref; ?>"><?php echo $buttonText;?></a></p>
					</div>
				</div>

			</div>
			</div>
<?php
					}
				} else {
					get_template_part('template-parts/content', 'none');
				}

				?>
			
			<?php $pdfs = get_post_meta(get_the_ID(),"product_pdfs",true); 
				
				if ($pdfs) { 
					echo $pdfs;?>
				
			<?php 
				} ?>
	
	</div>
<?php
get_footer();