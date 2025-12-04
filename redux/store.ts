// store.ts
import { createStore, applyMiddleware, Store } from 'redux';
import { persistStore, persistReducer, Persistor } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // Uses localStorage
import thunk from 'redux-thunk';
import rootReducer from './reducers'; // We'll create this next

const persistConfig = {
  key: 'root',
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store: Store = createStore(persistedReducer, applyMiddleware(thunk));
export const persistor: Persistor = persistStore(store);