import { produce } from "immer";
import { ActionType } from "../action-types";
import { Action } from "../actions";
import { Cell } from "../cell";

interface CellState {
    loading: boolean;
    error: string | null;
    order: string[];
    data: {
        [key: string]: Cell;
    };
}

const initialState: CellState =  {
    loading: false,
    error: null,
    order: [],
    data: {},
}

const reducer = produce((state: CellState = initialState, action: Action) => {
    switch(action.type) {
        case ActionType.MOVE_CELL:
            const { direction } = action.payload;
            const index = state.order.findIndex(id => id === action.payload.id);
            const targetIndex = direction === 'up' ? index - 1 : index + 1;
            if(targetIndex < 0 || targetIndex > state.order.length - 1) return state;
            state.order[index] = state.order[targetIndex];
            state.order[targetIndex] = action.payload.id;
            return;
        case ActionType.DELETE_CELL:
            delete state.data[action.payload];
            state.order = state.order.filter(id => id !== action.payload);
            return;
        case ActionType.UPDATE_CELL:
            const { id, content } = action.payload;
            state.data[id].content = content;
            return;
        case ActionType.INSERT_CELL_AFTER:
            const cell: Cell = {
                id: randomId(),
                type: action.payload.type,
                content: action.payload.type === 'code' ? 'const a = 1;' : '',
            };
            const insertIndex = state.order.findIndex(id => id === action.payload.id);
            if(insertIndex < 0) {
                state.order.unshift(cell.id);
            } else {
                state.order.splice(insertIndex + 1, 0, cell.id);
            }
            state.data[cell.id] = cell;
            return;
        default:
            return;
    }
}, initialState);

const randomId = () => {
    return Math.random().toString(36).substring(2, 7);
}

export default reducer;