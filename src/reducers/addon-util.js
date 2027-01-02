import GradientTypes from '../lib/gradient-types';

const roundedRectSeparateKey = 'dm:paint:roundedRectSeparate';
const colorPaletteKey = 'dm:paint:colorPalette';

const TOGGLE_ROUNDED_RECT_MODE = 'scratch-paint/addon-util/TOGGLE_ROUNDED_RECT_MODE';
const OVERRIDE_COLOR_PALETTE = 'scratch-paint/addon-util/OVERRIDE_COLOR_PALETTE';
const DELETE_COLOR_FROM_PALETTE = 'scratch-paint/addon-util/DELETE_COLOR_FROM_PALETTE';
const ADD_COLOR_TO_PALETTE = 'scratch-paint/addon-util/ADD_COLOR_TO_PALETTE';
const EDIT_COLOR_FROM_PALETTE = 'scratch-paint/addon-util/EDIT_COLOR_FROM_PALETTE';
const SHIFT_COLOR_IN_PALETTE = 'scratch-paint/addon-util/SHIFT_COLOR_IN_PALETTE';

const createColorStyle = (first, second, type) => {
    return {
        primary: first,
        secondary: second,
        gradientType: GradientTypes[type - 1]
    }
};

const swapElementInArray = (array, indexA, indexB) => {
    let tmp = array[indexA];
    array[indexA] = array[indexB];
    array[indexB] = tmp;
}

const initialState = {
    showRoundedRectMode: localStorage.getItem(roundedRectSeparateKey) === "true" ? true : false,
    colorPalette: JSON.parse(localStorage.getItem(colorPaletteKey) || '[]')
};

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    let modifiedColorPalette;
    switch (action.type) {
        case TOGGLE_ROUNDED_RECT_MODE:
            return { ...state, showRoundedRectMode: action.enabled === true };
        
        case OVERRIDE_COLOR_PALETTE: 
            // Don't change state if no colorPalette
            if (!action.colorPalette || !action.colorPalette.length) {
                return state;
            }
            if (typeof action.colorPalette !== 'object') {
                log.warn(`Invalid colorPalette: ${action.colorPalette}`);
                return state;
            }
            return { ...state, colorPalette: action.colorPalette };
        case DELETE_COLOR_FROM_PALETTE:
            // Don't change state if no color
            if (!action.color || !action.color.length) {
                return state;
            }
            modifiedColorPalette = state.colorPalette.filter((color) => color == action.color);
            return { ...state, colorPalette: modifiedColorPalette };
        case ADD_COLOR_TO_PALETTE:
            // Don't change state if no color
            if (!action.color || !action.color.length) {
                return state;
            }
            let newColor = createColorStyle(action.color.primary, action.color.secondary, action.color.gradientType);
            modifiedColorPalette = state.colorPalette.push(newColor);
            return { ...state, colorPalette: modifiedColorPalette };
        case EDIT_COLOR_FROM_PALETTE:
            // Don't change state if no color
            if (!action.color || !action.color.length) {
                return state;
            }
            // Don't change state if no new color either
            if (!action.newColor || !action.newColor.length) {
                return state;
            }
            modifiedColorPalette = [];
            state.colorPalette.forEach(color => {
                if (color == action.color) {
                    modifiedColorPalette.push(newColor)
                } else {
                    modifiedColorPalette.push(color)
                }
            });
            return { ...state, colorPalette: modifiedColorPalette };
        case SHIFT_COLOR_IN_PALETTE:
            // Don't change state if no color
            if (!action.color || !action.color.length) {
                return state;
            }
            // Don't change state if no index is specified either
            if (!action.index) {
                return state;
            }

            let colorToShift;
            let overriddenColor;

            state.colorPalette.forEach((color, index) => {
                if (color == action.color) {
                    colorToShift = index;
                }
                if (index == action.index)  {
                    overriddenColor = index;
                }
            });

            modifiedColorPalette = state.colorPalette;
            swapElementInArray(modifiedColorPalette, colorToShift, overriddenColor);
            return modifiedColorPalette;
        default:
            return state;
    }
};

// Action creators ==================================
const toggleRoundedRectMode = function (enabled) {
    return {
        type: TOGGLE_ROUNDED_RECT_MODE,
        enabled: enabled
    };
};

const overrideColorPalette = function (colorPalette) {
    return {
        type: OVERRIDE_COLOR_PALETTE,
        colorPalette: colorPalette
    };
};
const deleteColorFromPalette = function (color) {
    return {
        type: DELETE_COLOR_FROM_PALETTE,
        color: color
    };
};
const addColorToPalette = function (color) {
    return {
        type: ADD_COLOR_TO_PALETTE,
        color: color
    };
};
const editColorFromPalette = function (color, newColor) {
    return {
        type: EDIT_COLOR_FROM_PALETTE,
        color: color,
        newColor: newColor
    };
};
const shiftColorInPalette = function (color, index) {
    return {
        type: SHIFT_COLOR_IN_PALETTE,
        color: color,
        index: index
    };
};

export {
    reducer as default,
    toggleRoundedRectMode,

    overrideColorPalette,
    deleteColorFromPalette,
    addColorToPalette,
    editColorFromPalette,
    shiftColorInPalette
};
