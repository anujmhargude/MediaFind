import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
    const [text, setText] = useState('')
    const dispatch = useDispatch();

    const submitHandler = (e) =>{
        e.preventDefault()
        console.log(text);
        dispatch(setQuery(text));
        setText('')

    }
    
  return (
    <div className='w-full bg-gray-950 text-white'>
        <form 
        className='py-2 px-4 flex gap-5' 
        onSubmit={(e)=>{
            submitHandler(e);
        }}>
            <input 
            className='px-4 py-2 w-full border-2 outline-none rounded text-lg '
            value={text}
            onChange={(e)=>{
                setText(e.target.value)
            }}
            type="text" 
            placeholder='Search Anything..'
            required/>
            <button
            className='bg-blue-600 px-4 py-2 outline-none rounded text-lg '>
                Search
            </button>
        </form>
    </div>
  )
}

export default SearchBar