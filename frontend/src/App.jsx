import { useState, useEffect, useMemo } from 'react';
import { io } from 'socket.io-client';
import { Toaster, toast } from 'react-hot-toast';
import { fetchDishes, toggleDishPublish } from './services/api';

import DishList from './components/DishList';
import StatisticsCards from './components/StatisticsCards';
import SearchFilter from './components/SearchFilter';
import SkeletonCard from './components/SkeletonCard';
import './App.css';

// Using Vite's environment variables to determine API URL
const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Main Application Component
 * Demonstrates clean architecture, real-time sync, and optimistic UI updates.
 */
function App() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // New State for V2 Enhancements
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    loadDishes();

    // Establish Real-Time WebSocket Connection
    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      console.log('Connected to real-time socket server');
    });

    // Listen for database changes broadcasted by the backend via Mongoose Change Streams
    socket.on('dishUpdated', (data) => {
      console.log('Real-time database sync event received:', data);
      
      // For absolute consistency, we re-fetch the list.
      // In a massively scaled app, we would patch the specific item in state using data.updateDescription
      loadDishes(false); // pass false to avoid showing loading skeletons during background sync
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const loadDishes = async (showLoadingState = true) => {
    try {
      if (showLoadingState) setLoading(true);
      const data = await fetchDishes();
      setDishes(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch menu items. Please ensure the backend services are running.');
      console.error(err);
      toast.error('Connection error while fetching dishes.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Toggles the publish status with Optimistic UI updates.
   * Optimistic UI provides instant feedback to the user before the server responds,
   * significantly improving perceived performance.
   */
  const handleToggle = async (dishId) => {
    // 1. Find the target dish
    const targetDish = dishes.find(d => d.dishId === dishId);
    if (!targetDish) return;
    
    const wasPublished = targetDish.isPublished;
    const newStatus = !wasPublished;

    // 2. Optimistically update local state
    setDishes(prevDishes => prevDishes.map(dish => 
      dish.dishId === dishId 
        ? { ...dish, isPublished: newStatus } 
        : dish
    ));

    try {
      // 3. Make API call
      await toggleDishPublish(dishId);
      
      // 4. Show success toast notification
      toast.success(newStatus ? 'Dish published successfully!' : 'Dish unpublished and hidden.', {
        icon: newStatus ? '✅' : '🔒',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });

    } catch (err) {
      console.error('Failed to toggle status', err);
      // 5. Rollback on failure
      setDishes(prevDishes => prevDishes.map(dish => 
        dish.dishId === dishId 
          ? { ...dish, isPublished: wasPublished } 
          : dish
      ));
      toast.error('Failed to update status. Reverting changes.');
    }
  };

  /**
   * Derived State Computations using useMemo for performance.
   * Calculates statistics and filters the list based on search/dropdown inputs.
   */
  const stats = useMemo(() => {
    const total = dishes.length;
    const published = dishes.filter(d => d.isPublished).length;
    const draft = total - published;
    return { total, published, draft };
  }, [dishes]);

  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      // Filter by Search Query
      const matchesSearch = dish.dishName.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Filter by Status Dropdown
      let matchesStatus = true;
      if (statusFilter === 'published') matchesStatus = dish.isPublished === true;
      if (statusFilter === 'draft') matchesStatus = dish.isPublished === false;
      
      return matchesSearch && matchesStatus;
    });
  }, [dishes, searchQuery, statusFilter]);

  return (
    <div className="app-container">
      {/* Toast Notifications Provider */}
      <Toaster position="bottom-right" reverseOrder={false} />

      <header className="app-header">
        <h1>Menu Dashboard</h1>
        <p>Manage your restaurant's offerings in real-time</p>
      </header>

      <main className="app-main">
        {/* Metric Cards */}
        <StatisticsCards 
          total={stats.total} 
          published={stats.published} 
          draft={stats.draft} 
        />

        {/* Search & Filter Bar */}
        <SearchFilter 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        {/* Content Area */}
        {loading ? (
          <div className="dish-grid">
            {/* Render 4 Skeleton cards while loading */}
            {[...Array(4)].map((_, index) => <SkeletonCard key={index} />)}
          </div>
        ) : error ? (
          <div className="error-message">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            {error}
          </div>
        ) : filteredDishes.length === 0 ? (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            <h3>No dishes found</h3>
            <p>Try adjusting your search query or filter criteria.</p>
          </div>
        ) : (
          <DishList dishes={filteredDishes} onToggle={handleToggle} />
        )}
      </main>
    </div>
  );
}

export default App;
