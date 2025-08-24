import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'


export const fetchProducts = createAsyncThunk('cart/fetchProducts', async () => {
  const response = await fetch('https://dummyjson.com/carts') // replace with actual URL
  const data = await response.json()
  const ans1=data.carts.map((items,i)=>items.products.map((item1)=>item1))
  return ans1;
  
})

const initialState = {
  carts: [],
  allItem: [],
  isLoading: false, // for tracking loading state
  error: null,
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addtoCart:(state,action)=>{

    const isExist=state.carts.find((item)=> item.id===action.payload.id);

      if(isExist){
        isExist.quantities+=1;
      }
      else{
          state.carts.push({...action.payload,quantities:1})
      }  
      
    },

    removeFromCart:(state,action)=>{
        state.carts=state.carts.filter((item)=>item.id!==action.payload)
    },
    decrementQty:(state,action)=>{
       const exist=state.carts.find((item)=> item.id===action.payload) 
       if(exist.quantities>1){
        exist.quantities-=1;
       }
    },
    incrementQty:(state,action)=>{
      const exist=state.carts.find((item)=> item.id===action.payload) 
       
      exist.quantities+=1;
   

    }
    
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false
        state.allItem = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export default cartSlice.reducer

export const {addtoCart,removeFromCart,incrementQty,decrementQty} = cartSlice.actions