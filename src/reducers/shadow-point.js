import log from '../log/log';
import {CHANGE_SELECTED_ITEMS} from './selected-items';
import {getColorsFromSelection} from '../helper/style-path';

const CHANGE_SHADOW_POINT = 'scratch-paint/shadow-point/CHANGE_SHADOW_POINT';
const CHANGE_SHADOW_POINT_X = 'scratch-paint/shadow-point/CHANGE_SHADOW_POINT_X';
const CHANGE_SHADOW_POINT_Y = 'scratch-paint/shadow-point/CHANGE_SHADOW_POINT_Y';
const initialState = {x: 5, y: 5};

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    switch (action.type) {
    case CHANGE_SHADOW_POINT:
        if (isNaN(action.shadowPoint)) {
            log.warn(`Invalid shadow point: ${action.shadowPoint}`);
            return state;
        }
        return action.shadowPoint;
    case CHANGE_SHADOW_POINT_X:
        if (isNaN(action.x)) {
            log.warn(`Invalid shadow point x: ${action.x}`);
            return state;
        }
        return {x: action.x, y: state.y};
    case CHANGE_SHADOW_POINT_Y:
        if (isNaN(action.y)) {
            log.warn(`Invalid shadow point y: ${action.y}`);
            return state;
        }
        return {x: state.x, y: action.y};
    case CHANGE_SELECTED_ITEMS:
        // Don't change state if no selection
        if (!action.selectedItems || !action.selectedItems.length) {
            return state;
        }
        // Bitmap mode doesn't have stroke width
        if (action.bitmapMode) {
            return state;
        }
        return getColorsFromSelection(action.selectedItems, action.bitmapMode).shadowPoint;
    default:
        return state;
    }
};

// Action creators ==================================
const changeShadowPoint = function (shadowPoint) {
    return {
        type: CHANGE_SHADOW_POINT,
        shadowPoint: shadowPoint
    };
};
const changeShadowPointX = function (x) {
    return {
        type: CHANGE_SHADOW_POINT_X,
        x: x
    };
};
const changeShadowPointY = function (y) {
    return {
        type: CHANGE_SHADOW_POINT_Y,
        y: y
    };
};

export {
    reducer as default,
    changeShadowPoint,
    changeShadowPointX,
    changeShadowPointY,
    CHANGE_SHADOW_POINT,
    CHANGE_SHADOW_POINT_X,
    CHANGE_SHADOW_POINT_Y
};
