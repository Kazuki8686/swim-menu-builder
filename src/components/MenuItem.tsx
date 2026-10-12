import React from "react";
import { useAppDispatch } from "../store";
import { addCycle, editCycle, editItem, removeCycle, removeItem } from "../store/menuSlice";
import type { Cycle, EditItemField, MenuItem } from "../types";

export default function MenuItem({ item, blockId }: { item: MenuItem, blockId: string }) {
  const dispatch = useAppDispatch();
  const onChangeHandler = (field: EditItemField, value: number | string) => {
    dispatch(editItem({ blockId, itemId: item.id, field, value }));
  };
  const onChangeCycleHandler = (index: number, cycle: Cycle) => {
    dispatch(editCycle({ blockId, itemId: item.id, index, cycle }))
  };

  return (
    <div className="flex gap-4">
      <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 p-1.5 rounded-xl border border-slate-100 text-sm">
        <input
          type="number"
          onChange={(e) => onChangeHandler("distance", e.target.value)}
          value={item.distance}
          className="w-14 text-center font-bold bg-white border border-slate-200 rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="text-xs font-semibold text-slate-400">×</span>

        <input
          type="number"
          onChange={(e) => onChangeHandler("count", e.target.value)}
          value={item.count}
          className="w-10 text-center font-bold bg-white border border-slate-200 rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="text-xs font-semibold text-slate-400">×</span>

        <input
          type="number"
          onChange={(e) => onChangeHandler("sets", e.target.value)}
          value={item.sets}
          className="w-10 text-center font-bold bg-white border border-slate-200 rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <input
        type="text"
        onChange={(e) => onChangeHandler("details", e.target.value)}
        value={item.details}
        className="flex-1 min-w-[150px] text-sm bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 font-medium text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
      />
      <div className="flex items-center gap-1 shrink-0 text-sm bg-slate-50 p-1.5 rounded-xl border border-slate-100">
        {
          item.cycles.map((c, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <span className="text-xs font-bold text-slate-300 mx-0.5">/</span>
              )}
              <div className="border border-slate-200 rounded-lg bg-white">
                <input
                  type="number"
                  onChange={(e) => onChangeCycleHandler(index, { min: Number(e.target.value), sec: c.sec })}
                  value={c.min}
                  className="w-9 text-center font-bold bg-white rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-xs font-bold text-slate-400">:</span>
                <input
                  type="number"
                  onChange={(e) => onChangeCycleHandler(index, { min: c.min, sec: Number(e.target.value) })}
                  value={c.sec}
                  className="w-9 text-center font-bold bg-white rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </React.Fragment>
          ))
        }
        <div className="flex flex-col gap-1">
          <button
            onClick={() => dispatch(addCycle({ blockId, itemId: item.id }))}
            className="w-3 h-3 text-sm flex items-center justify-center text-slate-400 hover:text-green-500 hover:bg-green-50 rounded-xl transition-all shrink-0">
            +
          </button>
          <button
            onClick={() => dispatch(removeCycle({ blockId, itemId: item.id }))}
            className="w-3 h-3 text-xs flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0">
            ✕
          </button>
        </div>
      </div>
      <button
        onClick={() => dispatch(removeItem({ blockId, itemId: item.id }))}
        className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0">
        ✕
      </button>
    </div>
  );
}
