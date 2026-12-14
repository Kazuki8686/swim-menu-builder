import type { ChangeEvent } from "react";
import { BLOCK_STYLES } from "../constants";
import { useAppDispatch, useAppSelector } from "../store";
import { editCycle, editDifference, menuSelector, moveBlock, removeBlock } from "../store/menuSlice";
import type { Difference, Menu } from "../types";
import MenuItem from "./MenuItem";

export default function MenuBlock({ menu, isFirst, isLast, index }: { menu: Menu, isFirst: boolean, isLast: boolean, index: number }) {
  const color = BLOCK_STYLES.find(i => i.name === menu.type)?.color || "bg-gray-500 text-white";
  const dispatch = useAppDispatch();
  const { cources } = useAppSelector(menuSelector);

  const changeRestBlockCycle = (e: ChangeEvent<HTMLInputElement>) => {
    cources.forEach(c => {
      dispatch(editCycle({ blockId: menu.id, cource: c, cycle: { min: Number(e.target.value), sec: 0 } }));
    });
  }

  const changeDifferenceType = (d: Difference) => {
    dispatch(editDifference({ blockId: menu.id, difference: d }));
  };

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
          onChange={changeRestBlockCycle}
          value={menu.items[0].cycle.min}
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

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
          <span className="text-xs text-slate-500 font-semibold">コースごとの変更 :</span>
          <button
            className={`py-1.5 px-3 rounded-xl text-xs font-bold ${menu.difference === "Same"
              ? "bg-slate-600 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              } cursor-pointer`}
            onClick={() => changeDifferenceType("Same")}
          >
            揃える
          </button>
          <button
            className={`py-1.5 px-3 rounded-xl text-xs font-bold ${menu.difference === "Cycle"
              ? "bg-slate-600 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              } cursor-pointer`}
            onClick={() => changeDifferenceType("Cycle")}
          >
            タイムのみ
          </button>
          <button
            className={`py-1.5 px-3 rounded-xl text-xs font-bold ${menu.difference === "All"
              ? "bg-slate-600 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              } cursor-pointer`}
            onClick={() => changeDifferenceType("All")}
          >
            全て
          </button>
        </div>

        <button
          onClick={() => dispatch(removeBlock(menu.id))}
          className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0 ms-auto"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-col gap-2 mt-3 ps-2 pe-2">
        {renderItems(menu)}
      </div>
    </div>
  );
}

function renderItems(menu: Menu) {
  switch (menu.difference) {
    case "Same":
      return <MenuItem item={menu.items[0]} blockId={menu.id} cycleOnly={false} />;
    case "Cycle":
      return menu.items.map((i, index) => (<MenuItem item={i} blockId={menu.id} key={i.cource} cycleOnly={index !== 0} />));
    case "All":
      return menu.items.map((i) => (<MenuItem item={i} blockId={menu.id} key={i.cource} cycleOnly={false} />));
  };
}
