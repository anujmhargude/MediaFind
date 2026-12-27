import { createSlice } from '@reduxjs/toolkit'

export const searchSlice = createSlice({
    name:'search',
    initialState:{
        query:'',
        activeTab:'photo',
        results:[],
        loading:false,
        error:null
    },
    reducers:{
        setQuery:(state,actions)=>{
            state.query = actions.payload
        },
        setActiveTab:(state,actions)=>{
            state.activeTab = actions.payload
        },
        setResults:(state,actions)=>{
            state.results = actions.payload
            state.loading = false
        },
        setLoading:(state,actions)=>{
            state.loading = actions.payload
            state.error = null
        },
        setError:(state,actions)=>{
            state.error = actions.payload
            state.loading = false
        },
        clearResults:(state)=>{
            state.results = []
        }
    }
})
export const {setQuery,setActiveTab,setLoading,setError,setResults,clearResults} = searchSlice.actions;
export default searchSlice.reducer;