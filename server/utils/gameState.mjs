import _ from 'lodash';


export function createGameState(initialCards = [], isDemo = false, gameId = null, userId = null) {
    return {
        gameId,
        userId,
        isDemo,
        round: 1,
        mistakes: 0,
        completed: false,
        won: false,
        curRoundCard: null,
        lastRoundWon: false,
        cards: _.sortBy(initialCards, 'misery_index'),
        usedCardIds: initialCards.map(card => card.id),
        startTime: new Date().toISOString(),
        config: getGameConfig()
    }

}

export function cleanedGameState(gameState) {
    return {
        ..._.omit(gameState, ['gameId', 'userId', 'usedCardIds']),
        curRoundCard: gameState.curRoundCard ? _.omit(gameState.curRoundCard, ['id', 'misery_index']) : null,
    }
}

export function validateCurRoundCard(curRoundCard, cards, position, timeLimit = 30) {
    timeLimit = timeLimit * 1000;
    const startTime = new Date(curRoundCard.startTime);
    const now = new Date();
    
    if ((now - startTime) > timeLimit) return false;

    const sortedCards = _.sortBy(_.concat(cards, curRoundCard), 'misery_index');
    return position === _.findIndex(sortedCards, c => c.id === curRoundCard.id);
}

export function updGameStateAfterGuess(GM, correct) {
    GM.usedCardIds.push(GM.curRoundCard.id);
    GM.lastRoundWon = correct;

    delete GM.curRoundCard.startTime;

    if (correct) {
        GM.cards.push(GM.curRoundCard);
        GM.cards = _.sortBy(GM.cards, 'misery_index');
    } else {
        GM.mistakes++;
    }

    GM.curRoundCard = null;

    const { maxMistakes, cardsToWin } = GM.config;

    if (GM.isDemo) {
        GM.completed = true;
        GM.won = correct ? true : false;
    }
    else if (GM.mistakes >= maxMistakes) {
        GM.completed = true;
    }
    else if (GM.cards.length >= cardsToWin) {
        GM.completed = true;
        GM.won = true;
    } else {
        GM.round++;
    }

    return GM;
}



function getGameConfig() {
    return {
        roundTimeLimit: parseInt(process.env.ROUND_TIME_LIMIT) || 30,
        maxMistakes: parseInt(process.env.MAX_MISTAKES) || 3,
        cardsToWin: parseInt(process.env.CARDS_TO_WIN) || 6
    };
}