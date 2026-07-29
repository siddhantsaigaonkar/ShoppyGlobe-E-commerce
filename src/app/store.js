import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";
import searchReducer from "../features/search/searchSlice";

import { persistStore, persistReducer } from "redux-persist";
import storageModule from "redux-persist/lib/storage";

const storage = storageModule.default ?? storageModule;

const persistedCartReducer = persistReducer(
  {
    key: "cart",
    storage,
  },
  cartReducer,
);

const persistedWishlistReducer = persistReducer(
  {
    key: "wishlist",
    storage,
  },
  wishlistReducer,
);

export const store = configureStore({
  reducer: {
    cart: persistedCartReducer,
    wishlist: persistedWishlistReducer,
    search: searchReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
