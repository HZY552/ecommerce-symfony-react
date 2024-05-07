import React, { createContext, useReducer, useContext, useEffect } from "react";

interface Product {
    id: string;
    name: string;
    price: string;
    description: string;
    image1: string;
    image2: string;
    image3: string;
    image4: string;
    stock: string;
    marquee: string;
    category: string;
    subcategory: string;
    quantity: number;  // 添加数量属性
}

interface State {
    selectedProducts: Product[];
}

type Action =
    | { type: "ADD_PRODUCT"; payload: Product }
    | { type: "REMOVE_PRODUCT"; payload: string }
    | { type: "CLEAR_PRODUCT"; payload: string };

const initialState: State = {
    selectedProducts: JSON.parse(localStorage.getItem("selectedProducts") || "[]"),
};

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "ADD_PRODUCT":
            const existingProductIndex = state.selectedProducts.findIndex(p => p.id === action.payload.id);
            if (existingProductIndex !== -1) {
                // 产品已存在，增加数量
                const updatedProducts = [...state.selectedProducts];
                updatedProducts[existingProductIndex].quantity += 1;
                return { ...state, selectedProducts: updatedProducts };
            } else {
                // 产品不存在，添加新产品，并设置数量为1
                const newProduct = { ...action.payload, quantity: 1 };
                return { ...state, selectedProducts: [...state.selectedProducts, newProduct] };
            }
        case "REMOVE_PRODUCT":
            return {
                ...state,
                selectedProducts: state.selectedProducts.reduce((acc, product) => {
                    if (product.id === action.payload) {
                        if (product.quantity > 1) {
                            // 减少数量
                            acc.push({ ...product, quantity: product.quantity - 1 });
                        }
                        // 如果数量为 1 或更少，则不再添加回数组，实现删除
                    } else {
                        acc.push(product);
                    }
                    return acc;
                }, [] as Product[])
            };
        case "CLEAR_PRODUCT": // 添加清除产品的处理逻辑
            return {
                ...state,
                selectedProducts: state.selectedProducts.filter(
                    (product) => product.id !== action.payload
                ),
            };
        default:
            return state;
    }
};

const ProductContext = createContext<{
    state: State;
    dispatch: React.Dispatch<Action>;
} | null>(null);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        localStorage.setItem("selectedProducts", JSON.stringify(state.selectedProducts));
    }, [state.selectedProducts]);

    return (
        <ProductContext.Provider value={{ state, dispatch }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error("useProducts must be used within a ProductProvider");
    }
    return context;
};
