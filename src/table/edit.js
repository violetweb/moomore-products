import { __ } from '@wordpress/i18n';
import { useEntityProp } from '@wordpress/core-data';
import { useBlockProps, RichText, MediaPlaceholder, InspectorControls } from '@wordpress/block-editor';
import { SelectControl, ButtonControl } from '@wordpress/components';


export default function Edit({ attributes, setAttributes, clientId }) {


    const blockProps = useBlockProps();

    const { useSelect } = wp.data;
    const postType = useSelect(
        (select) => select('core/editor').getCurrentPostType(),
        []
    );

    const post_id = useSelect(select =>
        select("core/editor").getCurrentPostId()
    );
    const index = useSelect(
        (select) => select('core/block-editor').getBlockIndex(clientId),
        []
    );
    const { useState, useEffect } = wp.element;

    const [meta, setMeta] = useEntityProp('postType', postType, 'meta');

    const metaTables = meta.product_tables;

    const [featureName, setFeatureName] = useState('');
    const [specName, setSpecName] = useState('');

    const { table, newTable } = attributes;

    const updateTableRow = (newValue) => {
        setMeta({ ...meta, product_table: newValue });
    };
    
    
    const removeTableRow = () => {
        setAttributes({
            table: undefined
        });

    };

    const updateTable = (newTableRow) => {
        setAttributes(table, newTableRow)
        setMeta({ ...meta, product_tables: [...tableList, { id: metaTable.length, table: newTable }] });

    }

    const clickAddFeature = () => {

        const existing = getTableList();
        const i = existing.length + 1;
        const newtable = attributes.newTable;

        const newItem = {
            id: i,
            table: newtable
        };

        setMeta({ ...meta, product_table: [...existing, newItem] })
        setAttributes({ newTable: '' });

    }

    const getTableList = () => {
        const meta = wp.data.select('core/editor').getEditedPostAttribute('meta');
        return (meta['product_table']);


    }



    const remFeature = (data) => {

        const newList = metaTable.filter(item => item.id !== data.id); // returns a new list without that media id. (removes.)    
        setMeta({ ...meta, product_table: newTableList })

    }


    return (
        <>
                <div class="col-md-12 order-md-0 order-3">
                    <div id="table" {...useBlockProps()}>                       
                        <ul>
                            {metaTables && Object.values(metaTables).map((item, i) => (
                                <li className="feature-repeater" key={item.id}><button
                                    data-id={item.id}
                                    onClick={() => { remTableRow(item) }}
                                    className="btn-icon">
                                    <i class="dashicons dashicons-minus"></i>
                                </button><RichText
                                        value={item.table}
                                        placeholder="enter feature"
                                        onChange={(table) => { onChangeTable(table, i) }}
                                    /></li>


                            ))}
                            <li>
                                <RichText
                                    placeholder="enter table"
                                    value={newTableRow}
                                    onChange={(newTableRow) => { onAddTableRow(newTableRow) }}
                                />
                                <button
                                    variant="primary"
                                    onClick={clickAddFeature}
                                >Add++ Row</button>

                            </li>
                        </ul>

                    </div>

                    <div id="specs" {...useBlockProps()}>
                        <h2>Specifications</h2>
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
                            <li>
                                <RichText
                                    placeholder="enter feature"
                                    value={newSpec}
                                    onChange={(newSpec) => { onAddSpec(newSpec) }}
                                />
                                <button
                                    variant="primary"
                                    onClick={clickAddSpec}
                                >Add++ Spec</button>

                            </li>
                        </ul>

                   

                </div>
            </div>
        </>
    )
}