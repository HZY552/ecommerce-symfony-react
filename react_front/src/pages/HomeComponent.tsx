import React, {useCallback, useEffect, useState} from 'react';
import Carousel from 'react-bootstrap/Carousel';
import axios from "axios";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import {Simulate} from "react-dom/test-utils";
import Alert from 'react-bootstrap/Alert';
import { useProducts} from "../ProductContext";
import { debounce } from 'lodash';

import error = Simulate.error;

interface Subcategory {
    name: string;
}

interface Category {
    id: string;
    name: string;
    subcategory: Subcategory[];
}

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

interface Props {
    products: Product[];
}

const HomeComponent: React.FC = () => {
    const maxLength = 50;
    const [categories, setCategories] = useState<Category[]>([]);
    const [productsComposants, setProductsComposants] = useState<Product[]>([]);
    const [productPeripherique, setPeripheriqueComposants] = useState<Product[]>([]);
    const [productPcgamer, setproductPcgamer] = useState<Product[]>([]);
    const [productPcportable, setproductPcportable] = useState<Product[]>([]);

    const { state, dispatch } = useProducts();

    const debouncedAddProduct = useCallback(debounce((product: Product) => {
        dispatch({ type: "ADD_PRODUCT", payload: product });
    }, 300), []);

    const addProduct = useCallback((product: Product) => {
        debouncedAddProduct(product);
    }, []);

    const removeProduct = (id: string) => {
        dispatch({ type: "REMOVE_PRODUCT", payload: id });
    };

    useEffect(() => {
        axios.get('https://localhost:8000/api/category/get_all_category',{
            headers:{
                Accept: 'application/json',
            }
        })
            .then(response => {
                setCategories(response.data);
            })
            .catch(error => {
                console.error('There was an error!', error);
            });

        axios.get('https://localhost:8000/api/product/get_product_by_category/COMPOSANTS',{
            headers:{
                Accept: 'application/json',
            }
        }).then(response => {
            setProductsComposants(response.data);
        }).catch(error => {
            console.error('There was an error!', error);
        })

        axios.get('https://localhost:8000/api/product/get_product_by_category/PÉRIPHÉRIQUES',{
            headers:{
                Accept: 'application/json',
            }
        }).then(response => {
            setPeripheriqueComposants(response.data);
        }).catch(error => {
            console.error('There was an error!', error);
        })

        axios.get('https://localhost:8000/api/product/get_product_by_category/PC GAMER',{
            headers:{
                Accept: 'application/json',
            }
        }).then(response => {
            setproductPcgamer(response.data);
        }).catch(error => {
            console.error('There was an error!', error);
        })

        axios.get('https://localhost:8000/api/product/get_product_by_category/PC PORTABLE',{
            headers:{
                Accept: 'application/json',
            }
        }).then(response => {
            setproductPcportable(response.data);
        }).catch(error => {
            console.error('There was an error!', error);
        })
    }, []);

    const truncatedText = (text: string) => {
        if (text.length > maxLength) {
            return text.substring(0, maxLength) + "...";
        }
        return text;
    };

    const ProductCarousel: React.FC<Props> = ({ products }) => {
        const [itemsPerSlide, setItemsPerSlide] = useState(3); // 默认每个 Carousel.Item 显示3个产品

        useEffect(() => {
            const handleResize = () => {
                if (window.innerWidth >= 992) { // 大屏幕
                    setItemsPerSlide(5);
                } else if (window.innerWidth >= 768) { // 中屏幕
                    setItemsPerSlide(3);
                } else if (window.innerWidth >= 576) { // 小屏幕
                    setItemsPerSlide(2);
                } else { // 非常小的屏幕
                    setItemsPerSlide(1);
                }
            };

            window.addEventListener('resize', handleResize);
            handleResize(); // 初始化时立即调用

            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }, []);

        const slides = [];
        for (let i = 0; i < products.length; i += itemsPerSlide) {
            const endSlice = Math.min(i + itemsPerSlide, products.length);
            const items = products.slice(i, endSlice);
            const actualItemsPerSlide = endSlice - i; // 实际数量可能小于 itemsPerSlide
            slides.push(
                <Carousel.Item key={i} className="p-5">
                    <div className="d-flex justify-content-center">
                        {items.map(product => (
                            <a href={'/product/' + product.id} style={{
                                width: `${100 / actualItemsPerSlide}%`, // 根据 actualItemsPerSlide 调整宽度
                                flex: 'none',
                                margin: '10px'
                            }} key={product.id}>
                                <Card>
                                    <Card.Img variant="top"
                                              src={`https://localhost:8000/product_images/${product.image1}`}
                                              style={{
                                                  padding: '10px',
                                                  maxHeight: '200px',
                                                  margin: '0 auto',
                                                  width: 'auto',
                                              }}/>
                                    <Card.Body className="d-flex flex-column gap-3 justify-content-end">
                                        <Card.Title className='text-center p-2'>{product.name}</Card.Title>
                                        <Button variant="primary">Show Plus</Button>
                                        <Alert variant='danger'>
                                            {product.price}
                                        </Alert>
                                    </Card.Body>
                                </Card>
                            </a>
                        ))}
                    </div>
                </Carousel.Item>
            );
        }

        return (
            <Carousel interval={null} indicators={true} nextLabel="" prevLabel=""
                      style={{width: '80%', margin: '0 auto'}}>
                {slides}
            </Carousel>
        );
    };

    return (
        <main>
            <div>
                <Carousel data-bs-theme="dark">
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://neone.fr/banner/1680094237.jpg"
                            alt="First slide"
                        />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://neone.fr/banner/1687336534.jpg"
                            alt="Second slide"
                        />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://neone.fr/banner/1688722243.jpg"
                            alt="Third slide"
                        />
                    </Carousel.Item>
                </Carousel>
            </div>
            <div className="w-100 bg-black p-5">
            <h1 className="text-center text-white p-3">EPI-TECH STORE, VOTRE EXPERT INFORMATIQUE, HIGH TECH!</h1>
                <h1 className="text-center text-white p-3">NOS CATÉGORIES</h1>
                <div className="d-flex flex-row flex-wrap justify-content-around align-items-center">
                    <a href="/category/PC%20GAMER/PC%20Gamer">
                        <img src="https://neone.fr/images/Pc_Gamer.png" style={{maxWidth: '300px'}} alt="pa gamer"/>
                        <p className="text-white text-center h3">PC GAMER</p>
                    </a>
                    <a href="/category/COMPOSANTS/Processeurs">
                        <img src="https://neone.fr/images/composent.png" style={{maxWidth: '300px'}} alt="composants"/>
                        <p className="text-white text-center h3">Composants</p>
                    </a>
                    <a href="/category/PC%20PORTABLE/PC%20Portable">
                        <img src="https://neone.fr/images/PC_Portable.png" style={{maxWidth: '300px'}} alt="pc portable"/>
                        <p className="text-white text-center h3">PC Portable</p>
                    </a>
                    <a href="/category/PÉRIPHÉRIQUES/Ecran%20PC">
                        <img src="https://neone.fr/images/PeRIPHeRIQUES.png" style={{maxWidth: '300px'}} alt="peripherique"/>
                        <p className="text-white text-center h3">Périphériques</p>
                    </a>
                </div>
            </div>
            <div className="bg-white p-5" style={{margin: '0 auto', width: '80%'}}>
                <h1 className="text-center p-3">Pour les passionnés de jeux, Epi-Tech Store est votre escale incontournable pour les PC Gamer et accessoires adaptés.</h1>
                <p className="text-center p-3">Explorez notre plateforme pour trouver le PC Gamer idéal qui transformera votre expérience ludique. Que vous recherchiez une configuration sur mesure, un modèle haut de gamme, une option abordable, ou une machine signée par des marques de renom telles que MSI, votre quête s'achèvera ici.</p>
                <div className="video-carousel">
                    <video className="w-100" autoPlay={true} playsInline={true} muted>
                        <source src="https://neone.fr/video/msi.mp4" type="video/mp4"/>
                    </video>
                </div>
            </div>
            <div className="w-100 d-flex flex-column justify-content-center align-items-center">
                <div className="d-flex flex-column justify-content-center align-items-center">
                    {categories.map(category => (
                        <div key={category.id}>
                            {category.name === 'COMPOSANTS' && productsComposants.length > 0 ? ( // 检查 category.name 是否等于特定值
                                <>
                                    <h1 className='text-center p-4'>{category.name}</h1>
                                    <ProductCarousel products={productsComposants}></ProductCarousel>
                                </>
                            ) : (
                                category.name === 'PÉRIPHÉRIQUES' && productPeripherique.length > 0 ? (
                                    // 渲染其他类别的内容
                                    <>
                                        <h1 className='text-center p-4'>{category.name}</h1>
                                        <ProductCarousel products={productPeripherique}></ProductCarousel>
                                    </>
                                ) : (
                                    category.name === 'PC GAMER' && productPcgamer.length > 0 ? (
                                        // 渲染其他类别的内容
                                        <>
                                            <h1 className='text-center p-4'>{category.name}</h1>
                                            <ProductCarousel products={productPcgamer}></ProductCarousel>
                                        </>
                                    ) : (
                                        category.name === 'PC PORTABLE' && productPcportable.length > 0 ? (
                                            // 渲染其他类别的内容
                                            <>
                                                <h1 className='text-center p-4'>{category.name}</h1>
                                                <ProductCarousel products={productPcportable}></ProductCarousel>
                                            </>
                                        ) : (
                                            <p></p>
                                        )
                                    )
                                )
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
        ;
};

export default HomeComponent;
