import { createStore, applyMiddleware, AnyAction } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import rootReducer, { RootState } from "../reducers";
import { thunk, ThunkDispatch } from "redux-thunk";
import { TodosAction } from "@/reducers/todosReducer";

const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer<RootState, TodosAction>(
  persistConfig,
  rootReducer
);

export const store = createStore(persistedReducer, applyMiddleware(thunk));

export const persistor = persistStore(store);

export type AppDispatch = ThunkDispatch<RootState, unknown, AnyAction>;
