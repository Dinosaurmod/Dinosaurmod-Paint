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

        this.hasTouch = navigator.maxTouchPoints > 1;
        this.smallPhysicalScreen = Math.min(window.screen.width, window.screen.height) < 800;

        this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        this.iOS = /iPad|iPhone|iPod/.test(navigator.platform) ||
            (navigator.platform === 'MacIntel' && this.hasTouch); // detect Mobile Apple devices even when "Request desktop site" is on

        this.startPoint = null;
        this.active = false;
    }

    handleMouseDown(event) {
        if (this.isMobile || this.iOS || this.hasTouch && this.smallPhysicalScreen) {
            if (!event.event.changedTouches[0]) return;
            this.startPoint = event.point;
            this.active = true;
        } else {
            if (event.event.button > 0) return; // only first mouse button
            this.setCursor(Cursors.GRABBING);
            this.active = true;
        }
    }

    handleMouseDrag(event) {
        if (this.isMobile || this.iOS || this.hasTouch && this.smallPhysicalScreen) {
            if (!this.active) return;
            const delta = event.point.subtract(this.startPoint);
            paper.view.translate(delta);
        } else {
            if (event.event.button > 0 || !this.active) return; // only first mouse button
            
            paper.view.translate(new paper.Point(event.event.movementX, event.event.movementY).divide(paper.view.zoom));
        }
    }

    handleMouseUp(event) {
        if (this.isMobile || this.iOS || this.hasTouch && this.smallPhysicalScreen) {
            // Deactivate once no fingers remain on the screen
            if (!event.event.changedTouches[0]) {
                this.active = false;
                this.startPoint = null;
            }
        } else {
            if (event.event.button > 0) return; // only first mouse button
            this.setCursor(Cursors.GRAB);
            this.active = false;
        }
    }

    deactivateTool () {
        this.setCursor(Cursors.DEFAULT);
    }
}

export default PanTool;