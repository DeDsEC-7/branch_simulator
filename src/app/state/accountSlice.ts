import { AccountRecord } from "./../account/dtos/account.dtos";
import { createSlice } from "@reduxjs/toolkit";

interface AccountState {
  fetchedList: AccountRecord[];
  selected: AccountRecord | null;
  list: AccountRecord[];
  loading: boolean;
  error:string|null;
}

const initialState: AccountState = {
  fetchedList: [
  ],
  selected: null,
  list: [],
  loading: false,
  error:null
};

export const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    setAccount: (state, action) => {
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
     setLoading:(state,action)=>{
          state.loading = action.payload; 
      },
  
  },
});

export const { setAccount, setError, setSelected, setLoading} =
  accountSlice.actions;

export default accountSlice.reducer;
