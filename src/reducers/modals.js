const OPEN_MODAL = 'scratch-paint/modals/OPEN_MODAL';
const CLOSE_MODAL = 'scratch-paint/modals/CLOSE_MODAL';

const MODAL_FILL_COLOR = 'fillColor';
const MODAL_STROKE_COLOR = 'strokeColor';
const MODAL_SHADOW_COLOR = 'shadowColor';
const MODAL_SETTINGS = 'paintSettings';

const initialState = {
    [MODAL_FILL_COLOR]: false,
    [MODAL_STROKE_COLOR]: false,
    [MODAL_SHADOW_COLOR]: false,
    [MODAL_SETTINGS]: false
};

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    switch (action.type) {
    case OPEN_MODAL:
        return Object.assign({}, initialState, {
            [action.modal]: true
        });
    case CLOSE_MODAL:
        return Object.assign({}, initialState, {
            [action.modal]: false
        });
    default:
        return state;
    }
};

const openModal = function (modal) {
    return {
        type: OPEN_MODAL,
        modal: modal
    };
};

const closeModal = function (modal) {
    return {
        type: CLOSE_MODAL,
        modal: modal
    };
};

// Action creators ==================================

const openFillColor = function () {
    return openModal(MODAL_FILL_COLOR);
};

const openStrokeColor = function () {
    return openModal(MODAL_STROKE_COLOR);
};

const openShadowColor = function () {
    return openModal(MODAL_SHADOW_COLOR);
};

const openSettings = function () {
    return openModal(MODAL_SETTINGS);
};

const closeFillColor = function () {
    return closeModal(MODAL_FILL_COLOR);
};

const closeStrokeColor = function () {
    return closeModal(MODAL_STROKE_COLOR);
};

const closeShadowColor = function () {
    return closeModal(MODAL_SHADOW_COLOR);
};

const closeSettings = function () {
    return closeModal(MODAL_SETTINGS);
};

export {
    reducer as default,
    openFillColor,
    openStrokeColor,
    openShadowColor,
    openSettings,
    closeFillColor,
    closeStrokeColor,
    closeShadowColor,
    closeSettings
};
