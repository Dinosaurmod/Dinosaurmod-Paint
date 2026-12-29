import paper from 'dinosaurmod-paper';
import PropTypes from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import bindAll from 'lodash.bindall';
import Modes from '../lib/modes';
import ColorStyleProptype from '../lib/color-style-proptype';
import { MIXED } from '../helper/style-path';

import { changeFillColor, DEFAULT_COLOR } from '../reducers/fill-style';
import { changeMode } from '../reducers/modes';
import { clearSelectedItems, setSelectedItems } from '../reducers/selected-items';
import { setCursor } from '../reducers/cursor';
import { changeCurrentlySelectedShape } from '../reducers/sussy-mode';

import { clearSelection, getSelectedLeafItems } from '../helper/selection';
import SussyTool from '../helper/bit-tools/sussy-tool';
import SussyModeComponent from '../components/bit-sussy-mode/bit-sussy-mode.jsx';

class BitSussyMode extends React.Component {
    constructor(props) {
        super(props);
        bindAll(this, [
            'activateTool',
            'deactivateTool'
        ]);
    }
    componentDidMount() {
        if (this.props.isSussyModeActive) {
            this.activateTool(this.props);
        }
    }
    componentWillReceiveProps(nextProps) {
        if (this.tool) {
            // console.log("shape nextprops", nextProps.color, nextProps.filled, nextProps.thickness)
            // console.log("shape props", this.props.color, this.props.filled, this.props.thickness)
            if ((nextProps.color !== this.props.color) && nextProps.color.primary != null) {
                this.tool.setColor(nextProps.color);
            }
            if (nextProps.selectedItems !== this.props.selectedItems) {
                this.tool.onSelectionChanged(nextProps.selectedItems);
            }
            if (nextProps.filled !== this.props.filled) {
                this.tool.setFilled(nextProps.filled);
            }
            if (nextProps.thickness !== this.props.thickness ||
                    nextProps.zoom !== this.props.zoom) {
                this.tool.setThickness(nextProps.thickness);
            }
            if (nextProps.shape !== this.props.shape) {
                this.tool.setShape(nextProps.shape);
            }
        }

        if (nextProps.isSussyModeActive && !this.props.isSussyModeActive) {
            this.activateTool();
        } else if (!nextProps.isSussyModeActive && this.props.isSussyModeActive) {
            this.deactivateTool();
        }
    }
    shouldComponentUpdate(nextProps) {
        return nextProps.isSussyModeActive !== this.props.isSussyModeActive;
    }
    componentWillUnmount() {
        if (this.tool) {
            this.deactivateTool();
        }
    }
    activateTool() {
        clearSelection(this.props.clearSelectedItems);
        // Force the default brush color if fill is MIXED or transparent
        const fillColorPresent = this.props.color.primary !== MIXED && this.props.color.primary !== null;
        if (!fillColorPresent) {
            this.props.onChangeFillColor(DEFAULT_COLOR);
        }

        if (!this.props.shape) {
            this.props.onSetSelectedShape("smile");
        }

        this.tool = new SussyTool(
            this.props.setSelectedItems,
            this.props.clearSelectedItems,
            this.props.setCursor,
            this.props.onUpdateImage,
            () => this.props.isPerfectValue
        );
        this.tool.setColor(this.props.color);
        this.tool.setFilled(this.props.filled);
        this.tool.setThickness(this.props.thickness);
        this.tool.setShape(this.props.shape);
        this.tool.activate();
    }
    deactivateTool() {
        this.tool.deactivateTool();
        this.tool.remove();
        this.tool = null;
    }
    render() {
        return (
            <SussyModeComponent
                isSelected={this.props.isSussyModeActive}
                onMouseDown={this.props.handleMouseDown}
            />
        );
    }
}

BitSussyMode.propTypes = {
    clearSelectedItems: PropTypes.func.isRequired,
    color: ColorStyleProptype,
    filled: PropTypes.bool,
    shape: PropTypes.string.isRequired,
    handleMouseDown: PropTypes.func.isRequired,
    isSussyModeActive: PropTypes.bool.isRequired,
    isPerfectValue: PropTypes.bool.isRequired,
    onChangeFillColor: PropTypes.func.isRequired,
    onSetSelectedShape: PropTypes.func.isRequired,
    onUpdateImage: PropTypes.func.isRequired,
    selectedItems: PropTypes.arrayOf(PropTypes.instanceOf(paper.Item)),
    setCursor: PropTypes.func.isRequired,
    setSelectedItems: PropTypes.func.isRequired,
    thickness: PropTypes.number.isRequired,
    zoom: PropTypes.number.isRequired
};

const mapStateToProps = state => ({
    color: state.scratchPaint.color.fillColor,
    filled: state.scratchPaint.fillBitmapShapes,
    isSussyModeActive: state.scratchPaint.mode === Modes.BIT_SUSSY,
    selectedItems: state.scratchPaint.selectedItems,
    shape: state.scratchPaint.sussyMode.shape,
    isPerfectValue: state.scratchPaint.isPerfectValue,
    thickness: state.scratchPaint.bitBrushSize,
    zoom: state.scratchPaint.viewBounds.scaling.x
});
const mapDispatchToProps = dispatch => ({
    clearSelectedItems: () => {
        dispatch(clearSelectedItems());
    },
    setSelectedItems: () => {
        dispatch(setSelectedItems(getSelectedLeafItems(), false /* bitmapMode */));
    },
    setCursor: cursorString => {
        dispatch(setCursor(cursorString));
    },
    handleMouseDown: () => {
        dispatch(changeMode(Modes.BIT_SUSSY));
    },
    onChangeFillColor: fillColor => {
        dispatch(changeFillColor(fillColor));
    },
    onSetSelectedShape: shape => {
        dispatch(changeCurrentlySelectedShape(shape));
    }
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(BitSussyMode);
