"use strict";

class Game {

    #ctx = null;

    #gameBoard = null;


    constructor(canvas, gamePiece) {

        this.gamePiece =
            gamePiece;

        this.winner =
            null;

        this.#ctx =
            canvas.getContext("2d");


        this.#gameBoard = [

            ["", "", "", "", "", "", ""],

            ["", "", "", "", "", "", ""],

            ["", "", "", "", "", "", ""],

            ["", "", "", "", "", "", ""],

            ["", "", "", "", "", "", ""],

            ["", "", "", "", "", "", ""]

        ];


        this.#drawBoard(
            canvas.width,
            canvas.height
        );
    }


    #drawBoard(
        canvasWidth,
        canvasHeight
    ) {

        this.#ctx.clearRect(
            0,
            0,
            canvasWidth,
            canvasHeight
        );


        // Blue board
        this.#ctx.fillStyle =
            "blue";

        this.#ctx.fillRect(
            0,
            30,
            canvasWidth,
            canvasHeight - 30
        );


        // Empty circles
        for (
            let row = 0;
            row < this.#gameBoard.length;
            row++
        ) {

            for (
                let col = 0;
                col < this.#gameBoard[row].length;
                col++
            ) {

                this.#ctx.beginPath();

                this.#ctx.fillStyle =
                    "white";

                this.#ctx.strokeStyle =
                    "black";


                this.#ctx.arc(
                    col * 100 + 50,
                    row * 100 + 90,
                    40,
                    0,
                    Math.PI * 2
                );


                this.#ctx.stroke();

                this.#ctx.fill();
            }
        }


        // Tabs at top
        for (
            let col = 0;
            col <= 7;
            col++
        ) {

            this.#ctx.fillStyle =
                "blue";

            this.#ctx.fillRect(
                col * 100 - 10,
                20,
                20,
                10
            );
        }
    }


    #addToColumn(col) {

        let row = -1;


        // Search from bottom upward.
        for (
            let i =
                this.#gameBoard.length - 1;

            i >= 0;

            i--
        ) {

            if (
                this.#gameBoard[i][col] === ""
            ) {

                row = i;

                break;
            }
        }


        // Column is full.
        if (row === -1) {

            return false;
        }


        // Save piece color.
        this.#gameBoard[row][col] =
            this.gamePiece.color;


        // Draw piece.
        this.#ctx.beginPath();

        this.#ctx.fillStyle =
            this.gamePiece.color;

        this.#ctx.strokeStyle =
            "black";


        this.#ctx.arc(
            col * 100 + 50,
            row * 100 + 90,
            40,
            0,
            Math.PI * 2
        );


        this.#ctx.stroke();

        this.#ctx.fill();


        // Switch color.
        this.gamePiece.redraw();


        return true;
    }


    takeTurn(x) {

        if (
            this.winner ||
            this.isDraw
        ) {

            return false;
        }


        const col =
            Math.floor(
                x / 100
            );


        if (
            col < 0 ||
            col > 6
        ) {

            return false;
        }


        return this.#addToColumn(
            col
        );
    }


    get isDraw() {

        const emptySquares =
            this.#gameBoard.reduce(

                (total, row) =>

                    total +
                    row.filter(
                        value =>
                            value === ""
                    ).length,

                0
            );


        return emptySquares === 0;
    }


    checkWinner() {

        const rows =
            this.#gameBoard.length;

        const cols =
            this.#gameBoard[0].length;


        for (
            let row = 0;
            row < rows;
            row++
        ) {

            for (
                let col = 0;
                col < cols;
                col++
            ) {

                const color =
                    this.#gameBoard[row][col];


                if (color === "") {

                    continue;
                }


                // Horizontal
                if (
                    col <= cols - 4 &&
                    this.#gameBoard[row][col + 1] === color &&
                    this.#gameBoard[row][col + 2] === color &&
                    this.#gameBoard[row][col + 3] === color
                ) {

                    this.winner = color;

                    return true;
                }


                // Vertical
                if (
                    row <= rows - 4 &&
                    this.#gameBoard[row + 1][col] === color &&
                    this.#gameBoard[row + 2][col] === color &&
                    this.#gameBoard[row + 3][col] === color
                ) {

                    this.winner = color;

                    return true;
                }


                // Diagonal down-right
                if (
                    row <= rows - 4 &&
                    col <= cols - 4 &&
                    this.#gameBoard[row + 1][col + 1] === color &&
                    this.#gameBoard[row + 2][col + 2] === color &&
                    this.#gameBoard[row + 3][col + 3] === color
                ) {

                    this.winner = color;

                    return true;
                }


                // Diagonal down-left
                if (
                    row <= rows - 4 &&
                    col >= 3 &&
                    this.#gameBoard[row + 1][col - 1] === color &&
                    this.#gameBoard[row + 2][col - 2] === color &&
                    this.#gameBoard[row + 3][col - 3] === color
                ) {

                    this.winner = color;

                    return true;
                }
            }
        }


        return false;
    }
}