import BlankLineBeforeExportDefault from './blank-line-before-export-default.js';
import RemoveReactImport from './remove-react-import.js';

const customPlugins = {
  rules: {
    'remove-react-import': RemoveReactImport,
    'blank-line-before-export-default': BlankLineBeforeExportDefault,
  },
};

export default customPlugins;
