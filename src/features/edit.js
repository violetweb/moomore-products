import { __ } from "@wordpress/i18n";
import { useEffect, useState, } from "@wordpress/element";
import { useBlockProps, InnerBlocks, RichText } from "@wordpress/block-editor";
import { useEntityProp } from "@wordpress/core-data";

import "./editor.scss";

export default function Edit({
    attributes,
    setAttributes 
    
}) {


    const { useSelect } = wp.data;
    
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );

    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');   
    const metaFeatures = meta.product_features;
    const [featureList, setFeatureList] = useState([]);

    const updateTitle = (newTitle) => {       
        setMeta({ ...meta, product_feature_heading: newTitle});
    };

    const onChangeFeature = (feature, i) => {

        const existing = getFeatureList();
        existing[i]["feature"] = feature; // update the feature info
        setFeatureList(existing);
        setMeta({ ...meta, product_features: existing }); // resave to db.
        
    }

    const getFeatureList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        return (meta['product_features']);


    }

    const remFeature = (data) => {
       
        const newList = metaFeatures.filter(item => item.id !== data.id); // returns a new list without that media id. (removes.)    
        setMeta({ ...meta, product_features: newList })
      
    }

    return (
        <>
      
           <div id="features" {...useBlockProps()}>  
             
                <ul>
                {metaFeatures && Object.values(metaFeatures).map((item, i) => (
                    <li className="feature-repeater" key={item.id}><button
                        data-id={item.id}
                        onClick={() => { remFeature(item) }}
                        className="btn-icon">
                        <i class="dashicons dashicons-minus"></i>
                    </button><RichText
                            value={item.feature}
                            onChange={(feature) => { onChangeFeature(feature, i) }}
                        />
                    </li>

                ))}
                </ul>
                <InnerBlocks
                    allowedBlocks={['moomore/repeater']}                    
                    template={[
                        ['moomore/repeater']                     
                       
                    ]}
                />
            </div>
         
        </>
    );
}