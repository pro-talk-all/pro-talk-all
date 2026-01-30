import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login.tsx'
import SignUp from './pages/SingnUp.tsx'
import FindId from './pages/FindId.tsx'
import FindPassword from './pages/FindPassword.tsx'
import { MainLayout } from '@components/layout';
import { SimulationPage } from '@pages/SimulationPage';
import { MailSimulation } from '@pages/MailSimulation';
import { SimulationLoading } from '@pages/SimulationLoading';
import { SimulationResult } from '@pages/SimulationResult';
import { Chatting } from "@pages/Chatting";
import LearningRecordPage from "@pages/LearningRecord";
import MyPage from "@pages/MyPage";
import { MyVocabularyPage } from "@pages/vocabulary/MyVocabularyPage.tsx";
import { VocabularyListPage } from "@pages/vocabulary/VocabularyListPage.tsx"
import { VocabularyLearningPage } from "@pages/vocabulary/VocabularyLearningPage.tsx"
import { VocabularyTestPage } from "@pages/vocabulary/VocabularyTestPage.tsx"
import {VocabularyTestResultPage} from "@pages/vocabulary/VocabularyTestResultPage.tsx";
import HomePage from '@pages/HomePage.tsx';

function App() {
  return (
    <>
    <Routes>

      {/* 로그인 영역 */}

      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/find-id" element={<FindId />} />
      <Route path="/find-password" element={<FindPassword />} />

      {/* 메인 레이아웃 영역 */}
      <Route
        path="/app"
        element={
          <MainLayout
            userName="홍길동"
            progress={41}
            onLogout={() => console.log('Logout')}
          />
        }
      >
        <Route index element={<Navigate to="simulation" />} />
        <Route path="simulation" element={<SimulationPage />} />
        <Route path="vocabulary" element={<MyVocabularyPage />} />
        <Route path="all-vocabularies" element={<VocabularyListPage />} />
        <Route path="learning" element={<VocabularyLearningPage />} />
        <Route path="test" element={<VocabularyTestPage />} />
        <Route path="test-result" element={<VocabularyTestResultPage />}/>
        <Route path="history" element={<LearningRecordPage />} />
        <Route path="mypage" element={<MyPage />} />
        <Route path="chat" element={<Chatting />} />
        <Route path="simulation/mail" element={<MailSimulation />} />
        <Route path="simulation/loading" element={<SimulationLoading />} />
        <Route path="simulation/result" element={<SimulationResult />} />

      </Route>
    </Routes>
    </>
  );
}

export default App;
