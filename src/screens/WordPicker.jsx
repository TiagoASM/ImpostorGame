import { useState } from 'react';
import { useGame } from '../context/GameContext';
import RoundBadge from '../components/RoundBadge';
import ResetButton from '../components/ResetButton';

export default function WordPicker() {
  const { state, dispatch } = useGame();
  const [word, setWord] = useState('');
  const [showWord, setShowWord] = useState(false);

  const picker = state.players[state.wordPickerIndex];

  const confirmWord = () => {
    if (!word.trim()) return;
    dispatch({ type: 'SET_SECRET_WORD', word: word.trim() });
    dispatch({ type: 'CONFIRM_WORD' });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <div className="flex items-center justify-between px-5 pt-5">
        <RoundBadge />
        <ResetButton />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-8 py-10">
        {/* Avatar */}
        <div className="animate-fade-in-up">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-4xl font-black mx-auto mb-4 shadow-xl shadow-purple-900/40">
            {picker[0].toUpperCase()}
          </div>
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-1">a escolher a palavra</p>
          <h2 className="text-4xl font-black">{picker}</h2>
          <p className="text-gray-600 text-sm mt-2">
            Os outros jogadores não podem ver o ecrã
          </p>
        </div>

        {/* Word input */}
        <div className="w-full max-w-sm animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
          <p className="text-gray-400 text-sm mb-3 text-left">Escreve a palavra secreta:</p>
          <div className="relative">
            <input
              type={showWord ? 'text' : 'password'}
              className="w-full bg-gray-800 rounded-2xl px-5 py-5 text-white placeholder-gray-600 border border-gray-700 focus:border-purple-500 focus:outline-none text-2xl text-center font-black tracking-widest transition-colors"
              placeholder="••••••"
              value={word}
              onChange={e => setWord(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && confirmWord()}
              maxLength={30}
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />
            <button
              type="button"
              onClick={() => setShowWord(v => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors text-xl p-1"
            >
              {showWord ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        {/* Confirm button */}
        <div className="w-full max-w-sm animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          <button
            onClick={confirmWord}
            disabled={!word.trim()}
            className="w-full py-5 rounded-2xl font-black text-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-25 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30 active:scale-[0.98]"
          >
            Confirmar Palavra
          </button>
        </div>
      </div>
    </div>
  );
}
