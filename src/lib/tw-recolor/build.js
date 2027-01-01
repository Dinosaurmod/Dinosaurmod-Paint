/* eslint-disable import/no-commonjs */

const OLD_PRIMARY_COLOR = '#76fa02';
const OLD_DARK_PRIMARY_COLOR = '#5cc302';

const loader = source => `
    const original = ${JSON.stringify(source)};

    const getSRC = () => {
        const recolored = typeof Recolor === 'object' ? (
            original.replace(/${OLD_PRIMARY_COLOR}/gi, Recolor.primary)
                .replace(/${OLD_DARK_PRIMARY_COLOR}/gi, '#00000038')
        ) : original;
        return 'data:image/svg+xml;,' + encodeURIComponent(recolored);
    };

    export default getSRC;
`;

module.exports = loader;