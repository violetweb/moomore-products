import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import {
    useBlockProps,
    BlockIcon,
    InnerBlocks,
    RichText,
    MediaPlaceholder,
    InspectorControls,
    PanelColorSettings,
    BlockControls,
    AlignmentToolbar
   

} from '@wordpress/block-editor';

import {
    TextControl,
    SelectControl,
    Button,
    PanelBody,
    withColors,
   ToolbarGroup, ToolbarButton,
   PanelRow
} from '@wordpress/components';


export default function Edit({ clientId, attributes, setAttributes, postId }) {

    const {backgroundColor, alignment, column, buttonColor, buttonTextColor, buttonHref } = attributes;

    const blockProps = useBlockProps();


    const onChangeBackgroundColor = (newBackgroundColor) => {
        
        setAttributes({ backgroundColor: newBackgroundColor });   

        const curr = metaBlurb;
        const newObj = Object.assign(curr, { backgroundColor: newBackgroundColor });
        setMeta({ ...meta, product_blurb: newObj });    
    }

    const onChangeButtonColor = (newButtonColor) => {
        setAttributes({ buttonColor: newButtonColor });
        const curr = metaBlurb;
        const newObj = Object.assign(curr, { buttonColor: newButtonColor });
        setMeta({ ...meta, product_blurb: newObj });
    }

    const onChangeButtonTextColor = (newButtonTextColor) => {
        setAttributes({ buttonTextColor: newButtonTextColor });
        const curr = metaBlurb;
        const newObj = Object.assign(curr, { buttonTextColor: newButtonTextColor });
        setMeta({ ...meta, product_blurb: newObj });
    }

    const onChangeButtonText = (newButtonText) => {
        setAttributes({ buttonText: newButtonText });
        const curr = metaBlurb;
        const newObj = Object.assign(curr, { buttonText: newButtonText });
        setMeta({ ...meta, product_blurb: newObj });
    }

    const onChangeTextColor = (newTextColor) => {

        setAttributes({ blurbTextColor: newTextColor });

        const curr = metaBlurb;       
        const newObj = Object.assign(curr, { textColor: newTextColor });
        setMeta({ ...meta, product_blurb: newObj });
    }

    const onChangeButtonHref = (newButtonHref) => {
        setAttributes({ buttonHref: newButtonHref });
        const curr = metaBlurb;
        const newObj = Object.assign(curr, { buttonHref: newButtonHref });
        setMeta({ ...meta, product_blurb: newObj });
    }

    const onChangeAlignment = (newAlignment) => {
        setAttributes({
            alignment: newAlignment === undefined ? 'none' : newAlignment
        });
    }
    const onChangeColumn = (newValue) => {
        setAttributes({
            column: newValue === undefined ? 'none' : newValue
        });
    }
    const { useState, useEffect } = wp.element;
    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    )

    const post_id = useSelect(select =>
        select("core/editor").getCurrentPostId()
    );

    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');   
    const metaBlurb = meta.product_blurb; // contains content in array title, blurb.    
  
  //dbfields: title,blurb,textColor,backgroundColor,buttonText,buttonColor,buttonTextColor
    
    const blurbTitle = metaBlurb ? metaBlurb.title : '';
    const blurbBlurb = metaBlurb ? metaBlurb.blurb : '';
    const blurbTextColor = metaBlurb ? metaBlurb.textColor : '';
    const blurbBackgroundColor = metaBlurb ? metaBlurb.backgroundColor : '';
    const blurbImage = metaBlurb ? metaBlurb.image : 'https://placehold.co/600x400';
    const blurbButtonText = metaBlurb ? metaBlurb.buttonText : '';
    const blurbButtonColor = metaBlurb ? metaBlurb.buttonColor : '';
    const blurbButtonTextColor = metaBlurb ? metaBlurb.buttonTextColor: '';
    
    const [blurb, setBlurb] = useState({});
    
    const index = useSelect(
        (select) => select('core/block-editor').getBlockIndex(clientId),
        []
    );
    const updateBlurb = (newValue) => {
        
        const curr = metaBlurb;            
        const newObj = Object.assign(curr, { blurb: newValue });          
        setMeta({ ...meta, product_blurb: newObj }) 
        
    };

    const updateBlurbTitle = (newValue) => {
        
        const curr = metaBlurb;        
        const newObj = Object.assign(curr, {title: newValue });   
      
        setMeta({ ...meta, product_blurb: newObj }) 
    };

    const updateButtonText = (newValue) => {
        
        const curr = metaBlurb;       
        const newObj = Object.assign(curr, { buttonText: newValue});        
        setMeta({ ...meta, product_blurb: newObj })
       
    };

    const metaImage = blurbImage;
   
    const mediaImagePreview = metaImage && (
        <img class="img-responsive" src={metaImage} alt={metaImage} />
    );

    const updateImageValues = metaImage;
    const onSelectImage = (image) => {
        if (!image || !image.url) {

            const curr = metaBlurb;
            const newObj = Object.assign(curr, { image: image.url });
            setBlurb(newObj);
            setMeta({ ...meta, product_blurb: newObj })           
            return;
        }
    }


    const updateImage = (newURL) => {
        const curr = metaBlurb;
        const newObj = Object.assign(curr, { image: newURL.url }) 
        setBlurb(newObj);      
      
        setMeta({ ...meta, product_blurb: newObj });
    };

    useEffect(() => {  
       
        if (metaBlurb && metaBlurb.length <1){
           
            setMeta({ ...meta, product_blurb: { image: 'https://placehold.co/600x400', textColor: "#fff", backgroundColor: "#000", blurb: "Some Text", title: "Main Title", buttonText: "Replace Moi", buttonTextColor: "#fff", buttonColor: "#bb0000", column: "left"}});
            
        }else if (metaBlurb && metaBlurb.length > 0) {
            
            setMeta({...meta, metaBlurb});
        }
        console.log(metaImage);
    }, []);

    const options = [
        { label: 'Left', value: 'order-first' },
        { label: 'Right', value: 'order-last' },       
    ];
    return (
        <>
            <InspectorControls>
                <PanelBody title="Text">
                    <PanelRow>
                        <TextControl
                            label="Button HREF (anchor tag)"
                            onChange={(value) => setAttributes({ buttonHref: value })}
                            value={buttonHref}
                        />
                    </PanelRow>
                </PanelBody>
                <PanelBody title="Column Settings">
                    <PanelRow>
                        <SelectControl
                            label="Image on Left or Right?"
                            value={attributes.selectedOption} // The attribute for the select's value
                            options={options}
                            onChange={onChangeColumn}
                        />
                    </PanelRow>
                </PanelBody>
                <PanelBody title="Color Settings">
                  
                    <PanelColorSettings
                        title={__('Content Settings', 'ka-example-block')}
                        initialOpen={false}
                        colorSettings={[
                            {
                                value: blurbTextColor,
                                onChange: onChangeTextColor,
                                label: __('Text color', 'ka-example-block')
                            },
                            {
                                value: blurbBackgroundColor,
                                onChange: onChangeBackgroundColor,
                                label: __('Background color', 'ka-example-block')
                            }
                          
                        ]}
                    />     
                    <PanelColorSettings
                        title={__('Button Settings', 'ka-example-block')}
                        initialOpen={false}
                        colorSettings={[
                           
                            {
                                value: blurbButtonTextColor,
                                onChange: onChangeButtonTextColor,
                                label: __('Button Text color', 'ka-example-block')
                            },
                            {
                                value: blurbButtonColor,
                                onChange: onChangeButtonColor,
                                label: __('Button Background color', 'ka-example-block')
                            }
                          
                        ]}
                    />    
                   
                </PanelBody>
                
            </InspectorControls>
            <div id="blurb" style={{ backgroundColor: backgroundColor }} {...useBlockProps}>
                <BlockControls>
                    <ToolbarGroup>
                        <AlignmentToolbar
                            value={alignment}
                            onChange={onChangeAlignment}
                        />                    
                    </ToolbarGroup>
                </BlockControls>
                <div class="row">
                        <div class={'col-sm-6 ' + column}>
                    <a href="#">
                        <MediaPlaceholder
                            icon="dashicons-format-image"
                            onSelect={updateImage}
                            onSelectURL={onSelectImage}
                            onError={(err) => console.log(err)}
                            accept="image/*"
                            allowedTypes={['image']}
                            labels={{
                                title: __('Blurb Image'),
                                instructions: __('Upload / assign product image.')
                            }}
                            mediaPreview={mediaImagePreview}
                            value={updateImageValues}
                        />
                    </a>
                    </div><div class="col-sm-6">
                <RichText
                    placeholder={__('Blurb Title Goes Here!', 'moomore-blocks')}
                    tagName="h3"
                    onChange={updateBlurbTitle}
                    value={blurbTitle}
                    allowedFormats={['core/bold','core/italic','core/link']}
                    default="Replace Me"
                    style={{ textAlign: alignment, color: blurbTextColor }}
                      
                />
                <RichText
                    placeholder={__('Lorem ipsum', 'moomore-blocks')}
                    tagName="div"
                    onChange={updateBlurb}
                    value={blurbBlurb}
                    allowedFormats={['core/bold', 'core/italic', 'core/link']}
                    default=""
                    style={{ textAlign: alignment, color: blurbTextColor }}
                />
                    <RichText
                        placeholder={__('CALL TO ACTION', 'moomore-blocks')}
                        tagName="a"
                        onChange={updateButtonText}
                        value={blurbButtonText}
                        allowedFormats={['core/bold', 'core/italic', 'core/link']}
                        default=""
                        className="btn"
                        style={{ display:'inline-block', padding: '5px 15px', textAlign: alignment, background: blurbButtonColor, color: blurbButtonTextColor  }}
                    />
                <div>
                    </div></div>
                </div>
                </div>
           
    </>
    )
}