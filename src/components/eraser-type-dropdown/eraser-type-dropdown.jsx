import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import {FormattedMessage} from 'react-intl';

import Button from '../button/button.jsx';
import Dropdown from '../dropdown/dropdown.jsx';
import InputGroup from '../input-group/input-group.jsx';
import EraserTypes from '../lib/eraser-types';
import styles from './eraser-type-dropdown.css';

const DisplayEraserType = ({eraserType, getEraserTypeName}) => (
    <span>
        {getEraserTypeName(eraserType)}
    </span>
);
DisplayEraserType.propTypes = {
    eraserType: PropTypes.string.isRequired,
    getEraserTypeName: PropTypes.func.isRequired
};

const ModeToolsComponent = props => (
    <Dropdown
        className={classNames(styles.modUnselect, styles.eraserTypeDropdown)}
        enterExitTransitionDurationMs={60}
        popoverContent={
            <InputGroup className={styles.eraserTypeContextMenu}>
                <Button
                    className={classNames(styles.modMenuItem)}
                    onClick={props.onChoose}
                    onMouseOver={props.onHoverInside}
                >
                    <DisplayEraserType
                        eraserType={'Inside'}
                        getEraserTypeName={props.getEraserTypeName}
                    />
                </Button>
                <Button
                    className={classNames(styles.modMenuItem)}
                    onClick={props.onChoose}
                    onMouseOver={props.onHoverOutside}
                >
                    <DisplayEraserType
                        eraserType={'Outside'}
                        getEraserTypeName={props.getEraserTypeName}
                    />
                </Button>
            </InputGroup>
        }
        ref={props.componentRef}
        tipSize={.01}
        onOpen={props.onOpenDropdown}
        onOuterAction={props.onClickOutsideDropdown}
    />
);

ModeToolsComponent.propTypes = {
    componentRef: PropTypes.func.isRequired,
    eraserType: PropTypes.string,
    getEraserTypeName: PropTypes.func.isRequired,
    onChoose: PropTypes.func.isRequired,
    onClickOutsideDropdown: PropTypes.func,
    onHoverInside: PropTypes.func,
    onHoverOutside: PropTypes.func,
    onOpenDropdown: PropTypes.func
};
export default ModeToolsComponent;
