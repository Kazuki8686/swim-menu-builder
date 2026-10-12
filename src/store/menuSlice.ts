import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { EditItemField, MenuType, Menu, Cycle, Difference } from "../types";
import type { RootState } from ".";
import { CourceNameList } from "../constants";

const initialState: { value: Menu[], cources: string[] } = {
  value: [],
  cources: ["A", "B", "C"],
};

// Slice
export const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    // Menu
    importMenu: (_, action: PayloadAction<{ value: Menu[], cources: string[] }>) => {
      return action.payload;
    },

    // Cource
    addCource: (state) => {
      if (state.cources.length < 5) {
        state.cources = [...state.cources, CourceNameList[state.cources.length]];
      }
    },
    deleteCource: (state) => {
      if (state.cources.length > 1) {
        state.cources.pop();
      }
    },

    // Block
    addBlock: (state, action: PayloadAction<MenuType>) => {
      const type = action.payload;
      state.value = [...state.value, {
        id: Date.now().toString(),
        type: type,
        items: state.cources.map((c) => ({
          cource: c,
          distance: 0,
          count: type === "Rest" ? 1 : 0,
          sets: type === "Rest" ? 1 : 0,
          details: "",
          cycle: { min: 0, sec: 0 },
          setRest: 0,
        })),
        difference: "Same",
      }];
    },
    removeBlock: (state, action: PayloadAction<string>) => {
      state.value = state.value.filter(i => i.id !== action.payload);
    },
    moveBlock: (state, action: PayloadAction<{ index: number, direction: number }>) => {
      const { index, direction } = action.payload;
      if (index + direction >= 0 && index + direction < state.value.length) {
        [state.value[index], state.value[index + direction]] = [state.value[index + direction], state.value[index]];
      }
    },

    // Item
    editItem: (state, action: PayloadAction<{ blockId: string, cource: string, field: EditItemField; value: number | string }>) => {
      const { blockId, cource, field, value } = action.payload;
      const block = state.value.find(t => t.id === blockId);
      if (!block) return;
      if (block.difference === "Same" || block.difference === "Cycle") {
        block.items.map(i => {
          (i[field] as number | string) = value;
        });
        return;
      }

      const target = block.items.find(i => i.cource === cource);
      if (target) {
        (target[field] as number | string) = value;
      }
    },

    // Difference
    editDifference: (state, action: PayloadAction<{ blockId: string; difference: Difference }>) => {
      const { blockId, difference } = action.payload;
      const target = state.value.find(t => t.id === blockId);
      if (target) {
        target.difference = difference;

        const item = target.items[0];
        target.items = state.cources.map(c => ({ ...item, cource: c }));
      }
    },

    // Cycle
    editCycle: (state, action: PayloadAction<{ blockId: string; cource: string; cycle: Cycle }>) => {
      const { blockId, cource, cycle } = action.payload;
      const block = state.value.find(t => t.id === blockId)
      if (!block) return;
      if (block.difference === "Same") {
        block.items.map(i => {
          i.cycle = cycle;
        })
        return;
      }
      const target = block.items.find(i => i.cource === cource);
      if (target) {
        target.cycle = cycle;
      }
    },
  },
});

export const {
  importMenu,

  addCource,
  deleteCource,

  addBlock,
  removeBlock,
  moveBlock,

  editDifference,

  editItem,

  editCycle,
} = menuSlice.actions;
export default menuSlice.reducer;

// Selector
export const menuSelector = (state: RootState) => state.menu;

export const totalDistanceSelector = (state: RootState) => {
  if (state.menu.cources.length <= 0) {
    return 0;
  }

  let totalDistance: number = 0;
  state.menu.value.forEach(m => {
    const { distance, count, sets } = m.items[0];
    totalDistance += distance * count * sets;
  })

  return totalDistance;
};

export const totalMinutesSelector = (state: RootState) => {
  if (state.menu.cources.length <= 0) {
    return 0;
  }

  let totalMinutes = 0;
  let totalSeconds = 0;

  state.menu.value.forEach(m => {
    const { count, sets, cycle, setRest } = m.items[0];

    totalMinutes += cycle.min * count * sets + setRest * (sets - 1);
    totalSeconds += cycle.sec * count * sets;
  });

  return Math.floor(totalMinutes + (totalSeconds / 60));
}

