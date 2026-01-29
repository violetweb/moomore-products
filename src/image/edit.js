
import { __ } from "@wordpress/i18n";
import { useBlockProps, MediaPlaceholder } from "@wordpress/block-editor";
import { useEntityProp } from "@wordpress/core-data";

export default function Edit({
    attributes,
    setAttributes

}) {

    const blockProps = useBlockProps();

    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );
    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');
    const metaImage = meta.product_image;

    const mediaImagePreview = metaImage && (
        <img class="img-responsive" src={metaImage} alt={metaImage} />
    );

    const updateImageValues = metaImage;


    const onSelectImage = (image) => {
        if (!image || !image.url) {
            setMeta({ ...meta, product_image: image.url });
            return;
        }
    }


    const updateImage = (newURL) => {
        setMeta({ ...meta, product_image: newURL.url }); // string to db.
    };

    return(

        <div {...blockProps}>
            <div class="col-xl-6 col-md-6  order-md-0 order-1 wow fadeInUp">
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
        </div>
    )
}      