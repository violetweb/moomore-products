import { __ } from '@wordpress/i18n';

export default function Edit({attributes, setAttributes}) {

   const { useSelect } = wp.data;
   
   const {
      getBlockRootClientId,
      getBlockIndex,
      getBlocks,
   } = useSelect('core/block-editor');

   const blocks = getBlocks();
  

}