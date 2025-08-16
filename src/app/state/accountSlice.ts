import { AccountRecord } from "./../account/dtos/account.dtos";
import { createSlice } from "@reduxjs/toolkit";

interface AccountState {
  fetchedList: AccountRecord[];
  selected: AccountRecord | null;
  list: AccountRecord[];
  loading: boolean;
}

const initialState: AccountState = {
  fetchedList: [
    {
      accountNumber: 101200000001, // Branch 101, Savings
      cifId: 245462,
      accountType: "Savings",
      kycLevel: "High",
      riskCategory: "Low",
      customerSince: "2020-03-20",
      balance: 15000.75,
      currency: "ETB",
      status: "Active",
      remarks: "Primary savings account",
    },
    {
      accountNumber: 101300000002, // Branch 101, Current
      cifId: 132485,
      accountType: "Current",
      kycLevel: "Medium",
      riskCategory: "Medium",
      customerSince: "2019-05-10",
      balance: 8200.5,
      currency: "USD",
      status: "Active",
      remarks: "Salary account",
    },
    {
      accountNumber: 102200000003, // Branch 102, Savings
      cifId: 115244,
      accountType: "Savings",
      kycLevel: "Low",
      riskCategory: "High",
      customerSince: "2021-01-12",
      balance: 2500.0,
      currency: "ETB",
      status: "Dormant",
      remarks: "Dormant due to inactivity",
    },
    {
      accountNumber: 103300000004, // Branch 103, Current
      cifId: 354112,
      accountType: "Current",
      kycLevel: "High",
      riskCategory: "Low",
      customerSince: "2018-09-18",
      balance: 120000.0,
      currency: "GBP",
      status: "Frozen",
      remarks: "Frozen due to suspicious activity",
    },
    {
      accountNumber: 104200000005, // Branch 104, Savings
      cifId: 485552,
      accountType: "Savings",
      kycLevel: "Medium",
      riskCategory: "Medium",
      customerSince: "2022-06-05",
      balance: 5600.0,
      currency: "ETB",
      status: "Closed",
      remarks: "Newly opened account",
    },
  ],
  selected: null,
  list: [],
  loading: false,
};

export const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    setAccount: (state, action) => {
      state.list.push(action.payload);
    },
    findByID: (state, action: { payload: number | string }) => {
      const id =
        typeof action.payload === "string"
          ? parseInt(action.payload)
          : action.payload;
      state.selected =
        state.fetchedList.find(
          (item) => item.accountNumber === id
        ) || null;
    },
    setLoading: (state) => {
      state.loading = !state.loading;
    },
    searchAccount: (state, action: { payload: string }) => {
      state.loading = true;
      const keyword = action.payload.toLowerCase().trim();
      if (keyword === "") {
        state.list = [];
      } else {
        state.list = state.fetchedList.filter(
          (item) =>
            item.accountNumber.toString().includes(keyword) ||
            item.cifId.toString().includes(keyword) ||
            item.accountType.toLowerCase().includes(keyword) ||
            item.status.toLowerCase().includes(keyword) ||
            (item.remarks?.toLowerCase().includes(keyword) ?? false)
        );
      }
    },
  },
});

export const { setAccount, findByID, searchAccount, setLoading } =
  accountSlice.actions;

export default accountSlice.reducer;
