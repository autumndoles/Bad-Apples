
/* =========================================================
   BAD APPLES+ DEVELOPER MENU API
   Separate file: dev-menu.js
========================================================= */

module.exports = function registerDevMenu(app, getGame) {

    app.get("/__dev/state/:code", (req, res) => {

        const devKey = process.env.DEV_MENU_KEY;

        if (
            !devKey ||
            req.headers["x-dev-key"] !== devKey
        ) {
            return res.sendStatus(403);
        }

        const game = getGame(req.params.code);

        if (!game) {
            return res.status(404).json({
                error: "Game not found"
            });
        }

        res.set("Cache-Control", "no-store");

        res.json({
            code: game.code,
            phase: game.phase,
            started: game.started,

            question: game.currentQuestion?.question,

            correctAnswers:
                game.currentQuestion?.answers,

            players: game.players.map(player => ({
                id: player.id,
                name: player.name,
                role: player.role,

                isBot: player.isBot,
                isPlaying: player.isPlaying,

                shieldUsed: player.shieldUsed,
                hint: player.hint,

                answer: game.answers[player.id],

                answerCorrect:
                    game.answerResults[player.id],

                vote: game.votes[player.id],

                shielded:
                    Boolean(game.shields[player.id])
            })),

            votes: game.votes,
            shields: game.shields,
            answerResults: game.answerResults
        });
    });

    console.log("Bad Apples+ Developer API loaded.");
};
