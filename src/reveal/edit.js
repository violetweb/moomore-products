import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, MediaPlaceholder } from '@wordpress/block-editor';


export default function Edit({ clientId, attributes, postId }) {


    const blockProps = useBlockProps();

    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );

    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');

    const metaReveal = meta.reveal;

    const updateReveal = (newURL) => {
        setMeta({ ...meta, reveal: newURL.url });

    };

    const onSelectCover = (logo) => {
        if (!logo || !logo.url) {
            setMeta({ ...meta, product_cover: logo.url });
            return;
        }

    }


    const mediaCoverPreview = metaCover && (
        <img class="img-responsive" src={metaCover} alt={metaCover} />
    );

    const updateCoverValues = metaCover;

    const metaLogo = meta.product_cover.image;

    const mediaLogoPreview = metaLogo && (
        <img class="img-responsive" src={metaLogo} alt={metaLogo} />
    );


    return (
        <div id="banner">
            <div class="row">
                <div class="col-12">
                    <a href="#">
                        <MediaPlaceholder
                            icon="dashicons-format-image"
                            onSelect={updateBack}
                            onSelectURL={onSelectBack}
                            onError={(err) => console.log(err)}
                            accept="image/*"
                            labels={{
                                title: __('Image Back'),
                                instructions: __('Upload / Assign cover image.')
                            }}
                            allowedTypes={['image']}
                            mediaPreview={mediaBack}
                            value={updateBack}
                        />
                    </a>
                    <a href="#">
                        <MediaPlaceholder
                            icon="dashicons-format-image"
                            onSelect={updateFront}
                            onSelectURL={onSelectFront}
                            onError={(err) => console.log(err)}
                            accept="image/*"
                            labels={{
                                title: __('Image Front'),
                                instructions: __('Upload / Assign image.')
                            }}
                            allowedTypes={['image']}
                            mediaPreview={mediaFront}
                            value={updateFront}
                        />
                    </a>

                </div>
            </div>
       
       
        </div>
    )

}