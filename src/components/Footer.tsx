import { useAppDispatch, useAppSelector } from "../store";
import { addTotalMinutesDifference, FormattedTextSelector, menuSelector } from "../store/menuSlice";
import CopyButton from "./CopyButton";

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

export default function Footer() {
  const text = useAppSelector(FormattedTextSelector);
  const menu = useAppSelector(menuSelector);

  const dispatch = useAppDispatch();

  const handleExport = () => {
    const filename = `swim_menu_${Date.now().toString()}.json`;
    exportToJson(menu, filename);
  };

  return (
    <footer className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 space-y-4">
      <CopyButton text={text} title='📋 メニューをクリップボードにコピー' />
      <details className="text-xs group" open>
        <summary className="cursor-pointer text-slate-400 hover:text-slate-600 font-bold transition-colors select-none py-1">
          テキストプレビューを表示
        </summary>
        <div className="mt-2 p-4 bg-slate-900 text-slate-200 rounded-xl font-mono leading-relaxed opacity-90 whitespace-pre-wrap">
          {text}
        </div>
      </details>

      <button
        onClick={handleExport}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-md flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20 active:scale-[0.99]`}
      >JSON形式で保存</button>

      <div>
        <p className="text-xs font-bold text-slate-400">時間の誤差を修正</p>
        <div className="flex items-center ps-4 border border-slate-200 rounded-lg">
          <input
            type="number"
            onChange={(e) => dispatch(addTotalMinutesDifference(Number(e.target.value)))}
            value={menu.totalMinutesDifference}
            className="w-14 text-center font-bold bg-white rounded-lg py-1 text-slate-700 focus:outline-none"
          />
          <span className="text-xs font-semibold text-slate-400">分</span>
        </div>
      </div>
    </footer>
  );
}
