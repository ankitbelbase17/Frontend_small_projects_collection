import {createSlice , createSelector} from "@reduxjs/toolkit";

const Counterslice = createSlice({
  name : 'Counter',
  initialState: 0,
  reducers :{
    increment: (state ,action) =>{
       return state + 1;
    },
    decrement: (state ,action) =>{
      return state -1 ;
    }
  }
})
export const getItemsSelector = createSelector(state => state.coutincdec , state => state)
export const {decrement,increment} = Counterslice.actions;
export default Counterslice.reducer;