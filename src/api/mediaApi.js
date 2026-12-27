import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const GIF_KEY = import.meta.env.VITE_GIF_KEY;

export async function fetchPhotos(qry,page=1,per_page=20) {
    let res = await axios.get('https://api.unsplash.com/search/photos' ,{
        params:{query:qry,page,per_page},
        headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
    })
    return res.data;
}

export async function  fetchGif(qry) {
    let res = await axios.get('https://api.giphy.com/v1/gifs/search' ,{
        params: {
                api_key: GIF_KEY,
                q: qry,
                limit: 20
            }
    })
    return res.data;
}