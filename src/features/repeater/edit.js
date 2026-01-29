import { useEffect, useState, useRef } from '@wordpress/element';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import './editor.scss';

export default function Edit({
    attributes,
    setAttributes,
    context   
  
}) {
    
  
    const blockProps = useBlockProps();  
    const {feature } = attributes;  

    const { useSelect} = wp.data;      
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );
    const postId = useSelect(select =>
        select("core/editor").getCurrentPostId()
    );

    const [featureList, setFeatureList] = useState([]);
    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');
    const metaFeature = meta.product_features;

    const titleRef = useRef();

    const removeFeature = () => {
        setAttributes({
           feature: undefined
        });
        
    };
   
    const updateFeature = (newFeature) => {       
        setAttributes(feature, newFeature)      
        setMeta({...meta, product_features: [...featureList, {id:metaFeature.length, feature: newFeature }]});
      
    }

    const getFeatureList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        return (meta['product_features']);
     
        
    }
   
    const addFeature = (newFeature) => {

        setAttributes(feature, newFeature);

    }
    useEffect(() => {
        
        setFeatureList(null);
        setFeatureList(getFeatureList())
    
    }, [featureList]);
   
      return (    
        <>          
         
            <div {...blockProps}>

                   <ul>
                
             
              
                <RichText
                    ref={titleRef}
                    placeholder="Put your feature information here."                    
                    tagName="li"
                    onChange={updateFeature}
                    value={feature}
                    allowedFormats={[]}
                />
              
             
                </ul>
                                
            </div>
        </>

    );
}