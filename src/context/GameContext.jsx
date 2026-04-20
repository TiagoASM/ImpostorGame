import { createContext, useContext, useReducer } from 'react';

const GameContext = createContext(null);

const initialState = {
  gamePhase: 'setup',
  players: [],
  roundNumber: 0,
  wordPickerIndex: 0,
  secretWord: '',
  impostorIndex: -1,
  revealQueue: [],
  currentRevealPosition: 0,
  eliminatedCivilsThisRound: [],
  lastEliminatedCivil: null,
  eliminationResult: null,
};

function gameReducer(state, action) {
  switch (action.type) {
    case 'ADD_PLAYER':
      if (state.players.length >= 10) return state;
      return { ...state, players: [...state.players, action.name] };

    case 'REMOVE_PLAYER':
      return { ...state, players: state.players.filter((_, i) => i !== action.index) };

    case 'START_GAME':
      return { ...state, gamePhase: 'wordPicker', roundNumber: 1, wordPickerIndex: 0 };

    case 'SET_SECRET_WORD':
      return { ...state, secretWord: action.word };

    case 'CONFIRM_WORD': {
      const eligible = state.players.map((_, i) => i).filter(i => i !== state.wordPickerIndex);
      const impostorIndex = eligible[Math.floor(Math.random() * eligible.length)];
      const revealQueue = state.players.map((_, i) => i).filter(i => i !== state.wordPickerIndex);
      return {
        ...state,
        impostorIndex,
        revealQueue,
        currentRevealPosition: 0,
        gamePhase: 'revealWord',
      };
    }

    case 'PLAYER_SAW_WORD': {
      const nextPosition = state.currentRevealPosition + 1;
      if (nextPosition >= state.revealQueue.length) {
        return { ...state, gamePhase: 'elimination', currentRevealPosition: nextPosition };
      }
      return { ...state, currentRevealPosition: nextPosition };
    }

    case 'ELIMINATE_PLAYER': {
      const eliminated = state.players[action.index];
      const wasImpostor = action.index === state.impostorIndex;
      if (wasImpostor) {
        return {
          ...state,
          eliminationResult: { name: eliminated, impostorName: eliminated },
        };
      }
      return {
        ...state,
        eliminatedCivilsThisRound: [...state.eliminatedCivilsThisRound, action.index],
        lastEliminatedCivil: { name: eliminated, index: action.index },
      };
    }

    case 'CONTINUE_VOTING':
      return { ...state, lastEliminatedCivil: null };

    case 'NEXT_ROUND': {
      const nextWordPickerIndex = (state.wordPickerIndex + 1) % state.players.length;
      return {
        ...state,
        gamePhase: 'wordPicker',
        roundNumber: state.roundNumber + 1,
        wordPickerIndex: nextWordPickerIndex,
        secretWord: '',
        impostorIndex: -1,
        revealQueue: [],
        currentRevealPosition: 0,
        eliminatedCivilsThisRound: [],
        lastEliminatedCivil: null,
        eliminationResult: null,
      };
    }

    case 'RESET_GAME':
      return { ...initialState };

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
