import Footer from "./components/Footer";
import Header from "./components/Header";
import JsonImporter from "./components/JsonImporter";
import MenuList from "./components/MenuList";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-2">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* 1. ヘッダー */}
        <Header />

        {/* 3. メニューリスト */}
        <MenuList />

        {/* 4. JSONでインポート */}
        <JsonImporter />

        {/* 5. クリップボード・アクションエリア */}
        <Footer />
      </div>
    </div>
  );
}
