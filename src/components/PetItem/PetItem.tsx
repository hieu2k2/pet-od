import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/reducers/cartReducer';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Pet {
  id: number;
  name: string;
  status: string;
  image?: string;
  category?: {
    id: number;
    name: string;
  };
}

interface PetItemProps {
  pet: Pet;
  onSelect?: () => void;
}

const PetItem: React.FC<PetItemProps> = ({ pet, onSelect }) => {
  const dispatch = useDispatch();
  const [isAdding, setIsAdding] = useState(false);

  const defaultImage = 'https://cdn-icons-png.flaticon.com/512/616/616408.png';
  const imageUrl = pet.image || defaultImage;

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      dispatch(addToCart(pet));
      setIsAdding(false);
      onSelect?.();
    }, 400);
  };

  return (
    <div className="pet-item">
      <div className="pet-image-wrapper">
        <img
          src={imageUrl}
          alt={pet.name}
          className="pet-image"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
      <h3>{pet.name}</h3>
      <p>ID: {pet.id}</p>
      <p>Danh mục: {pet.category?.name ?? 'Không xác định'}</p>
      <p>Trạng thái: {pet.status}</p>
      <p>Giá bán: <strong>Liên hệ</strong></p>

      <button onClick={handleAddToCart} disabled={isAdding}>
        {isAdding ? '⏳ Đang thêm...' : '🛒 Thêm vào giỏ'}
      </button>
    </div>
  );
};

export default PetItem;
