import { Routes, Route } from 'react-router-dom'
import { Toaster } from '@/shared/ui/sonner'
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { PublicOnlyRoute } from './PublicOnlyRoute';

import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { useAuthStore } from '@/features/auth';

function AppLoading() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#f3f4f6]">
      <LoadingSpinner size="lg" />
    </div>
  );
}

const lazyNamed = <
  TKey extends PropertyKey,
  TModule extends Record<TKey, ComponentType<object>>,
>(
  loader: () => Promise<TModule>,
  exportName: TKey
) => lazy(async () => {
  const module = await loader();
  return { default: module[exportName] };
});

const Login = lazyNamed(() => import('@/pages/Login'), 'Login');
const SignUp = lazyNamed(() => import('@/pages/SignUp'), 'SignUp');
const FindId = lazyNamed(() => import('@/pages/FindId'), 'FindId');
const FindPassword = lazyNamed(() => import('@/pages/FindPassword'), 'FindPassword');
const HomePage = lazyNamed(() => import('@/pages/HomePage'), 'HomePage');
const MainLayout = lazyNamed(() => import('@/shared/ui/layout'), 'MainLayout');
const LandingLayout = lazyNamed(() => import('@/shared/ui/layout'), 'LandingLayout');
const SimulationLayout = lazyNamed(() => import('@/pages/layout/user/SimulationLayout'), 'SimulationLayout');
const SimulationPage = lazyNamed(() => import('@/pages/simulation/SimulationPage'), 'SimulationPage');
const MailSimulation = lazyNamed(() => import('@/pages/simulation/MailSimulation'), 'MailSimulation');
const SimulationLoading = lazyNamed(() => import('@/pages/simulation/SimulationLoading'), 'SimulationLoading');
const SimulationResult = lazyNamed(() => import('@/pages/simulation/SimulationResult'), 'SimulationResult');
const VocabularyLayout = lazyNamed(() => import('@/pages/layout/user/VocabularyLayout'), 'VocabularyLayout');
const MyVocabularyPage = lazyNamed(() => import('@/pages/vocabulary/MyVocabularyPage'), 'MyVocabularyPage');
const VocabularyListPage = lazyNamed(() => import('@/pages/vocabulary/VocabularyListPage'), 'VocabularyListPage');
const VocabularyLearningPage = lazyNamed(() => import('@/pages/vocabulary/VocabularyLearningPage'), 'VocabularyLearningPage');
const VocabularyTestPage = lazyNamed(() => import('@/pages/vocabulary/VocabularyTestPage'), 'VocabularyTestPage');
const VocabularyTestResultPage = lazyNamed(
  () => import('@/pages/vocabulary/VocabularyTestResultPage'),
  'VocabularyTestResultPage'
);
const Chatting = lazyNamed(() => import('@/pages/Chatting'), 'Chatting');
const LearningRecordLayout = lazyNamed(() => import('@/pages/layout/user/LearningRecordLayout'), 'LearningRecordLayout');
const LearningRecordPage = lazyNamed(() => import('@/pages/learningRecord/LearningRecordPage'), 'LearningRecordPage');
const MyPageLayout = lazyNamed(() => import('@/pages/layout/user/MyPageLayout'), 'MyPageLayout');
const MyPage = lazyNamed(() => import('@/pages/myPage/MyPage'), 'MyPage');
const DashboardLayout = lazyNamed(
  () => import('@/pages/layout/companyAdmin/DashboardLayout'),
  'DashboardLayout'
);
const CompanyDashboard = lazyNamed(() => import('@/pages/companyAdmin/CompanyDashboard'), 'CompanyDashboard');
const CompanyEmployeeManagementLayout = lazyNamed(
  () => import('@/pages/layout/companyAdmin/CompanyEmployeeManagementLayout'),
  'CompanyEmployeeManagementLayout'
);
const EmployeeManagement = lazyNamed(() => import('@/pages/companyAdmin/EmployeeManagement'), 'EmployeeManagement');
const CompanyVocabulary = lazyNamed(() => import('@/pages/companyAdmin/CompanyVocabulary'), 'CompanyVocabulary');
const CompanySetting = lazyNamed(() => import('@/pages/companyAdmin/CompanySetting'), 'CompanySetting');
const AdminChatList = lazyNamed(() => import('@/pages/AdminChatList'), 'AdminChatList');
const AdminChatRoom = lazyNamed(() => import('@/pages/AdminChatRoom'), 'AdminChatRoom');

export function App() {
  const initAuth = useAuthStore((state) => state.initAuth);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <AppLoading />;
  }

  return (
    <>
      <Suspense fallback={<AppLoading />}>
        <Routes>
          <Route path="/" element={<LandingLayout />}>
            <Route index element={<HomePage />} />
          </Route>

          <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/find-id" element={<FindId />} />
            <Route path="/find-password" element={<FindPassword />} />
          </Route>

          <Route
            path="/app"
            element={<MainLayout />}
          >
            <Route path="simulation" element={<SimulationLayout />}>
              <Route index element={<SimulationPage />} />
              <Route path="mail/:scenarioId" element={<MailSimulation />} />
              <Route path="loading" element={<SimulationLoading />} />
              <Route path="result" element={<SimulationResult />} />
            </Route>

            <Route path="vocabulary" element={<VocabularyLayout />}>
              <Route index element={<MyVocabularyPage />} />
              <Route path="all" element={<VocabularyListPage />} />
              <Route path="test" element={<VocabularyTestPage />} />
              <Route path="test-result" element={<VocabularyTestResultPage />} />
              <Route path="learning" element={<VocabularyLearningPage />} />
            </Route>

            <Route path="history" element={<LearningRecordLayout />}>
              <Route index element={<LearningRecordPage />} />
            </Route>

            <Route path="mypage" element={<MyPageLayout />} >
              <Route index element={<MyPage />} />
            </Route>

            <Route path="chat" element={<Chatting />} />

            <Route path="dashboard" element={<DashboardLayout />}>
              <Route index element={<CompanyDashboard />} />
            </Route>
            <Route path="employee" element={<CompanyEmployeeManagementLayout />}>
              <Route index element={<EmployeeManagement />} />
            </Route>
            <Route path="company-vocabulary" element={<CompanyVocabulary />} />
            <Route path="setting" element={<CompanySetting />} />

            <Route path="admin/chat" element={<AdminChatList />} />
            <Route path="admin/chat/:roomId" element={<AdminChatRoom />} />
          </Route>
        </Routes>
      </Suspense>
      <Toaster />
    </>
  );
}
