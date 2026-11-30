// https://github.com/PenguinMod-Port/scratch-paint
import paper from 'dinosaurmod-paper';
import log from '../../log/log';
import Cursors from '../../lib/cursors';

/**
 * Tool for dragging the canvas around
 */
class PanTool extends paper.Tool {
    constructor (setCursor) {
        super();
        
        this.setCursor = setCursor
        this.setCursor(Cursors.GRAB);

        this.onMouseDown = this.handleMouseDown;
        this.onMouseDrag = this.handleMouseDrag;
        this.onMouseUp = this.handleMouseUp;

        this.onTouchStart = this.handleTouchStart;
        this.onTouchDrag = this.handleTouchDrag;
        this.onTouchEnd = this.handleTouchEnd;

        this.startPoint = null;
        this.active = false;
    }

    handleTouchStart(event) {
        if (event.event.touches.length !== 1) return;
        this.startPoint = event.point;
        this.active = true;
    }

    handleTouchDrag(event) {
        if (!this.active) return;
        const delta = event.point.subtract(this.startPoint);
        paper.view.translate(delta);
    }

    handleTouchEnd(event) {
        // Deactivate once no fingers remain on the screen
        if (event.event.touches.length === 0) {
            this.active = false;
            this.startPoint = null;
        }
    }

    handleMouseDown(event) {
        if (event.event.button > 0) return; // only first mouse button
        this.setCursor(Cursors.GRABBING);
        this.active = true;
    }

    handleMouseDrag(event) {
        if (event.event.button > 0 || !this.active) return; // only first mouse button
        
        paper.view.translate(new paper.Point(event.event.movementX, event.event.movementY).divide(paper.view.zoom));
    }

    handleMouseUp(event) {
        if (event.event.button > 0) return; // only first mouse button
        this.setCursor(Cursors.GRAB);
        this.active = false;
    }

    deactivateTool () {
        this.setCursor(Cursors.DEFAULT);
    }
}

export default PanTool;