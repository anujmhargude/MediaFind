import { ImageOff, Trash } from "lucide-react";
import { useDispatch } from "react-redux";
import { removeCollection, removeToast } from "../redux/features/collectionSlice";

const CollectionCard = ({item}) => {
    const dispatch = useDispatch()
    const remove = (item) =>{
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }
  return (
    <div className="relative overflow-hidden bg-black w-[18vw] h-[18vw] rounded-2xl">
      <a href={item.url}>
        <img className="w-full h-full content-center" src={item.src} alt={item.title} />
      </a>
      <div className="w-full h-[30%] px-3 py-1 absolute bottom-0 bg-linear-to-b from-transparent to-black flex gap-2 items-center justify-between">
        <h2 className="text-white text-xs text-wrap font-semibold">{item.title}</h2>
        <button 
        onClick={()=>{
            remove(item);
        }}>
            <Trash size={28} strokeWidth={3} className="active:scale-95" />
        </button>
      </div>
    </div>
  )
}

export default CollectionCard