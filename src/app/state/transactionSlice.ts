import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TransactionRecord } from "../transaction/dtos/transaction.dtos";

interface TransactionState {
  fetchedList: TransactionRecord[];
  selected: TransactionRecord[]; 
  list: TransactionRecord[];
  loading: boolean;
  error:string|null;
   success:string|null;
}

const initialState: TransactionState = {
  fetchedList: [],
  selected: [],
  list: [],
  loading: false,
  error:null,
   success:null,
};

export const transactionSlice = createSlice({
  name: "transaction",
  initialState,
  reducers: {
    setTransaction: (state, action) => {
      state.list = action.payload;
      state.loading= false;
    },
    setSelected: (state, action) => {
      console.log(action.payload)
      state.selected = action.payload;
      state.loading= false;
    },
    setError: (state,action) => {
      state.error = action.payload;
    },
     setSuccess: (state,action) => {
      state.error = action.payload;
    },
     setLoading:(state,action)=>{
          state.loading = action.payload; 
      },
  
  },
});

export const { setTransaction, setLoading,setSuccess, setSelected,setError } =
  transactionSlice.actions;

export default transactionSlice.reducer;
