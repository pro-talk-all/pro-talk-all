import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login.tsx'
import SignUp from './pages/SingnUp.tsx'
import FindId from './pages/FindId.tsx'
import FindPassword from './pages/FindPassword.tsx'

import { MainLayout } from '@components/layout';
import { SimulationPage } from '@pages/SimulationPage';
import { MyVocabularyPage } from "@pages/vocabulary/MyVocabularyPage.tsx";
import { VocabularyListPage } from "@pages/vocabulary/VocabularyListPage.tsx"
import { VocabularyLearningPage } from "@pages/vocabulary/VocabularyLearningPage.tsx"
import { VocabularyTestPage } from "@pages/vocabulary/VocabularyTestPage.tsx"

function App() {

  return (
    <Routes>
       로그인 영역
      <Route path="/" element={<Login />} />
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
        <Route path="history" element={<div>학습 기록 (준비중)</div>} />
        <Route path="mypage" element={<div>마이페이지 (준비중)</div>} />
      </Route>
    </Routes>
  );
}

export default App;
