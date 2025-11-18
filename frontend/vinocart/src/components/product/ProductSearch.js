import { Fragment, useEffect, useState } from 'react'
import MetaData from '../layouts/MetaData'
import { useDispatch, useSelector } from 'react-redux'
import { getProducts } from '../../actions/productActions'
import Loader from '../layouts/Loader'
import Product from '../product/Product'
import { toast } from 'react-toastify'
import Pagination from 'react-bootstrap/Pagination'
import { useParams } from 'react-router-dom'
import Slider from 'rc-slider'
import 'rc-slider/assets/index.css'
import Tooltip from 'rc-tooltip'
import 'rc-tooltip/assets/bootstrap.css'

export default function ProductSearch() {
  const dispatch = useDispatch()
  const { products, productsCount, resPerPage, loading, error } = useSelector(
    (state) => state.productsState,
  )
  console.log('products', products)

  const [activePage, setActivePage] = useState(1)
  const [price, setPrice] = useState([1, 1000])
  const [priceChanged, setPriceChnaged] = useState(price)
  const [category, setCategory] = useState('')
  const [rating, setRating] = useState(0)
  const { keyword } = useParams()

  const categories = [
    'Electronics',
    'Mobile Phones',
    'Laptops',
    'Accessories',
    'Headphones',
    'Food',
    'Books',
    'Clothes/Shoes',
    'Beauty/Health',
    'Sports',
    'Outdoor',
    'Home',
  ]

  useEffect(() => {
    if (error) {
      return toast.error(error, {
        position: 'bottom-center',
        autoClose: 2000,
        theme: 'dark',
      })
    }

    dispatch(getProducts(keyword, priceChanged, category, rating, activePage))
  }, [error, dispatch, keyword, activePage, priceChanged, category,rating])

  // Pagination

  const handleClick = (pageNumber) => {
    setActivePage(pageNumber)
    // Fetch or filter data based on the page number
  }
  const numberOfPages = Math.ceil(productsCount / resPerPage)

  const renderPaginationItems = () => {
    const items = []
    for (let number = 1; number <= numberOfPages; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === activePage}
          onClick={() => handleClick(number)}
        >
          {number}
        </Pagination.Item>,
      )
    }
    return items
  }

  return (
    <Fragment>
      {loading ? (
        <Loader />
      ) : (
        <Fragment>
          <MetaData title={'Buy Best Products Online'} />
          <h1 id="products_heading">Search Products</h1>
          <section id="products" className="container mt-5">
            <div className="row">
              <div className="col-6 col-md-3 mt-5 mb-5">
                {/*Price Filer */}
                <div className="px-5" onMouseUp={() => setPriceChnaged(price)}>
                  <Slider
                    range={true}
                    marks={{
                      1: '$1',
                      1000: '$1000',
                    }}
                    min={1}
                    max={1000}
                    defaultValue={price}
                    onChange={(price) => setPrice(price)}
                    handleRender={(renderProps) => (
                      <Tooltip
                        overlay={`$${renderProps.props['aria-valuenow']}`}
                      >
                        <div {...renderProps.props}></div>
                      </Tooltip>
                    )}
                  />
                </div>
                <hr className="my-5" />
                {/* Category Filter */}
                <div className="mt-5">
                  <h3 className="mb-3">Categories</h3>
                  <ul className="pl-0">
                    {categories &&
                      categories.map((category) => (
                        <li
                          className="mt-1"
                          key={category}
                          style={{ cursor: 'pointer', listStyleType: 'none' }}
                          onClick={() => {
                            setCategory(category)
                          }}
                        >
                          {category}
                        </li>
                      ))}
                  </ul>
                </div>
                <hr className="my-5" />
                  {/* Ratings Filter */}
                  <div className="mt-5">
                    <h4 className='mb-3'>Ratings</h4>
                   <ul className="pl-0">
                    {
                      [5,4,3,2,1].map((star) => (
                        <li
                          className="mt-1"
                          key={star}
                          style={{ cursor: 'pointer', listStyleType: 'none' }}
                          onClick={() => {
                            setRating(star)
                          }}
                        >
                         <div className='rating-outer'><div className='rating-inner' style={{width:`${star*20}%`}}></div></div>
                        </li>
                      ))}
                  </ul>
                  </div>
              </div>
              <div className="col-6 col-md-9 ">
                <div className="row">
                  {products &&
                    products.map((product) => (
                      <Product col={4} product={product} key={product._id} />
                    ))}
                </div>
              </div>
            </div>
          </section>
          {productsCount > 0 && resPerPage < productsCount && (
            <div className="container d-flex justify-content-center mt-5">
              <Pagination>
                <Pagination.First
                  onClick={() => handleClick(1)}
                  disabled={activePage === 1}
                />
                {renderPaginationItems()}
                <Pagination.Last
                  onClick={() => handleClick(numberOfPages)}
                  disabled={activePage === numberOfPages}
                />
              </Pagination>
            </div>
          )}
        </Fragment>
      )}
    </Fragment>
  )
}
