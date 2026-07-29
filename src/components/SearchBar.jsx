// import { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import { FaSearch } from "react-icons/fa";
// import { FaTimes } from "react-icons/fa";
// import useProducts from "../hooks/useProducts";

// export default function SearchBar() {
//   const { products } = useProducts();

//   const [search, setSearch] = useState("");
//   const [show, setShow] = useState(false);

//   const searchRef = useRef(null);

//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (searchRef.current && !searchRef.current.contains(e.target)) {
//         setShow(false);
//       }
//     }

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const filteredProducts = products
//     .filter((product) => {
//       const keyword = search.toLowerCase();

//       return (
//         product.title.toLowerCase().includes(keyword) ||
//         product.brand?.toLowerCase().includes(keyword) ||
//         product.category.toLowerCase().includes(keyword)
//       );
//     })
//     .slice(0, 6);

//   return (
//     <div ref={searchRef} className="relative w-full">
//       {/* Search Box */}
//       <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

//       <input
//         type="text"
//         value={search}
//         placeholder="Search products..."
//         onFocus={() => setShow(true)}
//         onChange={(e) => {
//           setSearch(e.target.value);
//           setShow(true);
//         }}
//         className="w-full rounded-md border border-gray-300 bg-[#fff7f5] py-2 pl-10 pr-10 outline-none transition focus:border-[#FB4B02]"
//       />

//       {search && (
//         <button
//           onClick={() => {
//             setSearch("");
//             setShow(false);
//           }}
//           className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
//         >
//           <FaTimes />
//         </button>
//       )}

//       {/* Suggestions */}
//       {show && search && (
//         <div className="absolute left-0 right-0 top-full mt-2 max-h-96 overflow-y-auto rounded-lg border bg-white shadow-xl z-50">
//           {filteredProducts.length > 0 ? (
//             filteredProducts.map((product) => (
//               <Link
//                 key={product.id}
//                 to={`/product/${product.id}`}
//                 onClick={() => {
//                   setSearch("");
//                   setShow(false);
//                 }}
//                 className="flex items-center gap-3 border-b p-3 hover:bg-gray-100"
//               >
//                 <img
//                   src={product.thumbnail}
//                   alt={product.title}
//                   className="h-14 w-14 rounded-md object-cover"
//                 />

//                 <div>
//                   <h3 className="font-medium">{product.title}</h3>

//                   <p className="text-sm text-gray-500">{product.brand}</p>
//                 </div>
//               </Link>
//             ))
//           ) : (
//             <div className="p-4 text-center text-gray-500">
//               No products found
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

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