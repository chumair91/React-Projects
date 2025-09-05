import { CiSearch } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import { FaCirclePlus } from "react-icons/fa6";



const SearchBox = ({ onOpen, filterContacts }) => {
    return (
        <div className="flex gap-2">
            <div className="flex relative items-center flex-grow" >
                {/* <FaSearch className="absolute text-3xl ml-1 text-white"/> */}
                < CiSearch className="absolute  text-3xl ml-1 text-white" />
                <input onChange={(e)=>filterContacts(e)} type="text" className="h-10 flex-grow rounded-md border border-white bg-transparent pl-9 text-white hover:border hover:border-white " />

            </div >

            <FaCirclePlus onClick={onOpen} className="text-5xl text-white cursor-pointer " />

        </div >

    )
}

export default SearchBox;