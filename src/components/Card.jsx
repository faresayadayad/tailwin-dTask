export default function Card({ title, img, desc, price, oldPrice }) {
  return (
    <div className="CARD flex m-3">
      <div className="card border-2 border-amber- rounded-2xl">
        <img src={img} className="card-img-top" alt={title} />

        <div className="card-body">
          <h5 className="text-2xl">{title}</h5>
          <p className="card-text">{desc}</p>

          <div className="Price flex gap-4 mb-3">
            <p className="card-price text-green-600">{price}$</p>
            <p className="card-price2 text-red-700 ">
              {oldPrice}$
            </p>
          </div>
        </div>

        <a href="#" className="btn w-80 bg-blue-600 hover:bg-blue-500 p-1.5 mx-1.5 text-amber-50 rounded-md">Add to cart</a>
      </div>
    </div>
  );
}