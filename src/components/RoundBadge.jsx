import { useGame } from '../context/GameContext';

export default function RoundBadge() {
  const { state } = useGame();
  if (!state.roundNumber) return <div />;
  return (
    <div className="flex items-center gap-2 bg-gray-800/80 rounded-full px-3 py-1.5 border border-gray-700/50">
      <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse-slow" />
      <span className="text-sm font-semibold text-gray-300">Ronda {state.roundNumber}</span>
    </div>
  );
}
