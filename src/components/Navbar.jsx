import {Search , LibraryBig} from "lucide-react"
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="bg-gray-600 flex justify-between items-center px-6 py-3 ">
        <h1 className="font-bold text-xl">Pickly</h1>
        <div className="flex gap-10">
            <Link to={'/'} ><Search size={28} strokeWidth={3} /></Link>
            <Link to={'/collection'} ><LibraryBig size={28} strokeWidth={3} /></Link>
        </div>
    </div>
  )
}

export default Navbar