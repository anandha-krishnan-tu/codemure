import './Products.scss';

export default function Products() {
    return (
        <div className="products" id="products">
            <div className="title">
                <div className="circle"></div>
                OUR FEATURED PRODUCTS
            </div>

            <div className="products-box">
                <div className="left">
                    <div className="top">
                        <img src="src\assets\products\product-amara.png" alt="" />
                    </div>
                    <div className="center">
                        <img src="src\assets\products\product-meltandmade.png" alt="" />
                    </div>
                    <div className="bottom">
                        <img src="src\assets\products\product-zelorah.png" alt="" />
                    </div>
                </div>
                <div className="right">
                    <img src="src\assets\products\product-ntrl.png" alt="" />
                </div>
            </div>
        </div>
    )
}