import { useDispatch, useSelector } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { Broom } from "lucide-react"
import { clearCollection, clearToast } from "../redux/features/collectionSlice"

const CollectionPage = () => {
  const dispatch = useDispatch()
  const clearAll = () => {
    dispatch(clearCollection())
    dispatch(clearToast())
  }
  const collection = useSelector(state => state.collection.items)
  return (
    <div>
      <div className="flex justify-between items-center px-10 py-2">
        {(collection.length !== 0)?
        <h2 className="text-xl font-semibold">Your Collection</h2>:
        <h2 className="text-xl font-semibold">Empty Collection</h2>}
        <button
        onClick={() => {
          clearAll()
        }}
        ><Broom size={28} color="#e02626" strokeWidth={3} /></button>
      </div>
      <div className="flex gap-5 flex-wrap justify-start px-2 py-4">
        {collection.map((item,idx)=>{
          return <CollectionCard key={idx} item={item}/>
        })}
      </div>
    </div>
  )
}

export default CollectionPage

