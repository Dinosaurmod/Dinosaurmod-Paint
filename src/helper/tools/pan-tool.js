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

        this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        this.iOS = /iPad|iPhone|iPod/.test(navigator.platform) ||
            (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // detect Mobile Apple devices even when "Request desktop site" is on

        this.startPoint = null;
        this.active = false; // "UNABLE TO COMMIT" - this is a test for when vscode.dev starts letting me commit again
    }

    handleMouseDown(event) {
        if (this.isMobile || this.iOS) {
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
        if (this.isMobile || this.iOS) {
            if (!this.active) return;
            const delta = event.point.subtract(this.startPoint);
            paper.view.translate(delta);
        } else {
            if (event.event.button > 0 || !this.active) return; // only first mouse button
            
            paper.view.translate(new paper.Point(event.event.movementX, event.event.movementY).divide(paper.view.zoom));
        }
    }

    handleMouseUp(event) {
        if (this.isMobile || this.iOS) {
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