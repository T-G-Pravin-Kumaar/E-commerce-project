import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Payment.css'; // Import CSS for styling

export default function Payment({ cartItems, setCartItems }) {
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('');
    const [paymentInfo, setPaymentInfo] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        upiId: '',
        phoneNumber: '',
    });

    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/'); // Redirect if cart is empty
        }
    }, [cartItems, navigate]);

    function handlePayment(e) {
        e.preventDefault();

        if (!paymentMethod) {
            toast.error('Please select a payment method!', { autoClose: 2000 });
            return;
        }

        let message = '';

        switch (paymentMethod) {
            case 'cod':
                message = '✅ Order placed successfully! Pay on delivery.';
                break;
            case 'gpay':
                message = `✅ Payment Successful via Google Pay (UPI: ${paymentInfo.upiId})`;
                break;
            case 'card':
                message = '✅ Payment Successful via Credit/Debit Card!';
                break;
            default:
                message = '❌ Payment method not selected!';
        }

        toast.success(message, { autoClose: 2000 });

        setTimeout(() => {
            setCartItems([]); // Clear the cart after payment
            navigate('/'); // Redirect to home
        }, 3000);
    }

    return (
        <div className="payment-container">
            <ToastContainer theme="dark" position="top-center" />

            <h2 className="payment-title">Choose Payment Method</h2>

            {/* Payment Method Selection */}
            <div className="payment-method">
                <select
                    className="payment-dropdown"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                >
                    <option value="">Select Payment Method</option>
                    <option value="cod">Cash on Delivery</option>
                    <option value="gpay">Google Pay</option>
                    <option value="card">Credit/Debit Card</option>
                </select>
            </div>

            {/* Dynamic Payment Options */}
            {paymentMethod === 'cod' && (
                <div className="payment-message success">
                    <h4>Cash on Delivery Selected</h4>
                    <p>Pay when you receive the product.</p>
                </div>
            )}

            {paymentMethod === 'gpay' && (
                <div className="payment-input">
                    <label>Enter UPI ID or Phone Number</label>
                    <input
                        type="text"
                        className="input-field"
                        value={paymentInfo.upiId}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, upiId: e.target.value })}
                        placeholder="example@upi or phone number"
                        required
                    />
                </div>
            )}

            {paymentMethod === 'card' && (
                <div className="payment-card-details">
                    <div className="payment-input">
                        <label>Card Number</label>
                        <input
                            type="text"
                            className="input-field"
                            value={paymentInfo.cardNumber}
                            onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                            placeholder="1234 5678 9012 3456"
                            required
                        />
                    </div>

                    <div className="payment-input-group">
                        <div className="payment-input">
                            <label>Expiry Date</label>
                            <input
                                type="text"
                                className="input-field"
                                placeholder="MM/YY"
                                value={paymentInfo.expiryDate}
                                onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                                required
                            />
                        </div>

                        <div className="payment-input">
                            <label>CVV</label>
                            <input
                                type="password"
                                className="input-field"
                                value={paymentInfo.cvv}
                                onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                                placeholder="123"
                                required
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Submit Button */}
            <button className="payment-button" onClick={handlePayment}>
                Confirm Payment
            </button>
        </div>
    );
}
