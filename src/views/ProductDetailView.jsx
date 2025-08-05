import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { FaArrowLeft, FaHeart, FaShoppingCart, FaStar, FaStarHalfAlt } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './ProductDetailView.css';

const StarRating = ({ rating, reviewCount }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) stars.push(<FaStar key={i} />);
    else if (i === Math.ceil(rating) && !Number.isInteger(rating)) stars.push(<FaStarHalfAlt key={i} />);
    else stars.push(<FaStar key={i} style={{ opacity: 0.3 }} />);
  }
  return <div className="star-rating">{stars} {reviewCount > 0 && <span className="review-count">({reviewCount} opiniones)</span>}</div>;
};

// El componente ahora recibe 'allCategories' para buscar el nombre
function ProductDetailView({ product, onAddToCart, onGoBack, onLikeProduct, user, allCategories }) {
    const [activeTab, setActiveTab] = useState('descripcion');
    const [reviews, setReviews] = useState([]);
    const [questions, setQuestions] = useState([]);
    const [newQuestion, setNewQuestion] = useState('');

    useEffect(() => {
        if (!product) return;
        fetch(`http://localhost/mercadotinder-api/api/reviews/read.php?product_id=${product.id}`)
            .then(res => res.json())
            .then(data => { if (data.status === 'success') setReviews(data.data); });

        fetch(`http://localhost/mercadotinder-api/api/questions/read.php?product_id=${product.id}`)
            .then(res => res.json())
            .then(data => { if (data.status === 'success') setQuestions(data.data); });
    }, [product]);

    const handleAskQuestion = (e) => {
      e.preventDefault();
      if (!newQuestion.trim() || !user) {
        alert("Debes iniciar sesión para preguntar.");
        return;
      }
      
      const questionData = {
        user_id: user.id,
        product_id: product.id,
        question_text: newQuestion
      };

      fetch('http://localhost/mercadotinder-api/api/questions/create.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(questionData)
      }).then(res => res.json()).then(data => {
        if (data.status === 'success') {
          alert('¡Pregunta enviada!');
          setNewQuestion('');
          // Opcional: Recargar preguntas para ver la nueva
        } else {
          alert(`Error: ${data.message}`);
        }
      });
    };

    if (!product) {
        return <div className="detail-container"><p>Cargando producto...</p></div>;
    }

    // Buscamos el nombre de la categoría
    const categoryName = allCategories.find(cat => cat.id == product.category_id)?.name || 'Detalles';

    return (
    <div className="detail-container">
        <header className="detail-header">
            <button onClick={onGoBack} className="back-button"><FaArrowLeft /></button>
            <h2>{categoryName}</h2>
        </header>

        <Swiper
            modules={[Pagination, Navigation]}
            pagination={{ clickable: true }}
            navigation={true}
            className="image-gallery-swiper"
        >
            {product.images && product.images.map((imgUrl, index) => (
                <SwiperSlide key={index}>
                    <img src={imgUrl} alt={`${product.name} - Imagen ${index + 1}`} />
                </SwiperSlide>
            ))}
        </Swiper>

        <div className="product-info-main">
            <h2>{product.name}</h2>
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
            <div className="price-container">
              {product.sale_price ? (
                <>
                  <p className="original-price">${product.price}</p>
                  <p className="sale-price">${product.sale_price}</p>
                </>
              ) : (
                <p className="product-price">${product.price}</p>
              )}
            </div>
        </div>

        <div className="product-tabs">
            <button className={activeTab === 'descripcion' ? 'active' : ''} onClick={() => setActiveTab('descripcion')}>Descripción</button>
            <button className={activeTab === 'opiniones' ? 'active' : ''} onClick={() => setActiveTab('opiniones')}>Opiniones ({reviews.length})</button>
            <button className={activeTab === 'preguntas' ? 'active' : ''} onClick={() => setActiveTab('preguntas')}>Preguntas ({questions.length})</button>
        </div>

        <div className="tab-content">
            {activeTab === 'descripcion' && <p>{product.description}</p>}
            {activeTab === 'opiniones' && (
                <div className="opinions-list">
                    {reviews.length > 0 ? reviews.map((op, i) => (
                        <div key={i} className="opinion-item">
                            <strong>{op.user_name}</strong>
                            <StarRating rating={op.rating} />
                            <p>{op.comment}</p>
                        </div>
                    )) : <p>Todavía no hay opiniones para este producto. ¡Sé el primero en opinar!</p>}
                </div>
            )}
            {activeTab === 'preguntas' && (
                <div className="questions-list">
                    {questions.length > 0 ? questions.map((q, i) => (
                        <div key={i} className="question-item">
                            <p className="question-text"><strong>P:</strong> {q.question_text}</p>
                            {q.answer_text && <p className="answer-text"><strong>R:</strong> {q.answer_text}</p>}
                        </div>
                    )) : <p>Nadie ha preguntado todavía.</p>}
                    
                    <form className="question-form" onSubmit={handleAskQuestion}>
                      <h4>Haz tu pregunta</h4>
                      <textarea 
                        value={newQuestion}
                        onChange={(e) => setNewQuestion(e.target.value)}
                        placeholder={user ? "Escribe tu pregunta aquí..." : "Inicia sesión para preguntar"}
                        required
                        disabled={!user}
                      ></textarea>
                      <button type="submit" disabled={!user}>Enviar Pregunta</button>
                    </form>
                </div>
            )}
        </div>

        <footer className="detail-footer">
            <button className="favorite-button" onClick={() => onLikeProduct(product)}>
                <FaHeart />
            </button>
            <button className="add-to-cart-button" onClick={() => onAddToCart(product)}>
                <FaShoppingCart /> Agregar al Carrito
            </button>
        </footer>
    </div>
    );
}

export default ProductDetailView;