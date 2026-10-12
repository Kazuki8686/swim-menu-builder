import { BLOCK_STYLES } from "../constants";
import { useAppDispatch } from "../store";
import { addItem, editCycle, moveBlock, removeBlock } from "../store/menuSlice";
import type { Menu } from "../types";
import MenuItem from "./MenuItem";

export default function MenuBlock({ menu, isFirst, isLast, index }: { menu: Menu, isFirst: boolean, isLast: boolean, index: number }) {
  const color = BLOCK_STYLES.find(i => i.name === menu.type)?.color || "bg-gray-500 text-white";
  const dispatch = useAppDispatch();

  if (menu.type === "Rest") return (
    <div className="gap-3">
      <div className="flex items-center gap-3 bg-white">
        <div className="flex flex-col gap-1 shrink-0">
          <button
            disabled={isFirst}
            onClick={() => dispatch(moveBlock({ index, direction: -1 }))}
            className="w-6 h-5 flex items-center justify-center text-[10px] text-slate-400 hover:text-slate-700 bg-slate-100 rounded hover:bg-slate-200 transition-colors"
          >▲</button>
          <button
            disabled={isLast}
            onClick={() => dispatch(moveBlock({ index, direction: 1 }))}
            className="w-6 h-5 flex items-center justify-center text-[10px] text-slate-400 hover:text-slate-700 bg-slate-100 rounded hover:bg-slate-200 transition-colors"
          >▼</button>
        </div>

        <span className={`px-3.5 py-1.5 rounded-lg text-xs font-black shrink-0 w-16 text-center shadow-sm ${color}`}>
          {menu.type}
        </span>

        <input
          type="number"
          onChange={(e) => dispatch(editCycle({ blockId: menu.id, itemId: menu.items[0].id, index: 0, cycle: { min: Number(e.target.value), sec: 0 } }))}
          value={menu.items[0].cycles[0].min}
          className="w-13 text-center font-bold bg-white border border-slate-200 rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="text-xs font-bold text-slate-400">分</span>

        <button
          onClick={() => dispatch(removeBlock(menu.id))}
          className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0 ms-auto"
        >
          ✕
        </button>
      </div>
    </div>
  );

  return (
    <div className="gap-3">
      <div className="flex items-center gap-3 bg-white">
        <div className="flex flex-col gap-1 shrink-0">
          <button
            disabled={isFirst}
            onClick={() => dispatch(moveBlock({ index, direction: -1 }))}
            className="w-6 h-5 flex items-center justify-center text-[10px] text-slate-400 hover:text-slate-700 bg-slate-100 rounded hover:bg-slate-200 transition-colors"
          >▲</button>
          <button
            disabled={isLast}
            onClick={() => dispatch(moveBlock({ index, direction: 1 }))}
            className="w-6 h-5 flex items-center justify-center text-[10px] text-slate-400 hover:text-slate-700 bg-slate-100 rounded hover:bg-slate-200 transition-colors"
          >▼</button>
        </div>

        <span className={`px-3.5 py-1.5 rounded-lg text-xs font-black shrink-0 w-16 text-center shadow-sm ${color}`}>
          {menu.type}
        </span>

        <button
          onClick={() => dispatch(addItem(menu.id))}
          className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-green-500 hover:bg-green-50 rounded-xl transition-all shrink-0"
        >
          +
        </button>

        <button
          onClick={() => dispatch(removeBlock(menu.id))}
          className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0 ms-auto"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-col gap-2 mt-3 ps-2 pe-2">
        {
          menu.items.map(i => (<MenuItem item={i} blockId={menu.id} key={i.id} />))
        }
      </div>
    </div>
  );
}
