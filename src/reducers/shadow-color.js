import makeColorStyleReducer from '../lib/make-color-style-reducer';

const CHANGE_SHADOW_COLOR = 'scratch-paint/shadow-color/CHANGE_SHADOW_COLOR';
const CHANGE_SHADOW_COLOR_2 = 'scratch-paint/shadow-color/CHANGE_SHADOW_COLOR_2';
const CHANGE_SHADOW_GRADIENT_TYPE = 'scratch-paint/shadow-color/CHANGE_SHADOW_GRADIENT_TYPE';
const CLEAR_SHADOW_GRADIENT = 'scratch-paint/shadow-color/CLEAR_SHADOW_GRADIENT';
const DEFAULT_COLOR = '#000000';

// Shadows do not support gradients, so the secondary color will remain unused
const reducer = makeColorStyleReducer({
    changePrimaryColorAction: CHANGE_SHADOW_COLOR,
    changeSecondaryColorAction: CHANGE_SHADOW_COLOR_2,
    changeGradientTypeAction: CHANGE_SHADOW_GRADIENT_TYPE,
    clearGradientAction: CLEAR_SHADOW_GRADIENT,
    defaultColor: DEFAULT_COLOR,
    selectionPrimaryColorKey: 'shadowColor',
    selectionSecondaryColorKey: 'shadowColor2',
    selectionGradientTypeKey: 'shadowGradientType'
});

// Action creators ==================================
const changeShadowColor = function (shadowColor) {
    return {
        type: CHANGE_SHADOW_COLOR,
        color: shadowColor
    };
};

const changeShadowColor2 = function (shadowColor) {
    return {
        type: CHANGE_SHADOW_COLOR_2,
        color: shadowColor
    };
};

const changeShadowGradientType = function (gradientType) {
    return {
        type: CHANGE_SHADOW_GRADIENT_TYPE,
        gradientType
    };
};

const clearShadowGradient = function () {
    return {
        type: CLEAR_SHADOW_GRADIENT
    };
};

export {
    reducer as default,
    changeShadowColor,
    changeShadowColor2,
    changeShadowGradientType,
    clearShadowGradient,
    DEFAULT_COLOR,
    CHANGE_SHADOW_GRADIENT_TYPE
};