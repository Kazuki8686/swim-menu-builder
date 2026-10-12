import { useAppSelector } from "../store";
import { totalDistanceSelector, totalMinutesSelector } from "../store/menuSlice";
import BlockSelector from "./BlockSelector";

export default function Header() {
  const totalDistance = useAppSelector(totalDistanceSelector);
  const totalMinutes = useAppSelector(totalMinutesSelector);

  return (
    <header className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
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
    </header>
  );
}
