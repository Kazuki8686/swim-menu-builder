import { useAppDispatch } from "../store";
import { editCycle, editItem } from "../store/menuSlice";
import type { Cycle, EditItemField, MenuItem } from "../types";

export default function MenuItem({ item, blockId, cycleOnly }: { item: MenuItem, blockId: string, cycleOnly: boolean }) {
  const dispatch = useAppDispatch();
  const onChangeHandler = (field: EditItemField, value: number | string) => {
    dispatch(editItem({ blockId, cource: item.cource, field, value }));
  };
  const onChangeCycleHandler = (cycle: Cycle) => {
    dispatch(editCycle({ blockId, cource: item.cource, cycle }))
  };

  if (cycleOnly) {
    return <div className="flex justify-between">
      <span className="flex items-center">{item.cource} : </span>
      <div className="flex items-center gap-1 shrink-0 text-sm bg-slate-50 p-1.5 rounded-xl border border-slate-100">
        <div className="border border-slate-200 rounded-lg bg-white">
          <input
            type="number"
            onChange={(e) => onChangeCycleHandler({ min: Number(e.target.value), sec: item.cycle.sec })}
            value={item.cycle.min}
            className="w-9 text-center font-bold bg-white rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-xs font-bold text-slate-400">:</span>
          <input
            type="number"
            onChange={(e) => onChangeCycleHandler({ min: item.cycle.min, sec: Number(e.target.value) })}
            value={item.cycle.sec}
            className="w-9 text-center font-bold bg-white rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  }

  return (
    <div className="flex gap-4">
      <span className="flex items-center">{item.cource} : </span>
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

      {item.sets > 1 &&
        <input
          type="number"
          onChange={(e) => onChangeHandler("setRest", Number(e.target.value))}
          value={item.setRest}
          className="w-[70px] text-sm bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 font-medium text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
        />
      }

      <input
        type="text"
        onChange={(e) => onChangeHandler("details", e.target.value)}
        value={item.details}
        className="flex-1 min-w-[150px] text-sm bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 font-medium text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex items-center gap-1 shrink-0 text-sm bg-slate-50 p-1.5 rounded-xl border border-slate-100">
        <div className="border border-slate-200 rounded-lg bg-white">
          <input
            type="number"
            onChange={(e) => onChangeCycleHandler({ min: Number(e.target.value), sec: item.cycle.sec })}
            value={item.cycle.min}
            className="w-9 text-center font-bold bg-white rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-xs font-bold text-slate-400">:</span>
          <input
            type="number"
            onChange={(e) => onChangeCycleHandler({ min: item.cycle.min, sec: Number(e.target.value) })}
            value={item.cycle.sec}
            className="w-9 text-center font-bold bg-white rounded-lg py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
