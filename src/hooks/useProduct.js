// import { useEffect, useState } from "react";

// export default function useProduct(id) {
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function fetchProduct() {
//       try {
//         setLoading(true);

//         const res = await fetch(`https://dummyjson.com/products/${id}`);

//         if (!res.ok) {
//           throw new Error("Failed to fetch product");
//         }

//         const data = await res.json();
//         setProduct(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchProduct();
//   }, [id]);

//   return { product, loading, error };
// }
