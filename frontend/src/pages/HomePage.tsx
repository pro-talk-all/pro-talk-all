// 메인페이지입니다.
// 로그인테스트용으로 일단 만들었습니다.

export default function HomePage() {
    const isLoggedIn = localStorage.getItem('accessToken') !== null;

    return (
        <div className="flex items-center justify-center min-h-screen">
            {isLoggedIn ? (
                <p className="text-2xl text-green-600 font-bold">로그인 되어있음</p>
            ) : (
                <p className="text-2xl text-red-600 font-bold">로그인 안되어 있음</p>
            )}
        </div>
    );
}
