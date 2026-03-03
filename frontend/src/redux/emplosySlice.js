import { createSlice } from "@reduxjs/toolkit";

const employSlice = createSlice({
    name: "employ",
    initialState:{
        list:[]
    },
    reducers:{
        setEmploys:(state,action)=>{
            state.list = action.payload  // to update full list
        },
        addEmploys:(state,action)=>{    // when new employ comes
            state.list.push(action.payload)
        },
        removeEmploys:(state,action)=>{
            state.list = state.list.filter(emp => emp.id !== action.payload.id)
        },
        updateEmploys: (state,action)=>{
            state.list = state.list.map(emp=>emp._id===action.payload._id?action.payload:emp)
        }
        //emp->> old data
        //action.payload->> new Data
        //if id found new data goes else old data goes
    }
})

export const{setEmploys,addEmploys,removeEmploys,updateEmploys} = employSlice.actions
export default employSlice.reducer