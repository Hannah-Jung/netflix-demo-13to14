import React, { useState, useEffect } from 'react'
import { useSearchMovieQuery } from '../../hooks/useSearchMovie'
import { useSearchParams } from 'react-router-dom'
import { Alert, Col, Container, Row, Spinner, Form } from 'react-bootstrap'
import MovieCard from '../Homepage/components/MovieCard/MovieCard'
import ReactPaginate from 'react-paginate';
import './MoviePage.style.css'
import { useMovieGenreListQuery } from '../../hooks/usePopularMovies'

const MoviePage = () => {
  const [query, setQuery] = useSearchParams()
  const [page, setPage] = useState(1)
  const [selectedGenre, setSelectedGenre] = useState("")

  const keyword = query.get("q")
  const { data: genres, isLoading: genresLoading } = useMovieGenreListQuery()
  const {data, isLoading, isError, error} = useSearchMovieQuery({keyword, page, genre: keyword ? "" : selectedGenre})
  
  console.log("data", data)

  useEffect(() => {
    setPage(1);
  }, [keyword]);

  const handlePageClick = ({selected}) => { 
    setPage(selected + 1)
   }

  const handleGenreChange = (e) => {
    setSelectedGenre(e.target.value)
    setQuery({});
    setPage(1)
  }
  
  if(isLoading || genresLoading){
    return (
      <div className="loading-spinner-wrapper">
        <Spinner animation="grow" role="status" variant='danger' style={{ width: '5rem', height: '5rem' }}>
        <span className="visually-hidden">Loading...</span>
      </Spinner>
      </div>
    )
  }

  if(isError) {
    return <Alert variant="danger">{err?.message || 'Error loading data'}</Alert>;
  }

  return (
    <Container>
      <Row>
        <Col lg={4} xs={12}>
        <Form.Group controlId="genreSelect">
            <Form.Label className="custom-label">Search by genre</Form.Label>
            <Form.Select className="custom-select" value={selectedGenre} onChange={handleGenreChange}>
              <option value="">All</option>
              {genres?.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col lg={8} xs={12}>
           {!isLoading && data?.results.length === 0 ? (
            <p className="no-result-message">
              Sorry, we couldn't find any results of "{keyword}"
            </p>
          ) : (
            <>
              <Row>
                {data?.results.map((movie, index) => (
                  <Col key={index} lg={4} xs={12}>
                    <MovieCard movie={movie} />
                  </Col>
                ))}
              </Row>
              <ReactPaginate
                nextLabel="Next >"
                onPageChange={handlePageClick}
                pageRangeDisplayed={3}
                marginPagesDisplayed={2}
                pageCount={data?.total_pages}
                previousLabel="< Previous"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                previousClassName="page-item"
                previousLinkClassName="page-link"
                nextClassName="page-item"
                nextLinkClassName="page-link"
                breakLabel="..."
                breakClassName="page-item"
                breakLinkClassName="page-link"
                containerClassName="pagination"
                activeClassName="active"
                renderOnZeroPageCount={null}
                forcePage={page - 1}
              />
            </>
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default MoviePage