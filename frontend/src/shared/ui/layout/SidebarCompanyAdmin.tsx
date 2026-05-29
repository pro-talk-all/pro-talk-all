import { Button } from "@/shared/ui/button";
import { useAuthStore } from "@/features/auth";
import { SidebarIcon, type SidebarIconName } from "./sidebar-icons";

interface SidebarProps {
  userName: string;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const menuItems: Array<{ id: string; label: string; icon: SidebarIconName }> = [
  { id: "dashboard", label: "대시보드", icon: "pencil" },
  { id: "employee", label: "임직원 관리", icon: "chart" },
  { id: "company-vocabulary", label: "단어장", icon: "book" },
  { id: "setting", label: "설정", icon: "setting" },
  { id: "chat", label: "1:1 문의", icon: "chat" },
];

const getIcon = (iconName: SidebarIconName, isActive: boolean) => {
  const color = isActive ? "text-p-blue-dark" : "text-p-gray-5";
  return <SidebarIcon name={iconName} className={`w-5 h-5 ${color}`} />;
};

export const SidebarCompanyAdmin = ({ userName, currentPage, onNavigate, onLogout }: SidebarProps) => {
  const companyName = useAuthStore((state) => state.userInfo?.company?.companyName) ?? "기업";

  return (
    <aside className="w-64 min-w-64 h-full bg-p-gray-2 flex flex-col p-4 rounded-2xl border border-1 border-p-gray-3">
      <div className="bg-transparent pt-4 pb-8 min-h-[210px]">
        <h2 className="text-[24px] font-nexon font-bold text-p-black leading-tight mb-1 pl-2">{userName}님,</h2>
        <p className="text-p-black font-nexon text-[24px] font-regular pl-2">어서오세요</p>

        <div className="mt-6 pl-2">
          <div className="text-[18px] font-nexon font-bold text-p-black">
            {companyName} 관리자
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
          className="w-full font-nexon font-medium flex items-center justify-start gap-4 px-4 py-3 rounded-xl transition-all h-auto text-p-gray-5 hover:text-p-gray-6 hover:bg-p-gray-3 bg-transparent"
        >
          <SidebarIcon name="logout" className="w-5 h-5" />
          <span className="text-base">로그아웃</span>
        </Button>
      </div>
    </aside>
  );
};
