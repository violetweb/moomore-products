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
    const {spec } = attributes;  

    const { useSelect} = wp.data;      
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );
    const postId = useSelect(select =>
        select("core/editor").getCurrentPostId()
    );

    const [specList, setSpecList] = useState([]);
    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');
    const metaSpecs = meta.product_specifications;

    const titleRef = useRef();

    const removeSpec = () => {
        setAttributes({
           spec: undefined
        });
    };
   
    const updateSpec = (newSpec) => {       
        setAttributes(spec, newSpec)      
        setMeta({...meta, product_specifications: [...specList, {id:metaSpecs.length, spec: newSpec }]});
      
    }

    const getSpecList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        return (meta['product_specifications']);
     
        
    }

   
    useEffect(() => {
        
        setSpecList(null);
        setSpecList(getSpecList())
    
    }, [specList]);
   
      return (    
        <>          
         
            <div {...blockProps}>

                   <ul>
                
                {context['moomore/specrows']}
              
                <RichText
                    ref={titleRef}
                    placeholder="Put your spec information here."                    
                    tagName="li"
                    onChange={updateSpec}
                    value={spec}
                    allowedFormats={[]}
                />
              
             
                </ul>
            </div>
        </>

    );
}