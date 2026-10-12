import { useAppSelector } from "../store";
import { menuSelector } from "../store/menuSlice";
import MenuBlock from "./MenuBlock";

export default function MenuList() {
  const { value: menu } = useAppSelector(menuSelector);

  return menu.length === 0 ? <></> : (
    <section className="space-y-1 bg-white p-3.5 rounded-2xl shadow-sm border border-slate-200/80 hover:border-slate-300 transition-all">
      {
        menu.map((item, index) => (
          <MenuBlock key={item.id} menu={item} isFirst={index === 0} isLast={index === menu.length - 1} index={index} />
        ))
      }
    </section>
  );
}
