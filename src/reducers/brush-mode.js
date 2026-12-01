import log from '../log/log';

const CHANGE_BRUSH_SIZE = 'scratch-paint/brush-mode/CHANGE_BRUSH_SIZE';
const CHANGE_SEG_SIZE = CHANGE_BRUSH_SIZE + 1;
const CHANGE_BRUSH_TYPE = 'scratch-paint/brush-mode/CHANGE_BRUSH_TYPE';
const initialState = { brushSize: 10, segSize: 10, brushType: "CIRCLE" };

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    let {segSize, brushSize, brushType} = state;
    switch (action.type) {
        case CHANGE_BRUSH_SIZE:
            if (isNaN(action.brushSize)) {
                log.warn(`Invalid brush size: ${action.brushSize}`);
                return state;
            }
            return { brushSize: Math.max(1, action.brushSize), segSize, brushType };
        case CHANGE_SEG_SIZE:
            if (isNaN(action.segSize)) {
                log.warn(`Invalid smoothing setting: ${action.segSize}`);
                return state;
            }
            return { brushSize, segSize: Math.max(0, action.segSize), brushType };
        case CHANGE_BRUSH_TYPE:
            return { brushSize, segSize, brushType: String(action.brush) };
        default:
            return state;
    }
};

// Action creators ==================================
const changeBrushSize = function (brushSize) {
    return {
        type: CHANGE_BRUSH_SIZE,
        brushSize: brushSize
    };
};

const changeSegSize = function (segSize) {
    return {
        type: CHANGE_SEG_SIZE,
        segSize: segSize
    };
};

const setBrushType = function (type) {
    return {
        type: CHANGE_BRUSH_TYPE,
        brush: type
    };
};

export {
    reducer as default,
    changeBrushSize,
    changeSegSize,
    setBrushType,
};
