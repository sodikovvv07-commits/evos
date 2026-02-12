import { aksiyalar, asosiyMenu, burgerlar, combo, desertlar, ichimliklar, kartoshka, lavash, salatlar, shaurma, sneklar, taom, trindwich, XotDog } from "../helpers/const"
import Product from "./Product"


const Products = () => {

    const products = [
        { title: "Aksiyalar", items: aksiyalar, path: 'aksiyalar' },
        { title: "Asosiy Menu", items: asosiyMenu, path: 'asosiy' },
        { title: "Lavash", items: lavash, path: "lavash" },
        { title: "Shaurma", items: shaurma, path: "shaurma" },
        { title: "Burgerlar", items: burgerlar, path: "burgerlar" },
        { title: "Trindwich", items: trindwich, path: "tirndwich" },
        { title: "Taomlar", items: taom, path: "taom" },
        { title: "Hot Dog", items: XotDog, path: "hotdog" },
        { title: "Kartoshka", items: kartoshka, path: "kartoshka" },
        { title: "Sneklar", items: sneklar, path: "sneklar" },
        { title: "Combo", items: combo, path: "combo" },
        { title: "Salatlar", items: salatlar, path: "setlar" },
        { title: "Ichimliklar", items: ichimliklar, path: "ichimliklar" },
        { title: "Desertlar", items: desertlar, path: "desertlar" },
    ]

    return (
        <div className="bg-[#F2F4F7] dark:bg-black dark:text-white">
            <div className="container mx-auto pb-5">
                {products.map((category, i) => (
                    <Product key={i} title={category.title} pro={category.items} path={category.path} />
                ))}
            </div>
        </div>
    )
}

export default Products
