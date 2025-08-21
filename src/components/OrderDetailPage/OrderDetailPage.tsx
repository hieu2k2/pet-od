import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './OrderDetailPage.css';

const OrderDetailPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { order, customer } = location.state || {};
  const [isLoading, setIsLoading] = useState(false);

  const formatDateTime = (isoDate: string) => {
    const date = new Date(isoDate);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}/${month}/${year} : ${hours}:${minutes}`;
  };

  const handleBackHome = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (!order || !customer) {
    return (
      <div className="order-detail-container">
        <h2>❌ Không tìm thấy thông tin đơn hàng</h2>
        <div className="button-wrapper">
          <button onClick={handleBackHome} disabled={isLoading}>
            {isLoading ? '⏳ Đang quay về...' : '🏠 Quay về trang chủ'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-detail-container">
      <h2>🎉 Đơn hàng đã được đặt thành công!</h2>
      <div className="order-card">
        <p><strong>Mã đơn hàng:</strong> {order.id}</p>
        <p><strong>ID thú cưng:</strong> {order.petId}</p>
        <p><strong>Số lượng:</strong> {order.quantity}</p>
        <p><strong>Ngày giao dự kiến:</strong> {formatDateTime(order.shipDate)}</p>
        <p><strong>Trạng thái:</strong> {order.status}</p>
        <p><strong>Hoàn tất:</strong> {order.complete ? '✅ Có' : '❌ Không'}</p>
        <hr />
        <p><strong>Người nhận:</strong> {customer.name}</p>
        <p><strong>SĐT:</strong> {customer.phone}</p>
        <p><strong>Email:</strong> {customer.email}</p>
        <p><strong>Địa chỉ:</strong> {customer.address}</p>
        <div role="alert" className="notification">
          Sau khi đơn hàng đã được đặt thành công chúng tôi sẽ liên hệ thông báo giá bán cho khách hàng, vui lòng để ý điện thoại để nhận thông tin.
        </div>
        <div className="button-wrapper">
          <button onClick={handleBackHome} disabled={isLoading}>
            {isLoading ? '⏳ Đang quay về...' : '🏠 Quay về trang chủ'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
