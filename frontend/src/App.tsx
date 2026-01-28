import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login.tsx'
import SignUp from './pages/SingnUp.tsx'
import FindId from './pages/FindId.tsx'
import FindPassword from './pages/FindPassword.tsx'
import { useState } from 'react';
import { MainLayout } from '@components/layout';
import { SimulationPage } from '@pages/SimulationPage';
import { MyVocabPage } from "@pages/vocab/MyVocabPage.tsx";

function App() {
  const [currentPage, setCurrentPage] = useState('simulation');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    console.log('Navigate to:', page);
  };

  const handleLogout = () => {
    console.log('Logout');
  };

  // 현재 페이지에 따라 컴포넌트 렌더링
  const renderPage = () => {
    switch (currentPage) {
      case 'simulation':
        return <SimulationPage />;
      case 'chat':
        return <div className="p-8 text-gray-500">채팅 페이지 (준비중)</div>;
      case 'vocabulary':
        return <MyVocabPage />;
      case 'history':
        return <div className="p-8 text-gray-500">학습 기록 페이지 (준비중)</div>;
      case 'mypage':
        return <div className="p-8 text-gray-500">마이페이지 (준비중)</div>;
      default:
        return <SimulationPage />;
    }
  };

  return (
    <MainLayout
      userName="홍길동"
      progress={41}
      currentPage={currentPage}
      onNavigate={handleNavigate}
      onLogout={handleLogout}
    >
      {renderPage()}
    </MainLayout>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/find-id" element={<FindId />} />
      <Route path="/find-password" element={<FindPassword />} />
    </Routes>
  );
}

export default App;
