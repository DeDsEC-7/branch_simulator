import { configureStore } from "@reduxjs/toolkit";
import crmReducer from "./crmSlice";
import accountReducer from "./accountSlice"
import transactionReducer from "./transactionSlice";
const store = configureStore({
  reducer: {
    crm: crmReducer,
    account:accountReducer,
    transaction:transactionReducer
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {counter: CounterState}
export type AppDispatch = typeof store.dispatch;

export default store;