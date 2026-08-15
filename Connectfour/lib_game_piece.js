"use strict";

class GamePiece {

    #ctx = null;

    #color = null;


    constructor(canvas) {

        this.#ctx =
            canvas.getContext("2d");

        // Initial piece will become Red.
        this.#setColor();

        this.#draw();
    }


    #setColor() {

        this.#color =
            this.#color === "Red"
                ? "Yellow"
                : "Red";
    }


    #draw() {

        this.#ctx.beginPath();

        this.#ctx.fillStyle =
            this.#color;

        this.#ctx.strokeStyle =
            "black";

        this.#ctx.lineWidth = 1;

        this.#ctx.arc(
            40,
            40,
            38,
            0,
            Math.PI * 2
        );

        this.#ctx.stroke();

        this.#ctx.fill();
    }


    get color() {

        return this.#color;
    }


    redraw() {

        this.#ctx.clearRect(
            0,
            0,
            this.#ctx.canvas.width,
            this.#ctx.canvas.height
        );

        this.#setColor();

        this.#draw();
    }
}