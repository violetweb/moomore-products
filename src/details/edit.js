import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function Edit({ clientId, attributes, setAttributes, postId }) {


    const blockProps = useBlockProps();

    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );
    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');

    const metaTitle = meta.moo_community_title;
    const metaDescription = meta.moo_community_description;
    const metaTagline = meta.moo_community_tagline;


    const post_id = useSelect(select =>
        select("core/editor").getCurrentPostId()
    );

    const cats = useSelect((select) => {
        return select('core').getEntityRecords('taxonomy', 'communities-category', {
            per_page: 100,
            post: post_id
        });
    }, []);

    const updateTitle = (newValue) => {
        setMeta({ ...meta, moo_community_title: newValue });
    };

    const updateDescription = (newValue) => {
        setMeta({ ...meta, moo_community_description: newValue });
    };

    const updateTagline = (newValue) => {
        setMeta({ ...meta, moo_community_tagline: newValue });
    };  

    return (
    <div {...blockProps}>
        <div id="details" class="two-columns">
            <div>
                <ul class="tags">
                    {cats && cats.map((cat) => (
                        <li key={cat.id}>{cat.name}</li>
                    ))}
                </ul>
                <h3>
                    <RichText
                        placeholder={__('Victory Green', 'moomore-blocks')}
                        tagname="h3"
                        onChange={updateTitle}
                        value={metaTitle}
                        allowedFormats={['core/bold', 'core/italic', 'core/link']}
                        default=""
                        className="community-title"
                    /></h3>
                <h2>
                    <RichText
                        placeholder={__('Discover your new home at Victory Green', 'moomore-blocks')}
                        tagname="h3"
                        onChange={updateTagline}
                        value={metaTagline}
                        allowedFormats={['core/bold', 'core/italic', 'core/link']}
                        default=""
                        className="community-tagline"
                    />
                </h2>
            </div>
            <div>
                <RichText
                    placeholder={__('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam posuere, nisi vestibulum placerat pellentesque, nisi arcu cursus sem, at venenatis libero eros a ex. Morbi vestibulum nibh purus, in finibus purus tristique vitae. Mauris at tortor non velit vestibulum venenatis. Phasellus porttitor arcu id urna congue malesuada. Proin mollis ante risus, ut ultrices nibh ultrices et. Morbi non sem metus. Aenean eu tellus lacus. Nullam interdum tempus maximus. Sed id tristique quam, commodo convallis arcu.', 'moomore-blocks')}
                    tagname="p"
                    onChange={updateDescription}
                    value={metaDescription}
                    allowedFormats={['core/bold', 'core/italic', 'core/link']}
                    default=""
                    className="community-description"
                />
            </div>
        </div>
    </div>
    )
}