import { createSlice } from "@reduxjs/toolkit";
import { CRMRecord } from "../crm/dtos/crm.dtos";

interface CrmState {
  fetchedList: CRMRecord[];
  selected: CRMRecord | null;
  list: CRMRecord[] ;
  loading:boolean
}

const initialState: CrmState = {
  fetchedList: [
    {
    id:245462,
    firstName: 'Kebede',
    middleName: 'Alemu',
    lastName: 'Tesfaye',
    gender: 'Male',
    dob: '1990-01-15',
    nationality: 'Ethiopian',
    maritalStatus: 'Single',
    occupation: 'Software Engineer',
    idNumber: '1234567890123',
    phone: '+251912345678',
    email: 'kebede.alemu@example.com',
    accountType: 'Savings',
    kycLevel: 'High',
    riskCategory: 'Low',
    customerSince: '2020-03-20',
    remarks: 'Verified customer',
    status:'verified'
  },
  {
    id:132485,
    firstName: 'Alemu',
    middleName: 'Bekele',
    lastName: 'Hanna',
    gender: 'Male',
    dob: '1985-07-22',
    nationality: 'Ethiopian',
    maritalStatus: 'Married',
    occupation: 'Accountant',
    idNumber: '6543219876543',
    phone: '+251911234567',
    email: 'alemu.bekele@example.com',
    accountType: 'Current',
    kycLevel: 'Medium',
    riskCategory: 'Medium',
    customerSince: '2019-05-10',
    remarks: 'Pending documents',
    status:'saved'
  },
  {
    id:115244,
    firstName: 'Selam',
    middleName: 'Tesfaye',
    lastName: 'Abebe',
    gender: 'Female',
    dob: '1992-11-05',
    nationality: 'Ethiopian',
    maritalStatus: 'Single',
    occupation: 'Teacher',
    idNumber: '7890123456789',
    phone: '+251910987654',
    email: 'selam.tesfaye@example.com',
    accountType: 'Savings',
    kycLevel: 'Low',
    riskCategory: 'High',
    customerSince: '2021-01-12',
    remarks: 'Rejected KYC',
    status:'verified'
  },
  {
    id:354112,
    firstName: 'Mulugeta',
    middleName: 'Abebe',
    lastName: 'Kassa',
    gender: 'Male',
    dob: '1988-04-30',
    nationality: 'Ethiopian',
    maritalStatus: 'Married',
    occupation: 'Businessman',
    idNumber: '2109876543210',
    phone: '+251913456789',
    email: 'mulugeta.abebe@example.com',
    accountType: 'Current',
    kycLevel: 'High',
    riskCategory: 'Low',
    customerSince: '2018-09-18',
    remarks: 'Verified customer',
    status:'rejected'
  },
  {
    id:485552,
    firstName: 'Hanna',
    middleName: 'Kassa',
    lastName: 'Bekele',
    gender: 'Female',
    dob: '1995-02-17',
    nationality: 'Ethiopian',
    maritalStatus: 'Single',
    occupation: 'Nurse',
    idNumber: '3456789012345',
    phone: '+251914567890',
    email: 'hanna.kassa@example.com',
    accountType: 'Savings',
    kycLevel: 'Medium',
    riskCategory: 'Medium',
    customerSince: '2022-06-05',
    remarks: 'Pending approval',
    status:'verified'
  }
  ],
  selected: null,
  list:[],
  loading:false
};

export const crmSlice = createSlice({
  name: "crm",
  initialState,
  reducers: {
    setCrm: (state,action) => {
     state.list.push(action.payload);
    },
    findByID: (state, action: { payload: number | string }) => {
    const id = typeof action.payload === 'string' ? parseInt(action.payload) : action.payload;
    state.selected = state.fetchedList.find(item => item.id === id) || null;
    },
    setLoading:(state)=>{
      state.loading = !state.loading; 
    },
    searchCif: (state, action: { payload: string }) => {
    state.loading = true;
      const keyword = action.payload.toLowerCase().trim();
      if(keyword === ''){
        state.list = [];
      }else{
         state.list = state.fetchedList.filter(item =>
        item.firstName.toLowerCase().includes(keyword) ||
        item.middleName.toLowerCase().includes(keyword) ||
        item.lastName.toLowerCase().includes(keyword) ||
        item.phone.includes(keyword) ||
        item.id.toString().includes(keyword.toString())
      );
      }
     
       
    }

  },
});

export const { setCrm,findByID,searchCif,setLoading} = crmSlice.actions;

export default crmSlice.reducer;