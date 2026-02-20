'use client';
import { Fragment } from "react";
import { useState } from 'react';
import { formatPrice, formatDate, getStatusColor, getStatusLabel } from '@/utils/formatters';
import { updateOrderStatus } from '@/lib/firebase';
import { Eye, ChevronDown, Phone, MapPin, Package } from 'lucide-react';

export default function OrdersTable({ orders, onStatusUpdate }) {
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  const toggleExpand = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingStatus(orderId);
    const result = await updateOrderStatus(orderId, newStatus);

    if (result.success) {
      onStatusUpdate();
    } else {
      alert('Failed to update status');
    }

    setUpdatingStatus(null);
  };

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-12 text-center">
        <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
          <Package size={48} className="text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
        <p className="text-gray-600">Orders will appear here once customers place them</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Order
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Items
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Payment
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <Fragment key={order.id}>
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{order.orderNumber}</div>
                      <div className="text-sm text-gray-500">{formatDate(order.createdAt)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{order.customerName}</div>
                      <div className="text-sm text-gray-500">{order.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-900">{order.items.length} item(s)</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">
                      {formatPrice(order.totalAmount)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-700">{order.paymentMethod}</div>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      disabled={updatingStatus === order.id}
                      className={`text-xs font-semibold rounded-full px-3 py-1 border-0 cursor-pointer ${getStatusColor(
                        order.status
                      )}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleExpand(order.id)}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>

                {/* Expanded Details */}
                {expandedOrder === order.id && (
                  <tr>
                    <td colSpan="7" className="px-6 py-4 bg-gray-50">
                      <div className="space-y-4">
                        {/* Customer Details */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                            <Phone size={16} />
                            <span>Customer Details</span>
                          </h4>
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Name: </span>
                              <span className="font-medium text-gray-900">{order.customerName}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Phone: </span>
                              <span className="font-medium text-gray-900">{order.phone}</span>
                            </div>
                            <div className="md:col-span-2">
                              <span className="text-gray-600">Address: </span>
                              <span className="font-medium text-gray-900">{order.address}</span>
                            </div>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                            <Package size={16} />
                            <span>Order Items</span>
                          </h4>
                          <div className="space-y-2">
                            {order.items.map((item, index) => (
                              <div
                                key={index}
                                className="flex justify-between items-center bg-white p-3 rounded-lg"
                              >
                                <div>
                                  <div className="font-medium text-gray-900">{item.name}</div>
                                  <div className="text-sm text-gray-600">
                                    Qty: {item.quantity} × {formatPrice(item.price)}
                                  </div>
                                </div>
                                <div className="font-semibold text-gray-900">
                                  {formatPrice(item.quantity * item.price)}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-gray-200">
        {orders.map((order) => (
          <div key={order.id} className="p-4">
            <div className="space-y-3">
              {/* Order Header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900">{order.orderNumber}</div>
                  <div className="text-xs text-gray-500">{formatDate(order.createdAt)}</div>
                </div>
                <span className={`badge ${getStatusColor(order.status)} text-xs`}>
                  {getStatusLabel(order.status)}
                </span>
              </div>

              {/* Customer Info */}
              <div className="text-sm">
                <div className="font-medium text-gray-900">{order.customerName}</div>
                <div className="text-gray-600">{order.phone}</div>
              </div>

              {/* Order Summary */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{order.items.length} item(s)</span>
                <span className="font-bold text-gray-900">{formatPrice(order.totalAmount)}</span>
              </div>

              {/* Status Selector */}
              <select
                value={order.status}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                disabled={updatingStatus === order.id}
                className="input-field text-sm"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {/* View Details Button */}
              <button
                onClick={() => toggleExpand(order.id)}
                className="w-full btn-secondary flex items-center justify-center space-x-2 text-sm"
              >
                <Eye size={16} />
                <span>{expandedOrder === order.id ? 'Hide Details' : 'View Details'}</span>
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${expandedOrder === order.id ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Expanded Details */}
              {expandedOrder === order.id && (
                <div className="pt-3 border-t space-y-3">
                  {/* Address */}
                  <div>
                    <div className="text-xs font-semibold text-gray-600 mb-1">Delivery Address</div>
                    <div className="text-sm text-gray-900">{order.address}</div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <div className="text-xs font-semibold text-gray-600 mb-1">Payment Method</div>
                    <div className="text-sm text-gray-900">{order.paymentMethod}</div>
                  </div>

                  {/* Items */}
                  <div>
                    <div className="text-xs font-semibold text-gray-600 mb-2">Order Items</div>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="bg-gray-50 p-2 rounded-lg">
                          <div className="font-medium text-sm text-gray-900">{item.name}</div>
                          <div className="flex justify-between text-xs text-gray-600 mt-1">
                            <span>
                              Qty: {item.quantity} × {formatPrice(item.price)}
                            </span>
                            <span className="font-semibold">
                              {formatPrice(item.quantity * item.price)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}