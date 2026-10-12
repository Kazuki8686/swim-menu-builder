export type MenuType = "Up" | "Drill" | "Kick" | "Pull" | "Swim" | "Dive" | "Down" | "Rest";
export type EditItemField = "distance" | "count" | "sets" | "details";

export interface BlockStyles {
  name: MenuType;
  color: string;
}

export interface Cycle {
  min: number;
  sec: number;
}

export interface MenuItem {
  id: string;
  distance: number;
  count: number;
  sets: number;
  details: string;
  cycles: Cycle[];
}

export interface Menu {
  id: string;
  type: MenuType;
  items: MenuItem[];
}

