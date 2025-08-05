import React, { useState, useEffect } from 'react';

// Vistas y Componentes
import HomeView from './views/HomeView';
import OnboardingView from './views/OnboardingView';
import DiscoverView from './views/DiscoverView';
import SwipeView from './views/SwipeView';
import ProductDetailView from './views/ProductDetailView';
import CartView from './views/CartView';
import ProfileView from './views/ProfileView';
import FavoritesView from './views/FavoritesView';
import ParaTiView from './views/ParaTiView';
import RewardsView from './views/RewardsView';
import EditProfileView from './views/EditProfileView';
import OrderHistoryView from './views/OrderHistoryView';
import LoginView from './views/LoginView';
import RegisterView from './views/RegisterView';
import Layout from './components/Layout';
import NotificationPopup from './components/NotificationPopup';
import GuestPrompt from './components/GuestPrompt';
import EmptyStateView from './components/EmptyStateView';

// Iconos
import { FaHeart, FaStar } from 'react-icons/fa';
import './index.css';

function App() {
  const [appState, setAppState] = useState('onboarding_home');
  const [view, setView] = useState({ name: 'discover', data: null });
  const [activeTab, setActiveTab] = useState('descubrir');
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  
  const [allProducts, setAllProducts] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [interactions, setInteractions] = useState({});
  const [favorites, setFavorites] = useState([]);
  const [superFavorites, setSuperFavorites] = useState([]);
  const [notification, setNotification] = useState({ isVisible: false, message: '', type: 'success' });
  const [lastViewedProduct, setLastViewedProduct] = useState({});
  const [lastSwiped, setLastSwiped] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost/mercadotinder-api/api/products/read.php'),
      fetch('http://localhost/mercadotinder-api/api/categories/read.php')
    ])
    .then(([productsRes, categoriesRes]) => 
      Promise.all([productsRes.json(), categoriesRes.json()])
    )
    .then(([productsData, categoriesData]) => {
      if (productsData.status === 'success' && Array.isArray(productsData.data)) {
        const formattedProducts = productsData.data.map(p => {
          try { return { ...p, images: JSON.parse(p.image_urls) }; }
          catch (e) { return { ...p, images: [] }; }
        });
        setAllProducts(formattedProducts);
      }
      if (categoriesData.status === 'success' && Array.isArray(categoriesData.data)) {
        setAllCategories(categoriesData.data);
      }
      setIsLoading(false);
    })
    .catch(error => {
      console.error("API Connection Error:", error);
      setIsLoading(false);
    });
  }, []);

  const handleLogin = async (email, password) => {
    try {
      const response = await fetch('http://localhost/mercadotinder-api/api/users/login.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const data = await response.json();
      if (data.status === 'success') {
        setUser(data.user);
        setActiveTab('discover');
        setView({ name: 'discover', data: null });
        showNotification(`¡Bienvenido de nuevo, ${data.user.name}!`, 'success');
      } else { throw new Error(data.message); }
    } catch (error) {
      showNotification(error.message || "Error al iniciar sesión", 'error');
    }
  };

  const handleRegister = async (name, email, password) => {
    try {
      const response = await fetch('http://localhost/mercadotinder-api/api/users/register.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) });
      const data = await response.json();
      if (data.status === 'success') {
        showNotification('¡Cuenta creada! Ahora puedes iniciar sesión.', 'success');
        setView({ name: 'login', data: null });
      } else { throw new Error(data.message); }
    } catch (error) {
      showNotification(error.message || "Error al registrar la cuenta", 'error');
    }
  };
  
  const handleLogout = () => {
      setUser(null);
      setActiveTab('descubrir');
      setView({ name: 'discover', data: null });
  };

  const handleAddToFavorites = (product) => {
    setFavorites(prev => [...prev.filter(p => p.id !== product.id), product]);
    setSuperFavorites(prev => prev.filter(p => p.id !== product.id));
  };
  
  const handleAddToSuperFavorites = (product) => {
    setSuperFavorites(prev => [...prev.filter(p => p.id !== product.id), product]);
    setFavorites(prev => prev.filter(p => p.id !== product.id));
  };

  const handleRemoveFromFavorites = (productId) => {
    setFavorites(prevFavs => prevFavs.filter(fav => fav.id !== productId));
  };
  const handleRemoveFromSuperFavorites = (productId) => {
    setSuperFavorites(prevSuperFavs => prevSuperFavs.filter(fav => fav.id !== productId));
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ isVisible: true, message, type });
    setTimeout(() => {
      setNotification({ isVisible: false, message: '', type: 'success' });
    }, 1500);
  };
  
  const addToCart = (productToAdd) => {
    if (user) {
      fetch('http://localhost/mercadotinder-api/api/cart/add.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id, product_id: productToAdd.id })
      });
    }
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === productToAdd.id);
      if (existingItem) { return prevCart.map(item => item.product.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item); }
      else { return [...prevCart, { product: productToAdd, quantity: 1 }]; }
    });
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) { handleRemoveFromCart(productId); return; }
    setCart(cart.map(item => item.product.id === productId ? { ...item, quantity: newQuantity } : item));
  };

  const handleRemoveFromCart = (productId) => setCart(cart.filter(item => item.product.id !== productId));

  const handleSwipe = (direction, product, swipeType = 'swipe', categoryId) => {
    const isFavoritesContext = categoryId === 'favorites' || categoryId === 'superfavorites';
    if (swipeType === 'superlike') {
      showNotification(isFavoritesContext ? 'Movido a Super Likes!' : 'Agregado a Super Likes!', 'star');
    } else if (direction === 'right') {
      showNotification(isFavoritesContext ? 'Mantenido en Favoritos' : 'Agregado a Favoritos', 'love');
    } else if (direction === 'left') {
      showNotification(isFavoritesContext ? 'Eliminado de la lista' : 'Descartado', 'error');
    } else if (direction === 'down') {
      showNotification('Añadido al Carrito', 'success');
    }
    
    if (swipeType === 'superlike') {
      handleAddToSuperFavorites(product);
      if (user) { /* ... Lógica DB ... */ }
    } else if (direction === 'right') {
      handleAddToFavorites(product);
       if (user) { /* ... Lógica DB ... */ }
    } else if (direction === 'left') {
      handleRemoveFromFavorites(product.id);
      handleRemoveFromSuperFavorites(product.id);
       if (user) { /* ... Lógica DB ... */ }
    } else if (direction === 'down') {
      addToCart(product);
    }
    
    if (!isFavoritesContext) {
      const interactionType = swipeType === 'superlike' ? 'superlike' : direction === 'right' ? 'like' : 'dislike';
      setInteractions(prev => ({ ...prev, [product.id]: interactionType }));
      if(user) {
        fetch('http://localhost/mercadotinder-api/api/interactions/save.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: user.id, product_id: product.id, interaction_type: interactionType })
        });
      }
      const lastInteractionType = swipeType === 'superlike' ? 'superlike' : direction === 'right' ? 'like' : direction === 'left' ? 'dislike' : 'cart';
      setLastSwiped({ product, type: lastInteractionType, fromCategory: categoryId });
    }
  };
  
  const handleUndoSwipe = (categoryId) => {
    if (!lastSwiped || lastSwiped.fromCategory !== categoryId) return;
    const { product, type } = lastSwiped;
    const productId = product.id;
    const newInteractions = { ...interactions };
    delete newInteractions[productId];
    setInteractions(newInteractions);
    if (type === 'like') setFavorites(prev => prev.filter(p => p.id !== productId));
    if (type === 'superlike') setSuperFavorites(prev => prev.filter(p => p.id !== productId));
    if (type === 'cart') {
      const itemInCart = cart.find(item => item.product.id === productId);
      if (itemInCart && itemInCart.quantity > 1) { handleQuantityChange(productId, itemInCart.quantity - 1); }
      else { handleRemoveFromCart(productId); }
    }
    setLastSwiped(null);
  };
  
  const handleResetCategory = (categoryId) => {
    const newInteractions = { ...interactions };
    let productsToClear = [];
    if (typeof categoryId === 'string' && categoryId.startsWith('para_ti')) {
      productsToClear = swipeStates[categoryId]?.products || [];
    } else {
      productsToClear = allProducts.filter(p => p.category_id == categoryId);
    }
    productsToClear.forEach(p => delete newInteractions[p.id]);
    setInteractions(newInteractions);
    setLastSwiped(null);
    if (typeof categoryId === 'string' && categoryId.startsWith('para_ti')) {
      handleNavigateToParaTi();
    } else {
      setView({ name: 'swipe', data: { categoryId } });
    }
  };
  
  const handleStart = () => setAppState('onboarding_tutorial');
  const handleOnboardingComplete = () => { setAppState('main_app'); };
  const handleCategorySelect = (categoryId) => {
    setLastSwiped(null);
    setView({ name: 'swipe', data: { categoryId } });
  };
  const handleProductSelect = (product, categoryId) => {
    setLastViewedProduct({ product, categoryId });
    setView({ name: 'productDetail', data: { product } });
  };
  const handleGoBack = () => {
    if (['favorites_grid', 'rewards', 'edit_profile', 'orders', 'favorites_empty', 'guest_prompt', 'login', 'register'].includes(view.name)) {
      setView({ name: 'discover', data: null });
    }
    else if (view.name === 'productDetail') { setView({ name: 'swipe', data: { categoryId: lastViewedProduct.categoryId } }); }
    else if (view.name === 'swipe') { setView({ name: 'discover', data: null }); }
  };
  
  const handleNavigateToParaTi = () => {
    setActiveTab('para_ti');
    setView({ name: 'para_ti_game', data: null });
  };
  const handleParaTiGameComplete = (recommendedProducts) => {
    const uniqueId = `para_ti_${Date.now()}`;
    setSwipeStates(prevStates => ({ ...prevStates, [uniqueId]: { products: recommendedProducts } }));
    setView({ name: 'swipe', data: { categoryId: uniqueId } });
  };
  
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'descubrir') { setView({ name: 'discover', data: null }); }
    else if (tabId === 'para_ti') { handleNavigateToParaTi(); }
    else { setView({ name: 'tab_view', data: tabId }); }
  };
  
  const handleNavigateToFavoritesSwipe = (type) => {
    const categoryId = type === 'super' ? 'superfavorites' : 'favorites';
    if (!user) { setView({ name: 'guest_prompt', data: { type } }); return; }
    const list = type === 'super' ? superFavorites : favorites;
    if (list.length === 0) { setView({ name: 'favorites_empty', data: { type } }); return; }
    setView({ name: 'swipe', data: { categoryId } });
  };
  
  const handleNavigateToFavoritesGrid = () => setView({ name: 'favorites_grid', data: null });
  const handleNavigateToRewards = () => setView({ name: 'rewards', data: null });
  const handleNavigateToEditProfile = () => setView({ name: 'edit_profile', data: null });
  const handleNavigateToOrders = () => setView({ name: 'orders', data: null });
  const handleNavigateToLogin = () => {
    setAppState('main_app');
    setView({ name: 'login', data: null });
  };
  const handleNavigateToRegister = () => {
    setAppState('main_app');
    setView({ name: 'register', data: null });
  };

  if (isLoading) {
    return <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f8f9fa' }}>
      <img src="/mercadotinder.com.png" alt="Logo" style={{ width: '200px', marginBottom: '20px' }} />
      <h1>Cargando...</h1>
    </div>;
  }
  
  if (appState === 'main_app' && (view.name === 'login' || view.name === 'register')) {
    if (view.name === 'login') return <LoginView onLogin={handleLogin} onNavigateToRegister={handleNavigateToRegister} />;
    if (view.name === 'register') return <RegisterView onRegister={handleRegister} onNavigateToLogin={handleNavigateToLogin} />;
  }

  if (appState.startsWith('onboarding')) {
    if (appState === 'onboarding_home') return <HomeView onStart={handleStart} allProducts={allProducts} />;
    if (appState === 'onboarding_tutorial') return <OnboardingView onComplete={handleOnboardingComplete} allProducts={allProducts} onNavigateToLogin={handleNavigateToLogin}/>;
  }
  
  if (appState === 'main_app') {
    let currentContent;
    
    const getProductsForSwipe = (categoryId) => {
      if (!categoryId) return [];
      if (categoryId === 'favorites') return [...favorites];
      if (categoryId === 'superfavorites') return [...superFavorites];
      if (typeof categoryId === 'string' && categoryId.startsWith('para_ti')) {
        return swipeStates[categoryId]?.products || [];
      }
      const allCategoryProducts = allProducts.filter(p => p.category_id == categoryId);
      let productsForView = allCategoryProducts.filter(p => !interactions.hasOwnProperty(p.id));
      if (lastSwiped && lastSwiped.fromCategory === categoryId && !interactions.hasOwnProperty(lastSwiped.product.id)) {
          productsForView = [...productsForView, lastSwiped.product];
      }
      return productsForView;
    };

    if (view.name === 'guest_prompt') {
      const message = view.data.type === 'super' ? "Inicia sesión para ver tus Super Likes." : "Inicia sesión para ver tus Favoritos.";
      currentContent = <GuestPrompt onLogin={handleNavigateToLogin} message={message} />;
    } else if (view.name === 'favorites_empty') {
      const isSuper = view.data.type === 'super';
      currentContent = <EmptyStateView icon={isSuper ? <FaStar/> : <FaHeart/>} title={isSuper ? "Sin Super Likes" : "Sin Favoritos"} message={isSuper ? "Usa la estrella en los productos que te encantan." : "Desliza a la derecha para guardarlos aquí."} buttonText="Empezar a Descubrir" onButtonClick={() => setView({ name: 'discover', data: null })} />;
    } else if (view.name === 'favorites_grid') {
      currentContent = <FavoritesView user={user} onLogin={handleNavigateToLogin} favorites={favorites} superFavorites={superFavorites} onProductSelect={(p) => handleProductSelect(p, p.category_id)} onGoBack={handleGoBack} onRemoveFavorite={handleRemoveFromFavorites} onRemoveSuperFavorite={handleRemoveFromSuperFavorites}/>;
    } else if (view.name === 'rewards') {
      currentContent = <RewardsView user={user} onLogin={handleNavigateToLogin} onGoBack={handleGoBack} />;
    } else if (view.name === 'edit_profile') {
      currentContent = <EditProfileView user={user} onGoBack={handleGoBack} />;
    } else if (view.name === 'orders') {
      currentContent = <OrderHistoryView user={user} onLogin={handleNavigateToLogin} onGoBack={handleGoBack} />;
    } else if (view.name === 'productDetail') {
      currentContent = <ProductDetailView product={view.data.product} user={user} allCategories={allCategories} onAddToCart={addToCart} onGoBack={handleGoBack} onLikeProduct={(product) => handleSwipe('right', product, 'swipe', product.category_id)} />;
    } else if (view.name === 'swipe') {
      const productsForView = getProductsForSwipe(view.data.categoryId);
      currentContent = <SwipeView 
        products={productsForView}
        isFavoritesMode={view.data.categoryId === 'favorites' || view.data.categoryId === 'superfavorites'}
        interactions={interactions}
        onSwipe={handleSwipe}
        onUndoSwipe={() => handleUndoSwipe(view.data.categoryId)}
        canUndo={!!lastSwiped && lastSwiped.fromCategory === view.data.categoryId && !(view.data.categoryId === 'favorites' || view.data.categoryId === 'superfavorites')}
        onProductSelect={(product) => handleProductSelect(product, view.data.categoryId)} 
        onGoBack={() => setView({ name: 'discover', data: null })}
        onResetCategory={() => handleResetCategory(view.data.categoryId)}
      />;
    } else if (view.name === 'discover') {
      currentContent = <DiscoverView categories={allCategories} onCategorySelect={handleCategorySelect} onNavigateToFavoritesSwipe={handleNavigateToFavoritesSwipe} onNavigateToParaTi={handleNavigateToParaTi} />;
    } else if (view.name === 'para_ti_game') {
      currentContent = <ParaTiView onGameComplete={handleParaTiGameComplete} allProducts={allProducts} />;
    } else if (view.name === 'tab_view') {
        switch(view.data) {
            case 'carrito': currentContent = <CartView items={cart} user={user} onLogin={handleNavigateToLogin} onQuantityChange={handleQuantityChange} onRemove={handleRemoveFromCart} />; break;
            case 'perfil': currentContent = <ProfileView user={user} onLogin={handleNavigateToLogin} onLogout={handleLogout} onNavigateToFavoritesGrid={handleNavigateToFavoritesGrid} onNavigateToRewards={handleNavigateToRewards} onNavigateToEditProfile={handleNavigateToEditProfile} onNavigateToOrders={handleNavigateToOrders} />; break;
            default: currentContent = <DiscoverView categories={allCategories} onCategorySelect={handleCategorySelect} onNavigateToFavoritesSwipe={handleNavigateToFavoritesSwipe} onNavigateToParaTi={handleNavigateToParaTi}/>;
        }
    } else {
        currentContent = <DiscoverView categories={allCategories} onCategorySelect={handleCategorySelect} onNavigateToFavoritesSwipe={handleNavigateToFavoritesSwipe} onNavigateToParaTi={handleNavigateToParaTi}/>;
    }
    
    return (
      <>
        {currentContent ? (
          <Layout user={user} activeTab={activeTab} setActiveTab={handleTabChange} cartItemCount={cart.reduce((sum, item) => sum + item.quantity, 0)}>
            {currentContent}
          </Layout>
        ) : null}
        
        {/* La animación de Match se ha eliminado del renderizado */}
        <NotificationPopup isVisible={notification.isVisible} message={notification.message} type={notification.type} />
      </>
    );
  }
}

export default App;