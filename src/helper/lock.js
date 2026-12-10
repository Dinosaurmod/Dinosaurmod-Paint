import {getSelectedRootItems} from './selection';

const lockItems = function (onUpdateImage) {
    const items = getSelectedRootItems();
    for (const item of items) {
        item.locked = true;
        item.data.locked = true;
    }
    onUpdateImage();
};

const unlockItems = function (onUpdateImage) {
    const items = getSelectedRootItems();
    for (const item of items) {
        item.locked = false;
        item.data.locked = false;
    }
    onUpdateImage();
};

const shouldShowLock = function () {
    const items = getSelectedRootItems();
    if (items.length === 0) return false;
    return items.some(item => !item.locked || !item.data.locked);
};

const shouldShowUnlock = function () {
    const items = getSelectedRootItems();
    if (items.length === 0) return false;
    return items.some(item => item.locked || item.data.locked);
};

export {
    lockItems,
    unlockItems,
    shouldShowLock,
    shouldShowUnlock
}