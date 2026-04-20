import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import RoundBadge from '../components/RoundBadge';
import ResetButton from '../components/ResetButton';

function ImpostorFoundScreen({ name, onNextRound, onReset }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-6 text-center gap-6">
      <div className="w-36 h-36 rounded-full bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center text-6xl shadow-2xl shadow-green-900/50 animate-scale-in">
        🎉
      </div>

      <div className="animate-fade-in-up" style={{ animationDelay: '0.15s', opacity: 0 }}>
        <p className="text-green-500 text-xs uppercase tracking-widest mb-2">Impostor encontrado!</p>
        <h2 className="text-4xl font-black">{name}</h2>
        <p className="text-green-400 text-lg mt-1 font-semibold">era o Impostor!</p>
      </div>

      <div className="w-full max-w-sm space-y-3 animate-fade-in-up" style={{ animationDelay: '0.25s', opacity: 0 }}>
        <button
          onClick={onNextRound}
          className="w-full py-5 rounded-2xl font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-900/30 active:scale-[0.98]"
        >
          Próxima Ronda →
        </button>
        <button
          onClick={onReset}
          className="w-full py-4 rounded-2xl font-bold text-base bg-gray-800 hover:bg-gray-700 transition-all text-gray-400 border border-gray-700"
        >
          Novo Jogo
        </button>
      </div>
    </div>
  );
}

function CivilEliminatedScreen({ name, onContinue }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-6 text-center gap-6">
      <div className="w-36 h-36 rounded-full bg-gradient-to-br from-orange-600 to-amber-500 flex items-center justify-center text-6xl shadow-2xl shadow-orange-900/50 animate-scale-in">
        😬
      </div>

      <div className="animate-fade-in-up" style={{ animationDelay: '0.15s', opacity: 0 }}>
        <p className="text-orange-400 text-xs uppercase tracking-widest mb-2">Errou desta vez...</p>
        <h2 className="text-4xl font-black">{name}</h2>
        <p className="text-gray-300 text-lg mt-1 font-semibold">era um Civil.</p>
        <p className="text-gray-500 text-sm mt-4">
          O impostor continua à solta. Votem novamente!
        </p>
      </div>

      <div className="w-full max-w-sm animate-fade-in-up" style={{ animationDelay: '0.25s', opacity: 0 }}>
        <button
          onClick={onContinue}
          className="w-full py-5 rounded-2xl font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-900/30 active:scale-[0.98]"
        >
          Continuar a Votar →
        </button>
      </div>
    </div>
  );
}

export default function Elimination() {
  const { state, dispatch } = useGame();
  const [selected, setSelected] = useState(null);

  // Reset selection whenever a new voting round starts
  useEffect(() => {
    setSelected(null);
  }, [state.lastEliminatedCivil]);

  const eligiblePlayers = state.players
    .map((name, i) => ({ name, i }))
    .filter(({ i }) =>
      i !== state.wordPickerIndex &&
      !state.eliminatedCivilsThisRound.includes(i)
    );

  if (state.eliminationResult) {
    return (
      <ImpostorFoundScreen
        name={state.eliminationResult.name}
        onNextRound={() => dispatch({ type: 'NEXT_ROUND' })}
        onReset={() => dispatch({ type: 'RESET_GAME' })}
      />
    );
  }

  if (state.lastEliminatedCivil) {
    return (
      <CivilEliminatedScreen
        name={state.lastEliminatedCivil.name}
        onContinue={() => dispatch({ type: 'CONTINUE_VOTING' })}
      />
    );
  }

  const eliminatedCount = state.eliminatedCivilsThisRound.length;

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <div className="flex items-center justify-between px-5 pt-5">
        <RoundBadge />
        <ResetButton />
      </div>

      <div className="flex flex-col px-5 pt-5 pb-8 gap-4">
        {/* Header */}
        <div className="text-center py-2">
          <h2 className="text-3xl font-black">Votação</h2>
          <p className="text-gray-500 text-sm mt-1">
            {eliminatedCount === 0
              ? 'Quem é o impostor entre vós?'
              : `${eliminatedCount} civil${eliminatedCount > 1 ? 'is' : ''} eliminado${eliminatedCount > 1 ? 's' : ''} · o impostor ainda está entre vós`}
          </p>
        </div>

        {/* Player list */}
        <div className="space-y-2">
          {eligiblePlayers.map(({ name, i }) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all active:scale-[0.98] ${
                selected === i
                  ? 'border-purple-500 bg-purple-900/20'
                  : 'border-gray-800 bg-gray-900/50 hover:border-gray-700'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center text-base font-black transition-all ${
                  selected === i
                    ? 'bg-gradient-to-br from-purple-600 to-pink-600'
                    : 'bg-gray-700'
                }`}
              >
                {name[0].toUpperCase()}
              </div>
              <span className="font-semibold text-lg text-left flex-1">{name}</span>
              <span
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selected === i
                    ? 'border-purple-500 bg-purple-500'
                    : 'border-gray-700'
                }`}
              >
                {selected === i && <span className="text-white text-xs font-black">✓</span>}
              </span>
            </button>
          ))}
        </div>

        {/* Eliminate button */}
        <button
          onClick={() =>
            selected !== null && dispatch({ type: 'ELIMINATE_PLAYER', index: selected })
          }
          disabled={selected === null}
          className="w-full py-5 rounded-2xl font-black text-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-lg shadow-red-900/30 active:scale-[0.98] mt-2"
        >
          {selected !== null
            ? `Eliminar ${state.players[selected]}`
            : 'Seleciona um jogador'}
        </button>
      </div>
    </div>
  );
}
