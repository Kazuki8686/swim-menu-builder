import { useAppSelector } from "../store";
import { addCource, deleteCource, totalDistanceSelector, totalMinutesSelector } from "../store/menuSlice";
import BlockSelector from "./BlockSelector";
import { useState, type ChangeEvent } from "react";
import { useAppDispatch } from "../store";
import { importMenu } from "../store/menuSlice";
import type { Menu } from "../types";
import { menuSelector } from "../store/menuSlice";

const exportToJson = (data: unknown, filename = 'swim_menu.json') => {
  const json = JSON.stringify(data, null, 2);

  const blob = new Blob([json], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  link.click();

  URL.revokeObjectURL(url);
};

export default function Header() {
  const totalDistance = useAppSelector(totalDistanceSelector);
  const totalMinutes = useAppSelector(totalMinutesSelector);

  const menu = useAppSelector(menuSelector);

  const dispatch = useAppDispatch();

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const jsonText = event.target?.result as string;
      const parsedData = JSON.parse(jsonText) as { value: Menu[], cources: string[] };

      dispatch(importMenu(parsedData));
    };

    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExport = () => {
    const filename = `swim_menu_${Date.now().toString()}.json`;
    exportToJson(menu, filename);
  };

  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md px-6 py-4 shadow-sm border-b border-slate-200/80 flex flex-col gap-3">
      {/* 上段：タイトル & 総距離・予想時間 ＆ 開閉トグルボタン */}
      <div className="max-w-6xl mx-auto w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            水泳メニュー
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">Swim Practice Menu Builder</p>
        </div>

        <div className="flex items-center gap-4">
          {/* 総距離/時間表示 */}
          <div className="flex items-center gap-3 sm:gap-4 bg-slate-50 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-slate-200">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">総距離</span>
              <span className="text-2xl font-black text-blue-600 leading-none">{totalDistance}</span>
              <span className="text-xs font-semibold text-slate-500 ml-0.5">m</span>
            </div>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider whitespace-nowrap">予想時間</span>
              <span className="text-2xl font-black text-blue-600 leading-none">{totalMinutes}</span>
              <span className="text-xs font-semibold text-slate-500 ml-0.5">分</span>
            </div>
          </div>

          {/* 開閉ボタン */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-3 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 text-xs font-bold rounded-xl transition-all border border-slate-200 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>{isOpen ? '▲ 閉じる' : '▼ メニュー設定'}</span>
          </button>
        </div>
      </div>

      {/* 下段：BlockSelector以下の折りたたみエリア */}
      {isOpen && (
        <div className="max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200 animate-fadeIn">

          {/* 1. ブロック追加 */}
          <BlockSelector />

          {/* 2. コース追加・削除 */}
          <div className="flex items-center gap-3 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">コース</span>
            <div className="flex gap-1">
              <button
                className="bg-white hover:bg-slate-100 active:scale-95 transition-all px-2.5 py-1 rounded-lg text-xs text-slate-600 font-bold border border-slate-200 shadow-sm"
                onClick={() => dispatch(addCource())}
              >+</button>
              <button
                className="bg-white hover:bg-slate-100 active:scale-95 transition-all px-2.5 py-1 rounded-lg text-xs text-slate-600 font-bold border border-slate-200 shadow-sm"
                onClick={() => dispatch(deleteCource())}
              >-</button>
            </div>
            <div className="text-sm font-semibold text-slate-700 min-w-[40px]">
              {menu.cources.join(", ")}
            </div>
          </div>

          {/* 3. JSON インポート & ダウンロード */}
          <div className="flex items-center gap-2">
            <label className="cursor-pointer text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-xl transition-colors border border-slate-200 flex items-center gap-1.5">
              <span>インポート</span>
              <input
                type="file"
                accept=".json"
                onChange={changeHandler}
                className="hidden"
              />
            </label>
            <button
              onClick={handleExport}
              className="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-xl transition-colors border border-slate-200"
            >
              JSON保存
            </button>
          </div>

        </div>
      )}
    </header>
  )
}
