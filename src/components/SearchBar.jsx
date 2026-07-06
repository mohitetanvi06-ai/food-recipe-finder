import { FaSearch } from "react-icons/fa";

function SearchBar({

search,

setSearch

}){

return(

<div className="container my-4">

<div className="input-group">

<input

type="text"

className="form-control"

placeholder="Search recipes..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

<span className="input-group-text">

<FaSearch/>

</span>

</div>

</div>

)

}

export default SearchBar;