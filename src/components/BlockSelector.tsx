import { BLOCK_STYLES } from "../constants";
import { useAppDispatch } from "../store";
import { addBlock, addRestBlock } from "../store/menuSlice";

export default function BlockSelector() {
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col gap-3 mt-3">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
        ＋ ブロックを追加
      </div>
      <div className="flex flex-wrap gap-2">
        {BLOCK_STYLES.map((type) => (
          <button
            key={type.name}
            onClick={() => type.name === "Rest" ? dispatch(addRestBlock()) : dispatch(addBlock(type.name))}
            className={`${type.color} hover:opacity-90 active:scale-95 transition-all px-4 py-2 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5`}
          >
            <span>＋</span> {type.name}
          </button>
        ))}
      </div>
    </div>
  );
}
