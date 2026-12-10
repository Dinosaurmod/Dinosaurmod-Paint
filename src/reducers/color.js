import {combineReducers} from 'redux';
import eyeDropperReducer from './eye-dropper';
import fillColorReducer from './fill-style';
import strokeColorReducer from './stroke-style';
import strokeWidthReducer from './stroke-width';
import shadowColorReducer from './shadow-color';
import shadowPointReducer from './shadow-point';

export default combineReducers({
    eyeDropper: eyeDropperReducer,
    fillColor: fillColorReducer,
    strokeColor: strokeColorReducer,
    strokeWidth: strokeWidthReducer,
    shadowColor: shadowColorReducer,
    shadowPoint: shadowPointReducer
});
