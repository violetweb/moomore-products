import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, MediaUpload } from '@wordpress/block-editor';


export default function Edit({ clientId, attributes, setAttributes, postId }) {


    const blockProps = useBlockProps();

    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );

    const { useState, useEffect } = window.wp.element;

    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');


    const [sitePlanList, setSitePlanList] = useState({});
    const metaSitePlans = meta.product_pdfs;
    

    const remSitePlan = (data) => {

        const newList = sitePlanList.filter(item => item.media_id !== data.media_id); // returns a new list without that media id. (removes.)
        setSitePlanList(newList)
        setMeta({ ...meta, product_pdfs: sitePlanList })
    }

    const onSelectMedia = (media) => {

        setAttributes({
            media_id: media.id,
            media_url: media.url,
            media_name: media.filename
        });

        const newPlan = {
            media_url: media.url,
            media_name: media.name,
            media_id: media.id
        }
        const combinedList = sitePlanList
        combinedList.push(newPlan)
     //   [...featureList, { id: metaFeature.length + 1, feature: newFeature }]
        setMeta({ ...meta, product_pdfs: combinedList })
        console.log(combinedList)
    }

    const getSitePlanList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        const list = meta['product_pdfs'];
        return list;
    }

    useEffect(() => {

        setSitePlanList(getSitePlanList())
          

    }, []);



    return (
        <div {...blockProps}>
            <div class="pdfs">
                <ul>
                    {
                        sitePlanList && Object.values(sitePlanList).map((item) => (
                            <li key={item.media_id}><a href={item.media_url} target="_new" >{item.media_name}</a>&nbsp;&nbsp;<button data-id={item.media_id} onClick={() => { remSitePlan(item) }} className="btn-icon">
                                <i class="dashicons dashicons-minus"></i>
                            </button></li>
                        ))
                    }
                </ul>

                <MediaUpload
                    onSelect={onSelectMedia}
                    type="pdf"
                    value={sitePlanList}
                    render={({ open }) => (
                        <button className="wp-block-button" onClick={open}>
                            Upload PDF!
                        </button>
                    )}
                />
            </div>
        </div>     
    )
}