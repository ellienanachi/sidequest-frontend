import { Search, Filter } from 'lucide-react'

export default function SearchBar(){
    return(
        <div className="searchbar">
            <span className="search-btn"><Search size={16} /></span>
            <label className="search-field">
                <input placeholder="Look something up!" />
                <Filter size={14} />
            </label>
        </div>
    )
}