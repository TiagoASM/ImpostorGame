import { useState } from 'react';
import { useGame } from '../context/GameContext';
import RoundBadge from '../components/RoundBadge';
import ResetButton from '../components/ResetButton';

function SuspenseLoader({ onDone }) {
  const [count, setCount] = useState(3);

  const start = () => {
    if (navigator.vibrate) navigator.vibrate([80, 60, 80]);
    let n = 3;
    setCount(n);
    const t = setInterval(() => {
      n -= 1;
      if (n <= 0) {
        clearInterval(t);
        onDone();
      } else {
        setCount(n);
        if (navigator.vibrate) navigator.vibrate(60);
      }
    }, 700);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {count === 3 ? (
        <button
          onClick={start}
          className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-700 to-pink-700 hover:from-purple-600 hover:to-pink-600 flex items-center justify-center text-2xl font-black shadow-2xl shadow-purple-900/50 active:scale-95 transition-all"
        >
          Revelar
        </button>
      ) : (
        <div
          key={count}
          className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-700 to-pink-700 flex items-center justify-center animate-scale-in shadow-2xl shadow-purple-900/50"
        >
          <span className="text-8xl font-black">{count}</span>
        </div>
      )}
      <p className="text-gray-600 text-sm">Toca para ver o teu papel</p>
    </div>
  );
}

function ImpostorReveal() {
  return (
    <div className="flex flex-col items-center gap-5 animate-scale-in">
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-6xl shadow-2xl shadow-red-900/50">
        🕵️
      </div>
      <div className="text-center">
        <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">O teu papel</p>
        <h2 className="text-5xl font-black text-red-400">Impostor!</h2>
        <p className="text-gray-500 mt-3 text-sm max-w-xs leading-relaxed">
          Finge que sabes a palavra. Engana os outros sem te revelares.
        </p>
      </div>
    </div>
  );
}

function CivilReveal({ word, player }) {
  return (
    <div className="flex flex-col items-center gap-5 animate-scale-in">
      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-5xl font-black shadow-2xl shadow-purple-900/50">
        {player[0].toUpperCase()}
      </div>
      <div className="text-center">
        <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">A palavra secreta é</p>
        <div className="bg-gray-800/60 border border-purple-500/30 rounded-2xl px-8 py-4">
          <h2 className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {word}
          </h2>
        </div>
        <p className="text-gray-600 mt-3 text-sm">Encontra o impostor que não a sabe!</p>
      </div>
    </div>
  );
}

export default function RevealWord() {
  const { state, dispatch } = useGame();
  const [revealed, setRevealed] = useState(false);

  const currentPlayerIndex = state.revealQueue[state.currentRevealPosition];
  const currentPlayer = state.players[currentPlayerIndex];
  const isImpostor = currentPlayerIndex === state.impostorIndex;
  const isLast = state.currentRevealPosition >= state.revealQueue.length - 1;
  const progress = state.currentRevealPosition + 1;
  const total = state.revealQueue.length;

  const handleNext = () => {
    setRevealed(false);
    dispatch({ type: 'PLAYER_SAW_WORD' });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <div className="flex items-center justify-between px-5 pt-5">
        <RoundBadge />
        <ResetButton />
      </div>

      {/* Progress dots */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {[...Array(total)].map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i < progress ? 'bg-purple-500 w-5' : 'bg-gray-700 w-1.5'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-8">
        {!revealed ? (
          <div className="flex flex-col items-center gap-6 w-full animate-fade-in">
            {/* Pass phone prompt */}
            <div>
              <p className="text-gray-400 text-base mb-1">Passa o telemóvel a</p>
              <h2 className="text-4xl font-black">{currentPlayer}</h2>
              <p className="text-gray-600 text-xs mt-2">{progress} de {total}</p>
            </div>

            <SuspenseLoader onDone={() => setRevealed(true)} />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-8 w-full">
            {isImpostor
              ? <ImpostorReveal />
              : <CivilReveal word={state.secretWord} player={currentPlayer} />
            }

            <button
              onClick={handleNext}
              className={`w-full max-w-sm py-4 rounded-2xl font-black text-lg transition-all active:scale-[0.98] ${
                isLast
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-900/30'
                  : 'bg-gray-800 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              {isLast ? 'Começar Discussão →' : 'Ok, já vi →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
