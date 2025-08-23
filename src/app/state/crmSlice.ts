import { createSlice } from "@reduxjs/toolkit";
import { CRMLiteRecord,CRMRecord} from "../crm/dtos/crm.dtos";

interface CrmState {
  fetchedList: CRMLiteRecord[];
  selected: CRMLiteRecord | null;
  update: CRMRecord | null;
  list: CRMLiteRecord[] ;
  loading:boolean,
  error:string|null;
}

const initialState: CrmState = {
  fetchedList: [

  ],
  update: null,
  selected: null,
  list:[],
  loading:false,
  error:null
};

export const crmSlice = createSlice({
  name: "crm",
  initialState,
  reducers: {
    setCrm: (state,action) => {
     state.list = action.payload; 
     state.loading = false;
    },
    setSelected: (state,action) => {
     state.selected = action.payload; 
     state.loading = false;
    },
    setLoading:(state,action)=>{
      state.loading = action.payload; 
    },
    setError:(state,action)=>{
       state.error = action.payload;
       state.loading = false;
    },
  },
});

export const { setCrm,setError,setLoading,setSelected} = crmSlice.actions;

export default crmSlice.reducer;