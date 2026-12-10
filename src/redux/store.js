// redux/store.js
import { legacy_createStore as createStore, combineReducers } from "redux";
import tasksReducer from "./reducers";

const rootReducer = combineReducers({
  tasks: tasksReducer,
  // example: exampleReducer, (пример, что можно добавлять ещё редьюсеры)
});

const store = createStore(rootReducer);

export default store;
