import { useState } from 'react';
import { useGame } from '../context/GameContext';

export default function ResetButton() {
  const { dispatch } = useGame();
  const [confirming, setConfirming] = useState(false);

  const handleClick = () => {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }
    dispatch({ type: 'RESET_GAME' });
  };

  return (
    <button
      onClick={handleClick}
      className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
        confirming
          ? 'border-red-500 text-red-400 bg-red-950/40'
          : 'border-gray-700 text-gray-500 hover:text-gray-400 hover:border-gray-600'
      }`}
    >
      {confirming ? 'Tens a certeza?' : '↺ Reiniciar'}
    </button>
  );
}
