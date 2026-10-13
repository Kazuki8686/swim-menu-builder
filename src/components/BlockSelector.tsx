import { BLOCK_STYLES } from "../constants";
import { useAppDispatch } from "../store";
import { addBlock } from "../store/menuSlice";

export default function BlockSelector() {
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">追加</span>
      <div className="flex flex-wrap gap-1.5">
        {BLOCK_STYLES.map((type) => (
          <button
            key={type.name}
            onClick={() => dispatch(addBlock(type.name))}
            className={`${type.color} hover:opacity-90 active:scale-95 transition-all px-3 py-2 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1`}
          >
            <span>＋</span> {type.name}
          </button>
        ))}
      </div>
    </div>
  );
}
