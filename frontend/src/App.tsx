import { Routes, Route } from 'react-router-dom'

import Login from './pages/Login.tsx'
import SignUp from './pages/SingnUp.tsx'
import FindId from './pages/FindId.tsx'
import FindPassword from './pages/FindPassword.tsx'
import { MainLayout } from '@components/layout';

import { SimulationLayout } from '@pages/layout/user/SimulationLayout.tsx'
import { SimulationPage } from '@pages/simulation/SimulationPage';
import { MailSimulation } from '@pages/simulation/MailSimulation';
import { SimulationLoading } from '@pages/simulation/SimulationLoading';
import { SimulationResult } from '@pages/simulation/SimulationResult';

import { MyVocabularyPage } from "@pages/vocabulary/MyVocabularyPage.tsx";
import { VocabularyListPage } from "@pages/vocabulary/VocabularyListPage.tsx"
import { VocabularyLearningPage } from "@pages/vocabulary/VocabularyLearningPage.tsx"
import { VocabularyTestPage } from "@pages/vocabulary/VocabularyTestPage.tsx"
import {VocabularyTestResultPage} from "@pages/vocabulary/VocabularyTestResultPage.tsx";
import { VocabularyLayout } from "@pages/layout/user/VocabularyLayout.tsx"

import { Chatting } from "@pages/Chatting";

import { LearningRecordLayout } from "@pages/layout/user/LearningRecordLayout.tsx";
import  LearningRecordPage  from "@pages/learningRecord/LearningRecordPage";

import { MyPageLayout } from "@pages/layout/user/MyPageLayout.tsx";
import MyPage from "@pages/myPage/MyPage.tsx";

import { CompanyDashBoardLayout } from "@pages/layout/companyAdmin/CompanyDashBoardLayout.tsx";
import { DashBoard } from "@pages/companyAdmin/DashBoard.tsx";
import { CompanyEmployeeManagementLayout } from "@pages/layout/companyAdmin/CompanyEmployeeManagementLayout.tsx";
import { EmployeeManagement } from "@/pages/companyAdmin/EmployeeManagement.tsx";
//import { CompanyVocabularyLayout } from "@/pages/layout/companyAdmin/CompanyVocabularyLayout.tsx";
import { CompanyVocabulary } from "@/pages/companyAdmin/CompanyVocabulary.tsx";
//import { CompanySettingLayout } from "@/pages/layout/companyAdmin/CompanySettingLayout.tsx";
import { CompanySetting } from "@pages/companyAdmin/CompanySetting.tsx";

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
        {/* 시뮬레이션 라우트 */}
        <Route path="simulation" element={<SimulationLayout />}>
          <Route index element={<SimulationPage />} />
          <Route path="mail" element={<MailSimulation />} />
          <Route path="loading" element={<SimulationLoading />} />
          <Route path="result" element={<SimulationResult />} />
        </Route>

        {/* 단어장 라우트 */}
        <Route path="vocabulary" element={<VocabularyLayout />}>
          <Route index element={<MyVocabularyPage />} />
          <Route path="all" element={<VocabularyListPage />} />
          <Route path="test" element={<VocabularyTestPage />} />
          <Route path="test-result" element={<VocabularyTestResultPage />}/>
          <Route path="learning" element={<VocabularyLearningPage />} />
        </Route>

        {/* 학습기록 라우트 */}
        <Route path="history" element={<LearningRecordLayout />}>
          <Route index element={<LearningRecordPage data={[50]} labels={['힘']}/>} />
        </Route>

        {/* 마이페이지 라우트 */}
        <Route path="mypage" element={<MyPageLayout />} >
          <Route index element={<MyPage score={50} />} />
        </Route>

        <Route path="chat" element={<Chatting />} />

        {/* 기업 관리자 */}
        <Route path="dashboard" element={<CompanyDashBoardLayout />}>
          <Route index element={<DashBoard />} />
        </Route>
        <Route path="employee" element={<CompanyEmployeeManagementLayout />}>
          <Route index element={<EmployeeManagement />} />
        </Route>
        <Route path="company-vocabulary" element={<CompanyVocabulary />}>
          <Route index element={<CompanyVocabulary />} />
        </Route>
        <Route path="setting" element={<CompanySetting />}>
          <Route index element={<CompanySetting />} />
        </Route>

        <Route path="chat" element={<Chatting />} />
      </Route>

    </Routes>
    </>
  );
}

export default App;
