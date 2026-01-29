import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, RichText, MediaPlaceholder, InspectorControls } from '@wordpress/block-editor';
import { SelectControl, ButtonControl } from '@wordpress/components';


export default function Edit({ attributes, setAttributes, clientId }) {


    const blockProps = useBlockProps();

    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );

    const post_id = useSelect(select =>
        select("core/editor").getCurrentPostId()
    );
    const index = useSelect(
        (select) => select('core/block-editor').getBlockIndex(clientId),
        []
    );
    const { useState, useEffect } = wp.element;
 
    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');

    const metaDescription = meta.product_description;
    const metaTitle = meta.product_title;
    const metaShortDescription = meta.product_short_description;
   // const metaFeature = meta.product_features;
    const metaTagline = meta.product_tagline;
    const metaImage = meta.product_image;
    const metaFeatures = meta.product_features;
    const metaSpecs = meta.product_specifications;
    
    const [featureName, setFeatureName] = useState('');
    const [specName, setSpecName] = useState('');

    const mediaImagePreview = metaImage && (
        <img class="img-responsive" src={metaImage} alt={metaImage} />
    );

    const updateImageValues = metaImage;

    const { feature, newFeature, newSpec } = attributes;     

    const updateTitle = (newValue) => {
        setMeta({ ...meta, product_title: newValue });
    };
    const updateShortDescription = (newValue) => {
        setMeta({ ...meta, product_short_description: newValue });
    };
    const updateTagline = (newValue) => {
        setMeta({ ...meta, product_tagline: newValue });       
    };
    const updateDescription = (newValue) => {
        setMeta({ ...meta, product_description: newValue });
    }; 
    const onSelectImage = (image) => {
        if (!image || !image.url) {
            setMeta({ ...meta, product_image: image.url });
            return;
        }
    }  
    const allBrands = useSelect((select) => {           
        return select('core').getEntityRecords('postType', 'acetronic_brands', { per_page: -1 });                     
    }, [postType]);

    const getBrandList = (data) => {

        var options = [];

        if (data) {
            options.push({ value: 0, label: 'Select Brand' });
            data.forEach((post) => { // simple foreach loop
                options.push({ value: post.id, label: (post.title.rendered) ? post.title.rendered : post.id });
            });
        } else {
            options.push({ value: 0, label: 'Loading...' })
        }

        return options;
    }

    const getBrandById = (id) => {
        const data = allBrands      
        if (data){           
            const result = data.filter(data => data.id == id )                
            return result
        }
    }

    const getFeaturedMedia = (id) => {
        const result = wp.data.select('core').getMedia(id);
        if (result){
            return result.guid.rendered
        }
    }

    const updateImage = (newURL) => {
        setMeta({ ...meta, product_image: newURL.url }); // string to db.
    };

    const removeFeature = () => {
        setAttributes({
            feature: undefined
        });

    };

    const updateFeature = (newFeature) => {
        setAttributes(feature, newFeature)
        setMeta({ ...meta, product_features: [...featureList, { id: metaFeature.length, feature: newFeature }] });

    }

 
    const { brand } = attributes;


    const onBrandChange = (value) => {      
        setAttributes({brand: value})     
        setMeta({...meta, product_brand: value })    
    };


    const [brands, setBrands] = useState()
    
    const [specList, setSpecList] = useState([]);
  
    const onChangeFeature = (feature, i) => {       
        const existing = getFeatureList();
        existing[i]["feature"] = feature; // update the feature info      
        setMeta({ ...meta, product_features: existing }); // resave to db.        
    }

    const onAddFeature = (feature) => {
       const newItem = feature;
       setAttributes({newFeature: newItem});

    }

    const clickAddFeature = () => {

        const existing = getFeatureList();
        const i = existing.length + 1;
        const newfeature = attributes.newFeature;
       
        const newItem = {
            id: i,
            feature: newfeature,
        };              
        
        setMeta({ ...meta, product_features: [...existing, newItem] })
        setAttributes({ newFeature: '' });
        
    }

    const getFeatureList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        return (meta['product_features']);


    }

    

    const remFeature = (data) => {

        const newList = metaFeatures.filter(item => item.id !== data.id); // returns a new list without that media id. (removes.)    
        setMeta({ ...meta, product_features: newList })

    }

    const onAddSpec = (value) => {
        const newItem = value;
        setAttributes({ newSpec: newItem });
    }

    const clickAddSpec = () => {

        const existing = getSpecList();
        const i = existing.length + 1;
        const newvalue = attributes.newSpec;

        const newItem = {
            id: i,
            spec: newvalue,
        };
       
        setMeta({ ...meta, product_specifications: [...existing, newItem] })
        setAttributes({ newSpec: '' });

    }
    const onChangeSpec = (spec, i) => {

        const existing = getSpecList();
        existing[i]["spec"] = spec; // update the feature info      
        setMeta({ ...meta, product_specifications: existing }); // resave to db.

    }

    const getSpecList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        return (meta['product_specifications']);
    }

    const remSpec = (data) => {
        const newList = metaSpecs.filter(item => item.id !== data.id); // returns a new list without that media id. (removes.)    
        setMeta({ ...meta, product_specifications: newList })
    }

    return (
        <>
          <InspectorControls>               
                <SelectControl
                    label={__('Select Brand', 'moomore-blocks')}
                    value={brand}
                    options={getBrandList(allBrands)}
                    onChange={onBrandChange}
                />
        </InspectorControls>
        <div id="product-info" className="row">
            <div className="col-xl-4 col-md-6 align-self-center order-md-0 order-2">
                <div className="single-product-info-left">
                    <div class="brand-info mb-2">
                            
                                {
                                    (getBrandById(attributes.brand)) && Object.values(getBrandById(attributes.brand)).map((item) => (
                                        <div key={item.id}>{item.title.rendered}
                                            <img src={getFeaturedMedia(item.featured_media)} alt={item.title.rendered} /></div>
                                    ))
                                }
                          
                      </div>
                    <div class="content-info">
                        <span class="sub-title wow fadeInUp">
                            <RichText
                                placeholder={__('Tagline', 'product-plugin')}
                                tagname="span"
                                onChange={updateTagline}
                                value={metaTagline}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                            />
                        </span>
                        <h1 class="title wow fadeInUp">

                            <RichText
                                placeholder={__('Product Title', 'moomore-blocks')}
                                tagname="h1"
                                onChange={updateTitle}
                                value={metaTitle}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                               
                            />
                        </h1>


                        <p class="text wow fadeInUp">
                            <RichText
                                placeholder={__('Product Short Description', 'moomore-blocks')}
                                tagname="p"
         
                               onChange={updateShortDescription}
                                value={metaShortDescription}
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                default=""
                                className=""
                            />

                        </p>
                        <div class="content-btn wow fadeInUp">
                            <a class="btn btn-secondary me-xl-3" href="/get-quote?product={{product.id}}">GET QUOTE</a>
                            <a class="btn btn-outline-secondary" href="/view-details">VIEW DETAILS</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-5 col-md-5 order-md-0 order-1 wow fadeInUp">
                <div class="single-product-media">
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
            <div class="col-xl-3 col-md-12 order-md-0 order-3">
                   <div id="features" {...useBlockProps()}>
                        <h2>Features</h2>
                        <ul>
                            {metaFeatures && Object.values(metaFeatures).map((item, i) => (
                                <li className="feature-repeater" key={item.id}><button
                                    data-id={item.id}
                                    onClick={() => { remFeature(item) }}
                                    className="btn-icon">
                                    <i class="dashicons dashicons-minus"></i>
                                </button><RichText
                                    value={item.feature}
                                    placeholder="enter feature"
                                    onChange={(feature) => { onChangeFeature(feature, i) }}
                                /></li>
                                

                            ))}
                         <li>
                                <RichText                                    
                                    placeholder="enter feature" 
                                    value={newFeature}                                                                              
                                    onChange={(newFeature) => { onAddFeature(newFeature) }}                                                                                                                                       
                                />
                                <button
                                    variant="primary"
                                    onClick={clickAddFeature}
                                >Add++ Feature</button>
                                
                         </li>
                        </ul> 
                      
                    </div>

                    <div id="specs" {...useBlockProps()}>
                        <h2>Specifications</h2>
                        <ul>
                            {metaSpecs && Object.values(metaSpecs).map((item, i) => (
                                <li className="spec-repeater" key={item.id}><button
                                    data-id={item.id}
                                    onClick={() => { remSpec(item) }}
                                    className="btn-icon">
                                    <i class="dashicons dashicons-minus"></i>
                                </button><RichText
                                        value={item.spec}
                                        onChange={(spec) => { onChangeSpec(spec, i) }}
                                    />
                                </li>

                            ))}
                            <li>
                                <RichText
                                    placeholder="enter feature"
                                    value={newSpec}
                                    onChange={(newSpec) => { onAddSpec(newSpec) }}
                                />
                                <button
                                    variant="primary"
                                    onClick={clickAddSpec}
                                >Add++ Spec</button>

                            </li>
                        </ul>
                      
                    </div>

            </div>
        </div>
        </>
    )
}