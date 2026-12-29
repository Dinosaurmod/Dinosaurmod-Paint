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
import { changeTrianglePolyCount, changeTrianglePointCount } from '../reducers/triangle-mode';

import { clearSelection, getSelectedLeafItems } from '../helper/selection';
import TriangleTool from '../helper/bit-tools/triangle-tool';
import TriangleModeComponent from '../components/bit-triangle-mode/bit-triangle-mode.jsx';

class BitTriangleMode extends React.Component {
    constructor(props) {
        super(props);
        bindAll(this, [
            'activateTool',
            'deactivateTool'
        ]);
    }
    componentDidMount() {
        if (this.props.isTriangleModeActive) {
            this.activateTool(this.props);
        }
    }
    componentWillReceiveProps(nextProps) {
        if (this.tool) {
            // console.log("triangle nextprops", nextProps.color, nextProps.filled, nextProps.thickness)
            // console.log("triangle props", this.props.color, this.props.filled, this.props.thickness)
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
            if (nextProps.sideCount !== this.props.sideCount) {
                this.tool.setSideCount(nextProps.sideCount);
            }
            if (nextProps.pointCount !== this.props.pointCount) {
                this.tool.setPointCount(nextProps.pointCount);
            }
        }

        if (nextProps.isTriangleModeActive && !this.props.isTriangleModeActive) {
            this.activateTool();
        } else if (!nextProps.isTriangleModeActive && this.props.isTriangleModeActive) {
            this.deactivateTool();
        }
    }
    shouldComponentUpdate(nextProps) {
        return nextProps.isTriangleModeActive !== this.props.isTriangleModeActive;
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

        if (typeof this.props.sideCount !== "number") {
            this.props.onSetSideCount(3);
        }
        if (typeof this.props.pointCount !== "number") {
            this.props.onSetPointCount(1);
        }

        this.tool = new TriangleTool(
            this.props.setSelectedItems,
            this.props.clearSelectedItems,
            this.props.setCursor,
            this.props.onUpdateImage,
            () => this.props.isPerfectValue
        );
        this.tool.setSideCount(this.props.sideCount);
        this.tool.setPointCount(this.props.pointCount);
        this.tool.setColor(this.props.color);
        this.tool.setFilled(this.props.filled);
        this.tool.setThickness(this.props.thickness);
        this.tool.activate();
    }
    deactivateTool() {
        this.tool.deactivateTool();
        this.tool.remove();
        this.tool = null;
    }
    render() {
        return (
            <TriangleModeComponent
                isSelected={this.props.isTriangleModeActive}
                onMouseDown={this.props.handleMouseDown}
            />
        );
    }
}

BitTriangleMode.propTypes = {
    clearSelectedItems: PropTypes.func.isRequired,
    color: ColorStyleProptype,
    filled: PropTypes.bool,
    handleMouseDown: PropTypes.func.isRequired,
    isTriangleModeActive: PropTypes.bool.isRequired,
    onChangeFillColor: PropTypes.func.isRequired,
    onUpdateImage: PropTypes.func.isRequired,
    selectedItems: PropTypes.arrayOf(PropTypes.instanceOf(paper.Item)),
    setCursor: PropTypes.func.isRequired,
    setSelectedItems: PropTypes.func.isRequired,
    sideCount: PropTypes.number.isRequired,
    pointCount: PropTypes.number.isRequired,
    onSetSideCount: PropTypes.func.isRequired,
    onSetPointCount: PropTypes.func.isRequired,
    isPerfectValue: PropTypes.bool.isRequired,
    thickness: PropTypes.number.isRequired,
    zoom: PropTypes.number.isRequired
};

const mapStateToProps = state => ({
    color: state.scratchPaint.color.fillColor,
    filled: state.scratchPaint.fillBitmapShapes,
    isTriangleModeActive: state.scratchPaint.mode === Modes.BIT_TRIANGLE,
    selectedItems: state.scratchPaint.selectedItems,
    sideCount: state.scratchPaint.triangleMode.trianglePolyCount,
    pointCount: state.scratchPaint.triangleMode.trianglePointCount,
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
        dispatch(changeMode(Modes.BIT_TRIANGLE));
    },
    onChangeFillColor: fillColor => {
        dispatch(changeFillColor(fillColor));
    },
    onSetSideCount: sideCount => {
        dispatch(changeTrianglePolyCount(sideCount));
    },
    onSetPointCount: pointCount => {
        dispatch(changeTrianglePointCount(pointCount));
    }
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(BitTriangleMode);
