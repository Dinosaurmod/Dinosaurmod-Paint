import log from '../log/log';

const SET_ITALIC_VALUE = 'scratch-paint/text-styles/SET_ITALIC_VALUE';
const SET_UNDERLINE_VALUE = 'scratch-paint/text-styles/SET_UNDERLINE_VALUE';
const SET_BOLD_VALUE = 'scratch-paint/text-styles/SET_BOLD_VALUE';
const initialState = { 
    isItalic: false,
    isUnderline: false,
    isBold: false
};

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    let {isItalic, isUnderline, isBold} = state;
    switch (action.type) {
        case SET_ITALIC_VALUE:
            if (isNaN(action.isItalic)) {
                log.warn(`Invalid italic boolean: ${action.isItalic}`);
                return state;
            }
            return { isItalic: action.isItalic, isUnderline, isBold };
        case SET_UNDERLINE_VALUE:
            if (isNaN(action.isUnderline)) {
                log.warn(`Invalid underline boolean: ${action.isUnderline}`);
                return state;
            }
            return { isItalic, isUnderline: action.isUnderline, isBold };
        case SET_BOLD_VALUE:
            if (isNaN(action.isBold)) {
                log.warn(`Invalid bold boolean: ${action.isBold}`);
                return state;
            }
            return { isItalic, isUnderline, isBold: action.isBold };
        default:
            return state;
    }
};

// Action creators ==================================
const setItalicValue = function (isItalic) {
    return {
        type: SET_ITALIC_VALUE,
        isItalic: isItalic
    };
};

const setUnderlineValue = function (isUnderline) {
    return {
        type: SET_UNDERLINE_VALUE,
        isUnderline: isUnderline
    };
};

const setBoldValue = function (isBold) {
    return {
        type: SET_BOLD_VALUE,
        isBold: isBold
    };
};

export {
    reducer as default,
    setItalicValue,
    setUnderlineValue,
    setBoldValue,
};
