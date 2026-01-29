import { registerBlockType } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';
import Edit from './edit';

registerBlockType(metadata.name, {
    title: metadata.title,
    description: metadata.description,
    icon: 'admin-users',
    parent: ['moomore/features'],
    supports: {
        reusable: false,
        html: false,
    },
    usesContext: ['moomore/rows'],
    attributes: {
        id:{
            type: 'number',
        
        },
        feature: {
            type: 'string',
            source: 'html',
            selector: 'p',
        }
    },
    edit: Edit
  
});