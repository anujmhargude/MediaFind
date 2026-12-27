import { useEffect } from "react";
import { setLoading,setResults,setError } from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import { fetchGif, fetchPhotos } from "../api/mediaApi";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
    const dispatch = useDispatch()
    const {query,activeTab,loading,results,error} = useSelector((store)=>store.search)
    useEffect(()=>{
        if(!query) return;
        const getData = async ()=>{
            try{
                dispatch(setLoading(true));
                let data = [];
                if(activeTab == 'photo'){
                    let res = await fetchPhotos(query);
                    data = res.results.map((item)=>({
                        id:item.id,
                        title:item.alt_description,
                        type:'photo',
                        thumbnail:item.urls.thumb,
                        src:item.urls.full,
                        url:item.links.html,
                    }))
                }
                if(activeTab == 'gif'){
                    let res = await fetchGif(query)
                    data = res.data.map((item)=>({
                        id:item.id,
                        title:item.title,
                        type:'gif',
                        thumbnail:
                            item.images?.original_still?.url ||
                            item.images?.['480w_still']?.url ||
                            item.images?.preview_gif?.url,
                        src:
                            item.images?.original?.url ||
                            item.images?.fixed_height?.url,
                        url:item.embed_url
                    }))
                }
                dispatch(setResults(data));
                console.log(data);
            }
            catch(err){
                dispatch(setError(err.message))
            }
            finally{
                dispatch(setLoading(false));
            }
        }
        getData();
    },[query,activeTab])
    if(error) return <h1>Error</h1>
    if(loading) return <h1>Loading...</h1>
  return (
    <div className="flex gap-5 flex-wrap justify-center w-full min-h-screen py-4">
        {results.map((item,idx) => {
            return <ResultCard key={idx} item={item}/>
        })}
    </div>
  )
}

export default ResultGrid