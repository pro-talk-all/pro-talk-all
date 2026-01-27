export const MyVocabPage = () => {
  return (
    <div className="w-full">
      {/* 🔲 흰색 페이지 컨테이너 */}
      <section className="bg-[#EFEFEF] rounded-2xl p-10 min-h-[600px] border border-1 border-[#D9D9D9]">

        {/* 상단 타이틀 영역 */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            나의 단어장
          </h1>
          <p className="mt-2 text-gray-500">
            공부할 단어장을 선택하세요.
          </p>
        </div>

        {/* 카드 리스트 영역 (지금은 틀만) */}
        <div className="grid grid-cols-4 gap-6">
          <div className="h-48 rounded-xl bg-gray-100" />
          <div className="h-48 rounded-xl bg-gray-100" />
          <div className="h-48 rounded-xl bg-gray-100" />
          <div className="h-48 rounded-xl bg-gray-100" />
        </div>

      </section>
    </div>
  );
};

