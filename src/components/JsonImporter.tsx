import type { ChangeEvent } from "react";
import { useAppDispatch } from "../store";
import { importMenu } from "../store/menuSlice";
import type { Menu } from "../types";

export default function JsonImporter() {
  const dispatch = useAppDispatch();

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const jsonText = event.target?.result as string;
      const parsedData = JSON.parse(jsonText) as { value: Menu[], totalMinutesDifference: number };

      dispatch(importMenu(parsedData));
    };

    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 space-y-4 flex flex-col">
      <p className="text-xs font-bold text-slate-400">JSONからインポート</p>
      <input
        type="file"
        accept=".json"
        onChange={changeHandler}
        className="text-sm text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
      />
    </section>
  );
}
