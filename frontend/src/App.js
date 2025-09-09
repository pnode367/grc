import {AppContent } from './AppContent';
import {LanguageProvider} from './utils/constants';
export default function App() {
  return (<LanguageProvider><AppContent /></LanguageProvider>);
}