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

    const index = useSelect(
        (select) => select('core/block-editor').getBlockIndex(clientId),
        []
    );

    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');

    const metaBrand = meta.product_brand; // {brand_logo, brand_name, brand_description, ind }

    const metaBrandLogo = metaBrand.brand_logo;
    const metaBrandName = metaBrand.brand_name;
    const metaBrandDescription = metaBrand.brand_description;

    const [brand, setBrand] = useState({});

    const updateBrandname = (newBrandname) => {
        const newObj = Object.assign(brand, { brand_name: newBrandname});
        setBrand(newObj);
        setMeta({ ...meta, product_brand: brand });

    };

    const onSelectBrandLogo = (logo) => {
        if (!logo || !logo.url) {
            const newObj = Object.assign(brand, { brand_logo: logo.url });
            setBrand(newObj);
            setMeta({ ...meta, product_brand: brand });
            return;
        }
    }

    const mediaBrandPreview = metaBrand && (
        <img class="img-responsive" src={metaBrand.brand_logo} alt={metaBrand.brand_logo} />
    );


    const updateBrandLogo = (newURL) => {
        const newObj = Object.assign(brand, { brand_logo: logo.url });
        setBrand(newObj);
        setMeta({ ...meta, product_brand: brand });
    };

    return (
        <div id="brand">
            <div class="row">
                <div class="col-12">
                    <a href="#">
                        <MediaPlaceholder
                            icon="dashicons-format-image"
                            onSelect={updateBrandLogo}
                            onSelectURL={onSelectBrandLogo}
                            onError={(err) => console.log(err)}
                            accept="image/*"
                            labels={{
                                title: __('Brand Logo'),
                                instructions: __('Upload / Set Brand Logo.')
                            }}
                            allowedTypes={['image']}
                            mediaPreview={mediaBrandPreview}
                            value={metaBrand.brand_logo}
                        />
                    </a>


                </div>
            </div>
          
        </div>
    )

}