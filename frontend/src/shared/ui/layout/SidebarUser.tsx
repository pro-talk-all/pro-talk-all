import { Button } from "@/shared/ui/button";
import { SidebarIcon, type SidebarIconName } from "./sidebar-icons";

interface SidebarProps {
  userName: string;
  temperature?: number;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const menuItems: Array<{ id: string; label: string; icon: SidebarIconName }> = [
  { id: "simulation", label: "시뮬레이션", icon: "pencil" },
  { id: "vocabulary", label: "단어장", icon: "book" },
  { id: "history", label: "학습 기록", icon: "chart" },
  { id: "mypage", label: "마이페이지", icon: "user" },
  { id: "chat", label: "1:1 문의", icon: "chat" },
];

const getIcon = (iconName: SidebarIconName, isActive: boolean, isBlueBg: boolean = false) => {
  const color = isBlueBg ? "text-white" : isActive ? "text-p-blue-dark" : "text-p-gray-5";
  return <SidebarIcon name={iconName} className={`w-5 h-5 ${color}`} />;
};

export const SidebarUser = ({ userName, temperature = 36.5, currentPage, onNavigate, onLogout }: SidebarProps) => {
  return (
    <aside className="w-64 min-w-64 h-full bg-p-gray-2 flex flex-col p-4 rounded-2xl border border-1 border-p-gray-3">
      <div className="bg-transparent pt-4 pb-8 min-h-[210px]">
        <h2 className="text-[24px] font-nexon font-bold text-p-black leading-tight mb-1 pl-2">{userName}님,</h2>
        <p className="text-p-black font-nexon text-[24px] font-regular pl-2">어서오세요</p>

        <div className="mt-6">
          <div className="flex items-center gap-1 text-[12px] text-p-gray-6 mb-1">
            <span className="pl-2">현재 매너온도</span>
          </div>
          <div className="relative w-full h-8 bg-white rounded-full p-1 flex items-center shadow-sm">
            <div
              className="h-full bg-p-blue-primary rounded-full flex items-center justify-start pl-2 text-[10px] text-white font-bold transition-all duration-500"
              style={{ width: `${(temperature / 100) * 100}%`, minWidth: "30%" }}
            >
              {temperature}°C
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <Button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              variant="ghost"
              className={`w-full font-nexon font-medium flex items-center justify-start gap-4 px-4 py-3 rounded-xl transition-all h-auto ${
                isActive ? "bg-p-blue-light text-p-blue-dark font-bold" : "text-p-gray-5 hover:text-p-gray-6 hover:bg-p-gray-3"
              }`}
            >
              {getIcon(item.icon, isActive)}
              <span className="text-base">{item.label}</span>
            </Button>
          );
        })}
      </nav>

      <div className="pt-8 pb-4">
        <Button
          onClick={onLogout}
          variant="ghost"
          className="w-full font-nexon font-medium flex items-center justify-start gap-4 px-4 py-3 rounded-xl transition-all h-auto text-p-black hover:text-p-gray-6 hover:bg-p-gray-3 bg-transparent"
        >
          <SidebarIcon name="logout" className="w-5 h-5" />
          <span className="text-base">로그아웃</span>
        </Button>
      </div>
    </aside>
  );
};
