"use strict";


const getElement =
    selector =>
        document.querySelector(
            selector
        );


const setMessage =
    text => {

        getElement(
            "#message"
        ).textContent =
            text;
    };


const startGame = () => {

    const gamePiece =
        new GamePiece(
            getElement(
                "#game_piece"
            )
        );


    const game =
        new Game(
            getElement(
                "#game_board"
            ),
            gamePiece
        );


    setMessage(
        `${game.gamePiece.color}'s Turn`
    );


    return game;
};


document.addEventListener(
    "DOMContentLoaded",
    () => {

        let game =
            startGame();


        const gamePieceCanvas =
            getElement(
                "#game_piece"
            );


        const gameBoard =
            getElement(
                "#game_board"
            );


        // Required drag operation.
        gamePieceCanvas.addEventListener(
            "dragstart",
            event => {

                event.dataTransfer.setData(
                    "text/plain",
                    "game-piece"
                );


                event.dataTransfer.effectAllowed =
                    "move";
            }
        );


        // Allow dropping on board.
        gameBoard.addEventListener(
            "dragover",
            event => {

                event.preventDefault();

                event.dataTransfer.dropEffect =
                    "move";
            }
        );


        // Drop the piece into a column.
        gameBoard.addEventListener(
            "drop",
            event => {

                event.preventDefault();


                if (
                    game.winner ||
                    game.isDraw
                ) {

                    return;
                }


                const rect =
                    gameBoard.getBoundingClientRect();


                const scaleX =
                    gameBoard.width /
                    rect.width;


                const x =
                    (
                        event.clientX -
                        rect.left
                    ) * scaleX;


                const moveMade =
                    game.takeTurn(x);


                // Ignore full columns.
                if (!moveMade) {

                    return;
                }


                if (
                    game.checkWinner()
                ) {

                    setMessage(
                        `${game.winner} wins!`
                    );

                } else if (
                    game.isDraw
                ) {

                    setMessage(
                        "Draw!"
                    );

                } else {

                    setMessage(
                        `${game.gamePiece.color}'s Turn`
                    );
                }
            }
        );


        // New Game
        getElement(
            "#new_game"
        ).addEventListener(
            "click",
            () => {

                game =
                    startGame();
            }
        );
    }
);