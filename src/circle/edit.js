import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, RichText, MediaPlaceholder } from '@wordpress/block-editor';


export default function Edit({ clientId, attributes, setAttributes, postId }) {


    const blockProps = useBlockProps();

    const { useSelect } = wp.data;
    const { useState, useEffect } = window.wp.element;

    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );
    const post_id = useSelect(select =>
        select("core/editor").getCurrentPostId()
    );

    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');

    
    const metaCircle = meta.product_circle;
  
    const Item1 = (metaCircle.item1) ? metaCircle.item1 : {title: 'Placeholder Title', blurb: 'Placeholder blurb'}
    const Item2 = (metaCircle.item2) ? metaCircle.item2 : { title: 'Placeholder Title', blurb: 'Placeholder blurb' }
    const Item3 = (metaCircle.item3) ? metaCircle.item3 : { title: 'Placeholder Title', blurb: 'Placeholder blurb' }
    const Item4 = (metaCircle.item4) ? metaCircle.item4 : { title: 'Placeholder Title', blurb: 'Placeholder blurb' }

  
    const [circle, setCircle] = useState({ title: 'Replace the title', tagline: 'Tagline', image: 'https://placehold.co/600x400', item1: { title: 'Item 1', blurb: 'Lorem ipsom' }, item2: { title: 'Item 2', blurb: 'Lorem ipsom' }, item3: { title: 'Item 3', blurb: 'Lorem ipsom' }, item4: { title: 'Item 4', blurb: 'Lorem ipsom' } });
  
    const updateTagline = (newValue) => {

        
        const newObj = Object.assign(circle, { tagline: newValue });
        setCircle(newObj);
        setMeta({ ...meta, product_circle: circle }) 
        console.log(circle)
    };
    
     const updateTitle = (newValue) => {

        const newObj = Object.assign(circle, { title: newValue });
        setCircle(newObj);
        setMeta({ ...meta, product_circle: circle })

    };

 
     const updateItem1Title = (newValue) => {
       
        const newObj = Object.assign(circle, {item1: { title: newValue, blurb: circle.item1.blurb } });  
        setCircle(newObj);          
        setMeta({ ...meta, product_circle: circle })       
        console.log(circle.item1)
    };

    const updateItem1P = (newValue) => {

        const newObj = Object.assign(circle, {item1:  {title: circle.item1.title, blurb: newValue }});
        setCircle(newObj);        
        setMeta({ ...meta, product_circle: circle })
        
    };

    const updateItem2Title = (newValue) => {

        const newObj = Object.assign(circle, {item2: {title: newValue, blurb: circle.item2.blurb}});
        setCircle(newObj);      
        setMeta({ ...meta, product_circle: circle })
       
    };

    const updateItem2P = (newValue) => {

        const newObj = Object.assign(circle, {item2: {title:circle.item2.title, blurb: newValue } });
        setCircle(newObj);        
        setMeta({ ...meta, product_circle: circle })

    };

    const updateItem3Title = (newValue) => {

        const newObj = Object.assign(circle, {item3: { title: newValue, blurb: circle.item3.title} });
        setCircle(newObj);   
        setMeta({ ...meta, product_circle: circle })


    };

    const updateItem3P = (newValue) => {

        const newObj = Object.assign(circle, {item3: { title: circle.item3.title, blurb: newValue }});
        setCircle(newObj);
     
        setMeta({ ...meta, product_circle: circle })


    };


    const updateItem4Title = (newValue) => {

        const newObj = Object.assign(circle, {item4: { title: newValue, blurb: circle.item4.blurb }});
        setCircle(newObj);
       
        setMeta({ ...meta, product_circle: circle })


    };

    const updateItem4P = (newValue) => {

        const newObj = Object.assign(circle, {item4: { title: circle.item4.title, blurb: newValue } });
        setCircle(newObj);
        
        setMeta({ ...meta, product_circle: circle })


    };


    const metaImage = metaCircle.image;
    
    const mediaImagePreview = metaImage && (
        <img class="img-responsive" src={metaImage} alt={metaImage} />
    );

    const updateImageValues = metaImage;
    const onSelectImage = (image) => {
        if (!image || !image.url) {
            const newObj = Object.assign(circle, { image: image.url })
            setCircle(newObj)
            setMeta({ ...meta, product_circle: circle });
            return;
        }
    }


    const updateImage = (newURL) => {
        const newObj = Object.assign(circle, { image: newURL.url })
        setCircle(newObj)
        setMeta({ ...meta, product_circle: circle });
    };

    useEffect(() => {      
        
        if (metaCircle && metaCircle.length < 1) {
            setMeta({ ...meta, product_circle: circle })
        }else{
            const newObj = Object.assign(circle, metaCircle)
            setCircle(metaCircle)
            
        }
  
    }, []);


    return (
      
        <div id="circle" class="section section-pad feature">
            <div class="container">
                <div class="row justify-content-center text-center">
                    <div class="col-md-7">
                        <div class="comm-head">                            
                                <RichText
                                    placeholder={__('Tagline', 'moomore-blocks')}
                                    tagname="h6"
                                    onChange={updateTagline}
                                    value={metaCircle.tagline}
                                    allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                    default="Replace this tagline"
                                    className="sub-title"
                                />
                             <RichText
                                placeholder={__('Title', 'moomore-blocks')}
                                tagname="h1"
                                onChange={updateTitle}
                                value={metaCircle.title}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default="Replace this title"
                                className="main-heading"
                            />
                        </div>
                    </div>
                </div>
                <div class="gaps size-lg"></div>
                <div class="gaps"></div>
                <div class="row">
                    <div class="col-md-3 text-right pr-0">
                        <div class="feature-item feature-item-h">
                          
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="h2"
                                onChange={updateItem1Title}
                                value={Item1.title}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default="Tester"
                                className="feature-heading"
                            />
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="p"
                                onChange={updateItem1P}
                                value={Item1.blurb}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className="feature-p"
                            />
                        </div>
                        <div class="feature-item feature-item-i">
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="h2"
                                onChange={updateItem2Title}
                                value={Item2.title}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className="feature-heading"
                            />
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="p"
                                onChange={updateItem2P}
                                value={Item2.blurb}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className="feature-p"
                            />
                                   </div>
                    </div>
                    <div class="col-md-6 p-0">
                        <div class="feature-img res-m text-center">
                            <a href="#">
                                <MediaPlaceholder
                                    icon="dashicons-format-image"
                                    onSelect={updateImage}
                                    onSelectURL={onSelectImage}
                                    onError={(err) => console.log(err)}
                                    accept="image/*"
                                    allowedTypes={['image']}
                                    labels={{
                                        title: __('Product Image'),
                                        instructions: __('Upload / assign product image.')
                                    }}
                                    mediaPreview={mediaImagePreview}
                                    value={updateImageValues}
                                />
                            </a>
                        </div>
                    </div>
                    <div class="col-md-3 pl-0">
                        <div class="feature-item feature-item-j">
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="h2"
                                onChange={updateItem3Title}
                                value={Item3.title}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className="feature-heading"
                            />
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="p"
                                onChange={updateItem3P}
                                value={Item3.blurb}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className="feature-p"
                            />
                                     </div>
                        <div class="feature-item feature-item-k">
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="h2"
                                onChange={updateItem4Title}
                                value={Item4.title}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className="feature-heading"
                            />
                            <RichText
                                placeholder={__('Not  Just an Item ', 'moomore-blocks')}
                                tagname="p"
                                onChange={updateItem4P}
                                value={Item4.blurb}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className="feature-p"
                            />
                                    </div>
                    </div>
                </div>
            </div>
        </div>
    )
}