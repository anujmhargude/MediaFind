import { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {
  const [tabs, setTabs] = useState(['photo','gif'])
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTab)
  return (
    <div className='flex gap-5 justify-center m-2'>
        {tabs.map((elem,idx)=>{
            return (
                <button
                className={`${activeTab == elem?'bg-gray-600':'bg-emerald-600'} px-4 py-1 rounded font-semibold active:scale-95 uppercase`}
                key={idx}
                onClick={()=>{
                    dispatch(setActiveTab(elem))
                }}>
                    {elem}
                </button>
            )
        })}
    </div>
  )
}

export default Tabs