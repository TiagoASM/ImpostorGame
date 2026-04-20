import { useState } from 'react';
import { useGame } from '../context/GameContext';

export default function PlayerSetup() {
  const { state, dispatch } = useGame();
  const [input, setInput] = useState('');

  const canAdd = input.trim().length > 0 && state.players.length < 10;
  const canStart = state.players.length >= 3;

  const addPlayer = () => {
    if (!canAdd) return;
    dispatch({ type: 'ADD_PLAYER', name: input.trim() });
    setInput('');
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="pt-12 pb-6 px-6 text-center">
        <div className="inline-block mb-3">
          <span className="text-5xl">🕵️</span>
        </div>
        <h1 className="text-5xl font-black tracking-tighter bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
          IMPOSTOR
        </h1>
        <p className="text-gray-500 mt-2 text-sm tracking-wide">
          Descobre o impostor entre vós
        </p>
      </div>

      {/* Input area */}
      <div className="px-5 flex gap-2">
        <input
          className="flex-1 bg-gray-800 rounded-2xl px-4 py-4 text-white placeholder-gray-600 border border-gray-700 focus:border-purple-500 focus:outline-none text-base"
          placeholder="Nome do jogador..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addPlayer()}
          maxLength={20}
          autoComplete="off"
          autoCapitalize="words"
        />
        <button
          onClick={addPlayer}
          disabled={!canAdd}
          className="w-14 h-14 bg-purple-600 hover:bg-purple-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-2xl font-bold text-2xl transition-all active:scale-95 flex items-center justify-center"
        >
          +
        </button>
      </div>

      {/* Counter */}
      <div className="flex items-center justify-center gap-2 mt-3 mb-1">
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i < state.players.length ? 'bg-purple-500' : 'bg-gray-700'
            }`}
          />
        ))}
      </div>
      <p className="text-center text-gray-600 text-xs mb-3">
        {state.players.length}/10
        {state.players.length < 3 && ` · precisa de mais ${3 - state.players.length} jogador${3 - state.players.length > 1 ? 'es' : ''}`}
      </p>

      {/* Player list */}
      <div className="flex-1 px-5 space-y-2 overflow-y-auto pb-4">
        {state.players.length === 0 && (
          <div className="text-center py-10 text-gray-700">
            <p className="text-4xl mb-3">👥</p>
            <p className="text-sm">Adiciona pelo menos 3 jogadores para começar</p>
          </div>
        )}
        {state.players.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center justify-between bg-gray-900 rounded-2xl px-4 py-3 border border-gray-800 animate-fade-in"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-700 to-pink-700 flex items-center justify-center text-sm font-black">
                {name[0].toUpperCase()}
              </div>
              <span className="font-semibold text-gray-100">{name}</span>
            </div>
            <button
              onClick={() => dispatch({ type: 'REMOVE_PLAYER', index: i })}
              className="w-8 h-8 rounded-full bg-gray-800 hover:bg-red-950 text-gray-500 hover:text-red-400 transition-all flex items-center justify-center text-lg leading-none active:scale-90"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Start button */}
      <div className="p-5 pb-8">
        <button
          onClick={() => dispatch({ type: 'START_GAME' })}
          disabled={!canStart}
          className="w-full py-5 rounded-2xl font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30 active:scale-[0.98]"
        >
          Começar Jogo
        </button>
      </div>
    </div>
  );
}
