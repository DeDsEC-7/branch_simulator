import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TransactionRecord } from "../transaction/dtos/transaction.dtos";

interface TransactionState {
  fetchedList: TransactionRecord[];
  selected: TransactionRecord[]; // always array
  list: TransactionRecord[];
  loading: boolean;
}

const initialState: TransactionState = {
  fetchedList: [
    {
      transactionId: "S100001", // system, 6-digit numeric part
      debitAccountNumber: 103300000004,
      creditAccountNumber: 102200000002, 
      type: "Deposit",
      amount: 5000,
      currency: "ETB",
      reference: "Initial deposit",
      status: "Completed",
      transactionDate: "2025-08-16T10:00:00Z",
      createdBy: "System",
    },
    {
      transactionId: "BB100002", // user, 6-digit numeric part
      debitAccountNumber: 103300000004,
      creditAccountNumber: 102200000002,  
      type: "Withdrawal",
      amount: 1200,
      currency: "USD",
      reference: "ATM withdrawal",
      status: "Completed",
      transactionDate: "2025-08-15T15:30:00Z",
      createdBy: "User123",
    },
    {
      transactionId: "S100003",
      debitAccountNumber: 103300000004,
      creditAccountNumber: 102200000002,  
      type: "Transfer",
      amount: 2500,
      currency: "ETB",
      reference: "Transfer to savings",
      status: "Pending",
      transactionDate: "2025-08-14T09:45:00Z",
      createdBy: "User456",
    },
    {
      transactionId: "BB100004",
      debitAccountNumber: 1019000000024,
      creditAccountNumber: 103300000004,  
      type: "Deposit",
      amount: 750,
      currency: "GBP",
      reference: "Utility bill",
      status: "Failed",
      transactionDate: "2025-08-13T12:20:00Z",
      createdBy: "User789",
    },
  ],
  selected: [],
  list: [],
  loading: false,
};

export const transactionSlice = createSlice({
  name: "transaction",
  initialState,
  reducers: {
    setTransaction: (state, action: PayloadAction<TransactionRecord>) => {
      // Ensure transactionId numeric part max 6 chars
      const tx = action.payload;
      if (tx.transactionId.length > 7) {
        tx.transactionId = tx.transactionId.slice(0, 7); // prefix + 6 digits
      }
      state.list.push(tx);
    },
    getTransactions: (state, action: { payload: number }) => {
      state.loading = true;
      console.log(action.payload)
      const accountNumber =
        typeof action.payload === "string"
          ? parseInt(action.payload)
          : action.payload;
      state.list = state.fetchedList.filter(
        (tx) => tx.debitAccountNumber === accountNumber ||
               tx.creditAccountNumber === accountNumber
      );
    },
    setLoading: (state) => {
      state.loading = !state.loading;
    },
    searchTransaction: (state, action: { payload: string }) => {
      const keyword = action.payload.toLowerCase().trim();
      if (keyword === "") {
        state.list = [];
      } else {
        state.list = state.fetchedList.filter(
          (tx) =>
            tx.transactionId.toLowerCase().includes(keyword) ||
            tx.creditAccountNumber.toString().includes(keyword) ||
            tx.debitAccountNumber.toString().includes(keyword) ||
            tx.type.toLowerCase().includes(keyword) ||
            tx.status.toLowerCase().includes(keyword) ||
            (tx.reference?.toLowerCase().includes(keyword) ?? false)
        );
      }
    },
  },
});

export const { setTransaction, getTransactions, setLoading, searchTransaction } =
  transactionSlice.actions;

export default transactionSlice.reducer;
