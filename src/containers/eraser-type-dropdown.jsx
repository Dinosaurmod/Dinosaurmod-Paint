import paper from 'dinosaurmod-paper';
import {connect} from 'react-redux';
import bindAll from 'lodash.bindall';
import PropTypes from 'prop-types';
import React from 'react';

import EraserTypeDropdownComponent from '../components/eraser-type-dropdown/eraser-type-dropdown.jsx';
import { setIsInvertedValue } from '../../reducers/isinverted';
import confirmStyles from './confirmation.css';

class EraserTypeDropdown extends React.Component {
    constructor (props) {
        super(props);
        bindAll(this, [
            'getEraserTypeName',
            'handleChangeEraserTypeInside',
            'handleChangeEraserTypeOutside',
            'handleChoose',
            'handleOpenDropdown',
            'handleClickOutsideDropdown',
            'cancelEraserTypeChange',
            'setDropdown',
        ]);
    }
    getEraserTypeName (eraserType) {
        return eraserType;
    }

    handleChangeEraserTypeInside () {
        if (this.dropDown.isOpen()) {
            this.props.onInvertedChange(false);
        }
    }
    handleChangeEraserTypeOutside () {
        if (this.dropDown.isOpen()) {
            this.props.onInvertedChange(true);
        }
    }
    handleChoose () {
        if (this.dropDown.isOpen()) {
            this.dropDown.handleClosePopover();
            this.props.onUpdateImage();
        }
    }
    handleOpenDropdown () {
        this.savedEraserType = this.props.isInvertedValue;
    }
    handleClickOutsideDropdown (e) {
        e.stopPropagation();
        this.cancelEraserTypeChange();
    }
    cancelEraserTypeChange () {
        this.dropDown.handleClosePopover();

        this.props.onInvertedChange(this.savedEraserType);
        this.savedEraserType = null;
    }
    setDropdown (element) {
        this.dropDown = element;
    }
    render () {
        return (
            <EraserTypeDropdownComponent
                componentRef={this.setDropdown}
                eraserType={this.props.isInvertedValue}
                getEraserTypeName={this.getEraserTypeName}
                onChoose={this.handleChoose}
                onClickOutsideDropdown={this.handleClickOutsideDropdown}
                onHoverInside={this.handleChangeEraserTypeInside}
                onHoverOutside={this.handleChangeEraserTypeOutside}
                onOpenDropdown={this.handleOpenDropdown}
            />
        );
    }
}

FontDropdown.propTypes = {
    onInvertedChange: PropTypes.func.isRequired,
    isInvertedValue: PropTypes.bool,
    onUpdateImage: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
    isInvertedValue: state.scratchPaint.isInvertedValue,
});
const mapDispatchToProps = dispatch => ({
    onInvertedChange: isInvertedValue => {
        dispatch(setIsInvertedValue(isInvertedValue));
    },
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(EraserTypeDropdown);
