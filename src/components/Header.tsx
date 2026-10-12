import { useAppSelector } from "../store";
import { addCource, deleteCource, totalDistanceSelector, totalMinutesSelector } from "../store/menuSlice";
import BlockSelector from "./BlockSelector";
import type { ChangeEvent } from "react";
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

  return (
    <header className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            水泳メニュー
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">Swim Practice Menu Builder</p>
        </div>

        {/* 総距離/時間表示 */}
        <div className="flex items-center gap-4 bg-slate-50 px-5 py-3 rounded-xl border border-slate-200">
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">総距離</span>
            <span className="text-2xl font-black text-blue-600 leading-none">{totalDistance}</span>
            <span className="text-xs font-semibold text-slate-500 ml-0.5">m</span>
          </div>
          <div className="h-8 w-[1px] bg-slate-200"></div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">予想時間</span>
            <span className="text-2xl font-black text-blue-600 leading-none">{totalMinutes}</span>
            <span className="text-xs font-semibold text-slate-500 ml-0.5">分</span>
          </div>
        </div>
      </div>

      {/* ブロック追加 */}
      <BlockSelector />

      <hr className="border-slate-200" />

      {/* コース追加、削除 */}
      <div className="flex flex-col gap-2 mt-3">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          コース追加、削除
        </div>
        <div className="flex gap-3">
          <div className="flex gap-1">
            <button
              className="bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all px-2 py-1 rounded text-xs text-slate-400 font-bold shadow-sm flex items-center"
              onClick={() => dispatch(addCource())}
            >+</button>
            <button
              className="bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all px-2 py-1 rounded text-xs text-slate-400 font-bold shadow-sm flex items-center"
              onClick={() => dispatch(deleteCource())}
            >-</button>
          </div>
          <div className="flex items-center">
            コース: {menu.cources.join(", ")}
          </div>
        </div>
      </div>

      <hr className="border-slate-200" />

      <div className="w-full flex flex-row gap-3">

        {/* インポート */}
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-slate-400">JSONからインポート</p>
          <input
            type="file"
            accept=".json"
            onChange={changeHandler}
            className="text-sm text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-slate-400">JSON形式で保存</p>
          <button
            onClick={handleExport}
            className={`text-sm text-slate-500 py-2 px-4 rounded-xl border-0 text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer`}
          >ダウンロード</button>
        </div>

      </div>
    </header>
  );
}
