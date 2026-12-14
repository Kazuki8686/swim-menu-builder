import { useAppSelector } from "../store";
import { menuSelector, totalDistanceSelector, totalMinutesSelector } from "../store/menuSlice";
import type { Menu } from "../types";

const sortMenu = (menu: Menu[]): Menu[][] => {
  let i = 0;
  let list: Menu[][] = [];
  while (i <= menu.length - 1) {
    let section = [menu[i]];
    for (let n = i + 1; n < menu.length; n++) {
      if (menu[n].type !== menu[i].type && menu[n].type !== "Rest") {
        break;
      }
      section = [...section, menu[n]];
    }
    list = [...list, section];
    i += section.length;
  }
  return list;
};

export default function Footer() {
  const { value: menu } = useAppSelector(menuSelector);
  const sorted = sortMenu(menu);
  const totalDistance = useAppSelector(totalDistanceSelector);
  const totalMinutes = useAppSelector(totalMinutesSelector);

  return (
    <footer className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 space-y-4 flex flex-col mb-[100px]">
      <p className="font-bold text-slate-400 text-xs">プレービュー</p>
      <div className="flex flex-col px-1 sm:px-8 md:px-[100px] text-xs sm:text-sm w-full">
        {sorted.map((l, idx) => (
          <div key={idx} className="flex flex-col gap-1.5 mb-2">
            <span className="font-bold text-slate-700">{l[0].type}</span>
            {l.map(m => {
              if (m.type === "Rest") return <span key={m.id} className="ms-3 sm:ms-4">{`[Rest ${m.items[0].cycle.min}']`}</span>;;
              switch (m.difference) {
                case "Same":
                  return <div key={m.id} className="ms-3 sm:ms-12 md:ms-[80px] sm:ps-[30px] flex items-baseline gap-2">
                    <span className="w-[72px] sm:w-[100px] shrink-0">{`${m.items[0].distance}×${m.items[0].count}×${m.items[0].sets}`}</span>
                    <span className="flex-1 min-w-0 break-words">{m.items[0].details} {m.items[0].sets > 1 && `(セット間 : ${m.items[0].setRest}')`}</span>
                    <span className="ms-auto shrink-0 sm:w-[180px] text-right sm:text-left font-mono">{`[${String(m.items[0].cycle.min).padStart(2, "0")}:${String(m.items[0].cycle.sec).padStart(2, "0")}]`}</span>
                  </div>
                case "Cycle":
                  return <div key={m.id} className="ms-3 sm:ms-12 md:ms-[80px] sm:ps-[30px] flex items-baseline gap-2">
                    <span className="w-[72px] sm:w-[100px] shrink-0">{`${m.items[0].distance}×${m.items[0].count}×${m.items[0].sets}`}</span>
                    <span className="flex-1 min-w-0 break-words">{m.items[0].details} {m.items[0].sets > 1 && `(セット間 : ${m.items[0].setRest}')`}</span>
                    <span className="ms-auto shrink-0 sm:w-[180px] text-right sm:text-left font-mono">{`[${m.items.map(i => `${String(i.cycle.min).padStart(2, "0")}:${String(i.cycle.sec).padStart(2, "0")}`).join(" / ")}]`}</span>
                  </div>
                case "All":
                  return <div key={m.id} className="ms-3 sm:ms-12 md:ms-[80px] flex flex-col gap-1">
                    {m.items.map(i => (
                      <div key={i.cource} className="flex items-baseline gap-1.5 sm:gap-2">
                        <span className="w-[24px] sm:w-[30px] shrink-0">{i.cource} : </span>
                        <span className="w-[72px] sm:w-[100px] shrink-0">{`${i.distance}×${i.count}×${i.sets}`}</span>
                        <span className="flex-1 min-w-0 break-words">{i.details} {i.sets > 1 && `(セット間 : ${i.setRest}')`}</span>
                        <span className="ms-auto shrink-0 sm:w-[180px] text-right sm:text-left font-mono">{`[${String(i.cycle.min).padStart(2, "0")}:${String(i.cycle.sec).padStart(2, "0")}]`}</span>
                      </div>
                    ))}
                  </div>
              }
            })}
          </div>
        ))}
        <hr className="border-slate-700 my-4" />
        <div className="ms-3 sm:ms-12 md:ms-[80px] sm:ps-[30px] flex items-center">
          <span>{totalDistance}m</span>
          <span className="ms-auto sm:w-[180px] text-right sm:text-left">{totalMinutes}分</span>
        </div>
      </div>
    </footer >
  );
}
