import { FaSearch, FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm, clearSearchTerm } from "../features/search/searchSlice";

export default function SearchBar() {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.search.searchTerm);

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

      <input
        type="text"
        value={searchTerm}
        placeholder="Search products..."
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        className="w-full rounded-md border border-gray-300 bg-[#fff7f5] py-2 pl-10 pr-10 outline-none transition focus:border-[#FB4B02]"
      />

      {searchTerm && (
        <button
          onClick={() => dispatch(clearSearchTerm())}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        >
          <FaTimes />
        </button>
      )}
    </div>
  );
}