import { useGame } from './context/GameContext';
import PlayerSetup from './screens/PlayerSetup';
import WordPicker from './screens/WordPicker';
import RevealWord from './screens/RevealWord';
import Elimination from './screens/Elimination';

const SCREENS = {
  setup: PlayerSetup,
  wordPicker: WordPicker,
  revealWord: RevealWord,
  elimination: Elimination,
};

export default function App() {
  const { state } = useGame();
  const Screen = SCREENS[state.gamePhase] ?? PlayerSetup;
  return <Screen />;
}
