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
    const metaSpecs = meta.product_specifications;
    const [specList, setSpecList] = useState([]);

    const updateTitle = (newTitle) => {       
        setMeta({ ...meta, product_spec_heading: newTitle});
    };

    const onChangeSpec = (spec, i) => {

        const existing = getSpecList();
        existing[i]["spec"] = spec; // update the feature info
        setSpecList(existing);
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
      
           <div id="specs" {...useBlockProps()}>  
             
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
                </ul>
                <InnerBlocks
                    allowedBlocks={['moomore/repeatertwo']}                    
                    template={[
                        ['moomore/repeatertwo']                     
                       
                    ]}
                />
            </div>
         
        </>
    );
}