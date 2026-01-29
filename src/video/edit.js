import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import {
    useBlockProps, MediaPlaceholder, MediaUpload, RichText, BlockIcon, InspectorControls,
    PanelColorSettings, getBlockIndex
} from '@wordpress/block-editor';

import {  
    PanelBody,
    withColors,
    ToolbarGroup, ToolbarButton
} from '@wordpress/components';


export default function Edit({ clientId, attributes, setAttributes }) {

    const blockProps = useBlockProps();

    const {video_text, video_overlay, ind, video_title, video_content, video_url } = attributes;

    const { useSelect } = wp.data;
    const { useState, useEffect } = wp.element;

    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );

    const index = useSelect(
       (select) => select('core/block-editor').getBlockIndex(clientId),
        []
    );
  
    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');        
   
    const metaVideoCover = meta.product_video_cover;
  
  
    const [videoCover, setVideoCover] = useState({});

    const updateVideoTitle = (newValue) => {
    
        const newObj = Object.assign(videoCover, { ind: 0, video_title: newValue, video_content: metaVideoCover.video_content, video_url:metaVideoCover.video_url, video_overlay_color: metaVideoCover.video_overlay_color, video_text_color: metaVideoCover.video_text_color });       
        setMeta({ ...meta, product_video_cover: newObj });
    };

    const updateVideoContent = (newValue) => {

        const newObj = Object.assign(videoCover, { ind: 0, video_title: metaVideoCover.video_title, video_content: newValue, video_url: metaVideoCover.video_url, video_overlay_color: metaVideoCover.video_overlay_color, video_text_color: metaVideoCover.video_text_color });        
        setMeta({ ...meta, product_video_cover: newObj });

    };

    const updateVideoUrl = (videoURL) => {
        
        const newObj = Object.assign(videoCover, { ind: 0, video_title: metaVideoCover.video_title, video_content: metaVideoCover.video_content, video_url: videoURL, video_overlay_color: metaVideoCover.video_overlay_color, video_text_color: metaVideoCover.video_text_color });      
        setMeta({ ...meta, product_video_cover: newObj });
    }

 
    const onChangeTextColor = (newTextColor) => {
        const newObj = Object.assign(videoCover, { ind: 0, video_title: metaVideoCover.video_title, video_content: metaVideoCover.video_content, video_url: metaVideoCover.video_url, video_overlay_color: metaVideoCover.video_overlay_color, video_text_color: newTextColor });
        setMeta({ ...meta, product_video_cover: newObj });
    }

    const onChangeAlignment = (newAlignment) => {
        setAttributes({
            alignment: newAlignment === undefined ? 'none' : newAlignment,
        });
    };
   const onChangeOverlayColor = (newOverlayColor) => {

       const newObj = Object.assign(videoCover, { ind: 0, video_title: metaVideoCover.video_title, video_content: metaVideoCover.video_content, video_url: metaVideoCover.video_url, video_overlay_color: newOverlayColor, video_text_color: metaVideoCover.video_text_color });       
       setMeta({ ...meta, product_video_cover: newObj });
   }


    function isEmpty(obj) {
        for (var prop in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, prop)) {
                return false;
            }
        }

        return true
    }
  
    const onSelectVideo = (selected) => {        

        const newObj = Object.assign(videoCover, { ind: 0, video_title: metaVideoCover.video_title, video_content: metaVideoCover.video_content, video_url: selected.url, video_overlay_color: metaVideoCover.video_overlay_color, video_text_color: metaVideoCover.video_text_color });              
        setMeta({...meta, product_video_cover: newObj});
    }

    useEffect(() => {                      
      if(metaVideoCover.video_title == undefined || metaVideoCover.video_title == "Pretty Bunny") {      
          const newObj = Object.assign(videoCover, { ind: 0, video_title: 'Pretty Bunny', video_content: 'Change this content.', video_url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', video_overlay_color: '#000000', video_text_color: '#ffffff' })
          setMeta({...meta, product_video_cover: newObj});
      }

    }, []);

    return (
        <>
        <InspectorControls>
            <PanelBody>

                <PanelColorSettings
                    title={__('Video Cover Settings', 'products-block')}
                    initialOpen={false}
                    colorSettings={[
                        {
                            value:'',
                            onChange: onChangeTextColor,
                            label: __('Text color', 'products-block')
                        },
                       {
                            value: '',
                            onChange: onChangeOverlayColor,
                            label: __('Background Overlay color', 'products-block')
                        }
                    ]}
                />

            </PanelBody>
        </InspectorControls>
        <div id="video" class="wp-block-cover">
           
                <div class="wp-block-cover__background has-background-dim-60 has-background-dim" style={{ backgroundColor: metaVideoCover.video_overlay_color, opacity: 0.5 }}>     </div>
            <video class="wp-block-cover__video-background intrinsic-ignore" autoplay="true" muted="true" loop="true" playsinline="" src={metaVideoCover.video_url} data-object-fit="cover"></video>
            
            <div class="wp-block-cover__inner-container is-layout-flow wp-block-cover-is-layout-flow">
                <RichText
                    placeholder={__('title', 'moomore-blocks')}
                    tagName="h2"
                    onChange={updateVideoTitle}
                    value={metaVideoCover.video_title}
                    allowedFormats={['core/bold', 'core/italic', 'core/link']}
                    style={{ color: metaVideoCover.video_text_color }}
                />
                <RichText
                    placeholder={__('blurb paragraph', 'moomore-blocks')}
                    tagName="p"
                    onChange={updateVideoContent}
                    value={metaVideoCover.video_content}
                    allowedFormats={['core/bold', 'core/italic', 'core/link']}
                        style={{ color: metaVideoCover.video_text_color }}
                />
                <p class="has-text-align-center has-large-font-size">
                    <MediaPlaceholder
                    allowedTypes={["video"]}  
                    onSelect={onSelectVideo}                                      
                    addToGallery={true}
                    icon={<BlockIcon icon="format-gallery" />}
                    labels={{
                        title: "Video",
                        instructions: "Choose Video",
                    }}
                    onSelectURL={updateVideoUrl}
                    value={metaVideoCover.video_url}

                /> </p>
            </div>

        </div>
        </>         
    )

}