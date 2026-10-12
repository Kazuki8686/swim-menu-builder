export type MenuType = "Up" | "Drill" | "Kick" | "Pull" | "Swim" | "Dive" | "Down" | "Rest";
export type EditItemField = "distance" | "count" | "sets" | "details" | "setRest";
export type Difference = "Same" | "Cycle" | "All";

export interface BlockStyles {
  name: MenuType;
  color: string;
}

export interface Cycle {
  min: number;
  sec: number;
}

export interface MenuItem {
  cource: string;
  distance: number;
  count: number;
  sets: number;
  details: string;
  cycle: Cycle;
  setRest: number;
}

export interface Menu {
  id: string;
  type: MenuType;
  items: MenuItem[];
  difference: Difference;
}

