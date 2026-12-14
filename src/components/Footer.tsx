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
      <div className="flex flex-col px-2 sm:px-8 md:px-[100px] text-xs sm:text-sm w-full overflow-x-auto">
        {sorted.map(l => (
          <div className=" flex flex-col gap-2">
            <span>{l[0].type}</span>
            {l.map(m => {
              if (m.type === "Rest") return <span className="ms-4">{`[Rest ${m.items[0].cycle.min}']`}</span>;
              switch (m.difference) {
                case "Same":
                  return <div className="ms-[80px] ps-[30px] w-full flex">
                    <span className="w-[100px]">{`${m.items[0].distance}×${m.items[0].count}×${m.items[0].sets}`}</span>
                    <span>{m.items[0].details} {m.items[0].sets > 1 && `(セット間 : ${m.items[0].setRest}')`}</span>
                    <span className="ms-auto w-[180px]">{`[${String(m.items[0].cycle.min).padStart(2, "0")}:${String(m.items[0].cycle.sec).padStart(2, "0")}]`}</span>
                  </div>
                case "Cycle":
                  return <div className="ms-[80px] ps-[30px] w-full flex">
                    <span className="w-[100px]">{`${m.items[0].distance}×${m.items[0].count}×${m.items[0].sets}`}</span>
                    <span>{m.items[0].details} {m.items[0].sets > 1 && `(セット間 : ${m.items[0].setRest}')`}</span>
                    <span className="ms-auto w-[180px]">{`[${m.items.map(i => `${String(i.cycle.min).padStart(2, "0")}:${String(i.cycle.sec).padStart(2, "0")}`).join(" / ")}]`}</span>
                  </div>
                case "All":
                  return <div className="ms-[80px] w-full">
                    {m.items.map(i => (
                      <div className="w-full flex">
                        <span className="w-[30px]">{i.cource} : </span>
                        <span className="w-[100px]">{`${i.distance}×${i.count}×${i.sets}`}</span>
                        <span>{i.details} {i.sets > 1 && `(セット間 : ${i.setRest}')`}</span>
                        <span className="ms-auto w-[180px]">{`[${String(i.cycle.min).padStart(2, "0")}:${String(i.cycle.sec).padStart(2, "0")}]`}</span>
                      </div>
                    ))}
                  </div>
              }
            })}
          </div>
        ))}
        <hr className="border-slate-700 my-4" />
        <div className="ms-[80px] ps-[30px] w-full flex">
          <span>{totalDistance}m</span>
          <span className="ms-auto w-[180px]">{totalMinutes}分</span>
        </div>
      </div>
    </footer >
  );
}
