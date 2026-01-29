
import { registerBlockType } from '@wordpress/blocks';
import Edit from './edit';
import metadata from './block.json';
import './editor.scss';

registerBlockType(metadata.name, {

    attributes: metadata.attributes,
    title: metadata.title,
    api_version: 3,
    icon: 'buddicons-pm',
    category: metadata.category,
    description: metadata.description,
    keywords: metadata.keywords,
    edit: Edit,
    save: () => {
        return null
    }

});

