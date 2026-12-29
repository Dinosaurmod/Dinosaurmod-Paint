import React from 'react';
import PropTypes from 'prop-types';
import ToolSelectComponent from '../tool-select-base/tool-select-base.jsx';
import messages from '../../lib/messages.js';

import arrowIcon from './arrow.svg';

const BitArrowModeComponent = props => (
    <ToolSelectComponent
        imgDescriptor={messages.arrow}
        imgSrc={arrowIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
    />
);

BitArrowModeComponent.propTypes = {
    isSelected: PropTypes.bool.isRequired,
    onMouseDown: PropTypes.func.isRequired
};

export default BitArrowModeComponent;
