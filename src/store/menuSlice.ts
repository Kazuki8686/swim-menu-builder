import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { EditItemField, MenuType, Menu, Cycle } from "../types";
import type { RootState } from ".";
import { padRightWidth } from "../utils/string";

const initialState: { value: Menu[]; totalMinutesDifference: number } = {
  value: [],
  totalMinutesDifference: 0,
};

// Slice
export const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    // Menu
    importMenu: (_, action: PayloadAction<{ value: Menu[]; totalMinutesDifference: number }>) => {
      return action.payload;
    },

    // Block
    addBlock: (state, action: PayloadAction<MenuType>) => {
      state.value = [...state.value, {
        id: Date.now().toString(),
        type: action.payload,
        items: [],
      }];
    },
    addRestBlock: (state) => {
      state.value = [...state.value, {
        id: Date.now().toString(),
        type: "Rest",
        items: [{ id: Date.now().toString(), distance: 0, count: 1, sets: 1, details: "", cycles: [{ min: 0, sec: 0 }] }],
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
    addItem: (state, action: PayloadAction<string>) => {
      const block = state.value.find(i => i.id === action.payload);
      if (block) {
        block.items = [...block.items, {
          id: Date.now().toString(),
          distance: 0, count: 0, sets: 0, details: "", cycles: [{ min: 0, sec: 0 }],
        }];
      }
    },
    removeItem: (state, action: PayloadAction<{ blockId: string; itemId: string }>) => {
      const { blockId, itemId } = action.payload;
      const block = state.value.find(i => i.id === blockId) || { id: "", type: "Rest", items: [] };
      const item = block.items.find(i => i.id === itemId);
      if (item) {
        block.items = block.items.filter(i => i.id !== itemId);
      }
    },
    editItem: (state, action: PayloadAction<{ blockId: string; itemId: string; field: EditItemField; value: number | string }>) => {
      const { blockId, itemId, field, value } = action.payload;
      const block = state.value.find(i => i.id === blockId) || { id: "", type: "Rest", items: [] };
      const item = block.items.find(i => i.id === itemId);
      if (item) {
        (item[field] as number | string) = value;
      }
    },

    // Cycle
    addCycle: (state, action: PayloadAction<{ blockId: string; itemId: string }>) => {
      const { blockId, itemId } = action.payload;
      const block = state.value.find(i => i.id === blockId) || { id: "", type: "Rest", items: [] };
      const item = block.items.find(i => i.id === itemId);
      if (item) {
        item.cycles = [...item.cycles, { min: 0, sec: 0 }];
      }
    },
    removeCycle: (state, action: PayloadAction<{ blockId: string, itemId: string; }>) => {
      const { blockId, itemId } = action.payload;
      const block = state.value.find(i => i.id === blockId) || { id: "", type: "Rest", items: [] };
      const item = block.items.find(i => i.id === itemId);
      if (item && item.cycles.length - 1 !== 0) {
        item.cycles.splice(item.cycles.length - 1, 1);
      }
    },
    editCycle: (state, action: PayloadAction<{ blockId: string; itemId: string; index: number; cycle: Cycle }>) => {
      const { blockId, itemId, index, cycle } = action.payload;
      const block = state.value.find(i => i.id === blockId) || { id: "", type: "Rest", items: [] };
      const item = block.items.find(i => i.id === itemId);
      if (item) {
        item.cycles[index] = cycle;
      }
    },

    addTotalMinutesDifference: (state, action: PayloadAction<number>) => {
      state.totalMinutesDifference = action.payload;
    },
  },
});

export const {
  importMenu,

  addBlock,
  addRestBlock,
  removeBlock,
  moveBlock,

  addItem,
  removeItem,
  editItem,

  addCycle,
  removeCycle,
  editCycle,

  addTotalMinutesDifference,
} = menuSlice.actions;
export default menuSlice.reducer;

// Selector
export const menuSelector = (state: RootState) => state.menu;

export const totalDistanceSelector = (state: RootState) => {
  let totalDistance: number = 0;
  state.menu.value.forEach(m => {
    m.items.forEach(i => {
      totalDistance += i.distance * i.count * i.sets;
    });
  });

  return totalDistance;
};

export const totalMinutesSelector = (state: RootState) => {
  let totalMinutes: number = 0;
  let totalSeconds: number = 0;
  state.menu.value.forEach(m => {
    m.items.forEach(i => {
      totalMinutes += i.cycles[0].min * i.count * i.sets;
      totalSeconds += i.cycles[0].sec * i.count * i.sets;
    });
  });
  totalMinutes += state.menu.totalMinutesDifference

  return Math.floor(totalMinutes + (totalSeconds / 60));
}

export const FormattedTextSelector = (state: RootState) => {
  const menu = state.menu.value;
  const totalDistance = totalDistanceSelector(state);
  const totalMinutes = totalMinutesSelector(state);

  const menuStr = menu.map(m => {
    if (m.type === "Rest") return `[Rest ${m.items[0].cycles[0].min}:00]`;

    const blockStr = m.items.map(i => {
      const cyclesStr = i.cycles.map(c => {
        const minStr = String(c.min).padStart(2, "0");
        const secStr = String(c.sec).padStart(2, "0");
        return `${minStr}:${secStr}`;
      }).join(" / ");
      const distanceStr = String(`${i.distance}×${i.count}×${i.sets}`).padEnd(15, "  ");
      const detailStr = padRightWidth(i.details === "" ? "-" : i.details, 30);

      return `  ${distanceStr} : ${detailStr}  [ ${cyclesStr} ]`;
    }).join("\n");

    return `${m.type}\n${blockStr}`;
  }).join("\n");

  return `${menuStr}\n${"-".repeat(62)}\n総距離:${totalDistance}m  予定時間:${totalMinutes}分`;
};

