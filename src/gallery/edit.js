import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, BlockIcon,  MediaPlaceholder } from '@wordpress/block-editor';

import './editor.scss';


export default function Edit({ clientId, attributes, setAttributes, postId }) {


    const blockProps = useBlockProps();
    const { useState, useEffect } = window.wp.element;
    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    ); 
  

    const [lookList, setLookList] = useState({});
    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');
    const metaGallery = meta.product_gallery;
    
    const {images} = attributes; 

    const updateGallery = (newValue) => {      
       
        var filteredImages = newValue.map((image,index) => ({ id: image.id, order: index, url: image.url })) 
      
        setAttributes({ images: filteredImages })     
        setMeta({ ...meta, product_gallery: filteredImages }) // why isn't this saving?
       
        
    };


    
    const mediaGalleryPreview = metaGallery && (
         
          metaGallery.map((image) => <img class="img-responsive" src={image.url} alt={image.id} />
        )
        

    );
    

    const getLookList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        const list = meta['product_gallery'];
        return list;
    }


    return (
        <div id="gallery">            
            <div class="row">
                <div class="col">
                    <a href="#">
                        <MediaPlaceholder
                            multiple
                            gallery
                            allowedTypes={["image"]}
                            addToGallery={true}
                            icon={<BlockIcon icon="format-gallery" />}
                            labels={{
                                title: "Product Gallery",
                                instructions: "Assign images to the Take a Look gallery.",
                            }}
                            onSelect={updateGallery}
                            value={metaGallery}
                            mediaPreview={mediaGalleryPreview}
                         
                        />
                    </a>
                </div>
            </div>
        </div>
    )

}