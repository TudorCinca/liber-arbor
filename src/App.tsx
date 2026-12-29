import { Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './hooks/useStore';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TreePage from './pages/TreePage';
import SephirothPage from './pages/SephirothPage';
import PathsPage from './pages/PathsPage';
import TarotPage from './pages/TarotPage';
import SepherYetzirahPage from './pages/SepherYetzirahPage';
import LettersPage from './pages/LettersPage';
import CrowleyThelemaPage from './pages/CrowleyThelemaPage';
import CorrespondencesPage from './pages/CorrespondencesPage';
import GematriaPage from './pages/GematriaPage';
import GraphPage from './pages/GraphPage';
import LibraryPage from './pages/LibraryPage';
import StudyPage from './pages/StudyPage';
import JournalPage from './pages/JournalPage';
import OraclePage from './pages/OraclePage';
import SettingsPage from './pages/SettingsPage';
import ReadingPage from './pages/ReadingPage';

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tree" element={<TreePage />} />
          <Route path="/sephiroth" element={<SephirothPage />} />
          <Route path="/sephiroth/:id" element={<SephirothPage />} />
          <Route path="/paths" element={<PathsPage />} />
          <Route path="/paths/:id" element={<PathsPage />} />
          <Route path="/tarot" element={<TarotPage />} />
          <Route path="/tarot/:id" element={<TarotPage />} />
          <Route path="/sepher-yetzirah" element={<SepherYetzirahPage />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/letters/:id" element={<LettersPage />} />
          <Route path="/crowley-thelema" element={<CrowleyThelemaPage />} />
          <Route path="/correspondences" element={<CorrespondencesPage />} />
          <Route path="/gematria" element={<GematriaPage />} />
          <Route path="/graph" element={<GraphPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/study" element={<StudyPage />} />
          <Route path="/study/:id" element={<StudyPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/oracle" element={<OraclePage />} />
          <Route path="/reading" element={<ReadingPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </StoreProvider>
  );
}
