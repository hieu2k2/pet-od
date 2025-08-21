import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  setQuantity,
} from '../../redux/slices/cartSlice';
import { toast } from 'react-toastify';
import './PetCartPage.css';
import { useNavigate } from 'react-router-dom';
import QuantityInput from '../../components/QuantityInput/QuantityInput';

const PetCartPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleRemove = (id: number, name: string) => {
    const confirm = window.confirm(`Bạn có chắc muốn xóa "${name}" khỏi giỏ hàng?`);
    if (confirm) {
      setIsLoading(true);
      setTimeout(() => {
        dispatch(removeFromCart(id));
        setIsLoading(false);
        toast.success(`Đã xóa "${name}" khỏi giỏ hàng`, {
          position: 'top-right',
          autoClose: 1000,
        });
      }, 1000);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.warning('🛒 Giỏ hàng đang trống!');
      return;
    }

    const orderData = {
      id: Date.now(),
      petId: cartItems[0]?.id || 0,
      quantity: totalQuantity,
      shipDate: new Date().toISOString(),
      status: 'placed' as const,
      complete: true,
    };

    sessionStorage.setItem('orderData', JSON.stringify(orderData));
    setIsLoading(true);

    setTimeout(() => {
      navigate('/checkout');
    }, 1500);
  };

  return (
    <div className="pet-cart-container">
      <h2>🐾 Giỏ thú cưng của bạn</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Giỏ của bạn đang trống. Hãy chọn vài bé thú cưng nhé!</p>
        </div>
      ) : (
        <div className="cart-list-wrapper">
          <ul className="pet-cart-list">
            {cartItems.map(pet => (
              <li key={pet.id} className="pet-cart-item">
                <div className="pet-info">
                  <strong>{pet.name}</strong>
                  <p>ID: {pet.id}</p>
                  <p>Trạng thái: {pet.status}</p>
                  {pet.image && (
                    <img src={pet.image} alt={pet.name} className="pet-image" />
                  )}
                </div>

                <div className="quantity-control">
                  <button
                    onClick={() => dispatch(decreaseQuantity(pet.id))}
                    disabled={pet.quantity <= 1}
                    className={pet.quantity <= 1 ? 'disabled-btn' : ''}
                  >
                    −
                  </button>

                  <QuantityInput
                    value={pet.quantity}
                    onChange={(newQty) =>
                      dispatch(setQuantity({ id: pet.id, quantity: newQty }))
                    }
                  />

                  <button onClick={() => dispatch(increaseQuantity(pet.id))}>+</button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => handleRemove(pet.id, pet.name)}
                >
                  Xóa
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            Tổng số sản phẩm: <strong>{totalQuantity}</strong>
          </div>

          <div className="checkout-section">
            <button className="checkout-btn" onClick={handleCheckout}>
              💳 Thanh toán ngay
            </button>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p>⏳ Đang xử lý ...</p>
        </div>
      )}
    </div>
  );
};

export default PetCartPage;
