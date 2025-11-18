import { Fragment, useEffect, useState } from 'react'
import MetaData from './layouts/MetaData'
import { useDispatch, useSelector } from 'react-redux'
import { getProducts } from '../actions/productActions'
import Loader from './layouts/Loader'
import Product from './product/Product'
import { toast } from 'react-toastify'
import Pagination from 'react-bootstrap/Pagination'

export default function Home() {
  const dispatch = useDispatch()
  const { products, productsCount, resPerPage, loading, error } = useSelector(
    (state) => state.productsState,
  )

    const [activePage, setActivePage] = useState(1)

  useEffect(() => {
    if (error) {
      return toast.error(error, {
        position: 'bottom-center',
        autoClose: 2000,
        theme: 'dark',
      })
    }

    dispatch(getProducts(null,null,null,null,activePage))
  }, [error, dispatch, activePage])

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
          <h1 id="products_heading">Latest Products</h1>
          <section id="products" className="container mt-5">
            <div className="row">
              {products &&
                products.map((product) => (
                  <Product col={3} product={product} key={product._id} />
                ))}
            </div>
          </section>
          {(productsCount > 0 && resPerPage < productsCount) && (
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
