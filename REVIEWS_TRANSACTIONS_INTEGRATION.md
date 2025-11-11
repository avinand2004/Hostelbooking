# Reviews & Transactions Integration Guide

## 🎉 What's Been Created

### Backend (Complete ✅)
- **Models**: `reviewModel.js`, `transactionModel.js`
- **Controllers**: `reviewController.js`, `transactionController.js`
- **Routes**: `reviewRoutes.js`, `transactionRoutes.js`
- **Middleware**: Updated `authMiddleware.js` with `adminOrOwner` function

### Frontend (Complete ✅)
- **Services**: `reviewService.js`, `transactionService.js`
- **Hooks**: `useReviews.js`, `useTransactions.js`
- **Components**:
  - `ReviewList.jsx` - Display reviews with ratings
  - `ReviewModal.jsx` - Create/edit reviews
  - `TransactionList.jsx` - Display transaction history
  - `TransactionDetails.jsx` - View detailed transaction info
  - `HostelReviewSection.jsx` - Complete review section for hostel pages
  - `BookingTransactions.jsx` - Transaction history for bookings
  - `Logo.jsx` - App logo component
- **Pages**:
  - `MyReviews.jsx` - Student's review management
  - `MyTransactions.jsx` - Student's transaction history

---

## 🚀 Quick Start

### 1. Backend Setup
The backend is already integrated! Routes are available at:
- `/api/reviews` - Review endpoints
- `/api/transactions` - Transaction endpoints

### 2. Frontend Routes
New routes added to App.jsx:
- `/student/my-reviews` - View and manage your reviews
- `/student/my-transactions` - View payment history

---

## 📖 Usage Examples

### Example 1: Add Reviews to Hostel Details Page

```jsx
// In Client/hostelapp/src/pages/student/HostelDetails.jsx
import HostelReviewSection from '../../components/HostelReviewSection'

function HostelDetails() {
  const { id } = useParams()
  const [hostel, setHostel] = useState(null)
  const [userBooking, setUserBooking] = useState(null)

  return (
    <Layout>
      {/* ... existing hostel details ... */}
      
      {/* Add Review Section */}
      <HostelReviewSection 
        hostelId={id}
        hostelName={hostel?.name}
        userBooking={userBooking}
      />
    </Layout>
  )
}
```

### Example 2: Add Transactions to Booking Details

```jsx
// In any booking details component
import BookingTransactions from '../../components/BookingTransactions'

function BookingDetails({ bookingId }) {
  return (
    <div>
      {/* ... existing booking info ... */}
      
      {/* Add Transaction History */}
      <BookingTransactions bookingId={bookingId} />
    </div>
  )
}
```

### Example 3: Create a Review After Booking

```jsx
import { useState } from 'react'
import ReviewModal from '../../components/ReviewModal'

function MyBookingCard({ booking }) {
  const [showReviewModal, setShowReviewModal] = useState(false)

  return (
    <div>
      {booking.status === 'confirmed' && (
        <button onClick={() => setShowReviewModal(true)}>
          Write Review
        </button>
      )}

      <ReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        hostelId={booking.hostel._id}
        bookingId={booking._id}
        hostelName={booking.hostel.name}
      />
    </div>
  )
}
```

### Example 4: Display Review Stats on Hostel Card

```jsx
import { Star } from 'lucide-react'
import { useReviews } from '../../hooks/useReviews'

function HostelCard({ hostel }) {
  const { reviewStats, getHostelReviews } = useReviews()

  useEffect(() => {
    getHostelReviews(hostel._id)
  }, [hostel._id])

  return (
    <div className="hostel-card">
      <h3>{hostel.name}</h3>
      
      {reviewStats && reviewStats.totalReviews > 0 && (
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="font-semibold">{reviewStats.avgRating}</span>
          <span className="text-gray-500">({reviewStats.totalReviews} reviews)</span>
        </div>
      )}
    </div>
  )
}
```

### Example 5: Create Transaction After Payment

```jsx
import { useTransactions } from '../../hooks/useTransactions'

function PaymentComponent({ booking }) {
  const { createTransaction, verifyTransaction } = useTransactions()

  const handlePayment = async (razorpayResponse) => {
    try {
      // Create transaction record
      const transaction = await createTransaction({
        bookingId: booking._id,
        amount: booking.advanceAmount,
        paymentType: 'advance',
        paymentMethod: 'razorpay',
        razorpayOrderId: razorpayResponse.razorpay_order_id,
        description: 'Advance payment for booking'
      })

      // Verify payment
      await verifyTransaction(transaction._id, {
        razorpayPaymentId: razorpayResponse.razorpay_payment_id,
        razorpaySignature: razorpayResponse.razorpay_signature
      })

      alert('Payment successful!')
    } catch (error) {
      console.error('Payment failed:', error)
    }
  }

  return (
    <button onClick={handlePayment}>
      Pay Now
    </button>
  )
}
```

---

## 🎨 Component Props Reference

### ReviewList
```jsx
<ReviewList hostelId="hostel_id_here" />
```

### ReviewModal
```jsx
<ReviewModal
  isOpen={boolean}
  onClose={() => {}}
  hostelId="hostel_id"
  bookingId="booking_id"
  hostelName="Hostel Name"
/>
```

### TransactionList
```jsx
// Show all user transactions
<TransactionList />

// Show transactions for specific booking
<TransactionList bookingId="booking_id" />
```

### TransactionDetails
```jsx
<TransactionDetails
  isOpen={boolean}
  onClose={() => {}}
  transactionId="transaction_id"
/>
```

### HostelReviewSection
```jsx
<HostelReviewSection
  hostelId="hostel_id"
  hostelName="Hostel Name"
  userBooking={bookingObject} // Optional, enables "Write Review" button
/>
```

### BookingTransactions
```jsx
<BookingTransactions bookingId="booking_id" />
```

---

## 🔌 API Endpoints

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/hostel/:hostelId` - Get hostel reviews
- `GET /api/reviews/my-reviews` - Get user's reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id/verify` - Verify payment
- `GET /api/transactions/my-transactions` - Get user's transactions
- `GET /api/transactions/:id` - Get transaction details
- `GET /api/transactions/booking/:bookingId` - Get booking transactions

---

## 🎯 Features

### Reviews
✅ Star ratings (1-5)
✅ Detailed ratings (cleanliness, facilities, location, value)
✅ Text comments
✅ Verified reviews (linked to confirmed bookings)
✅ One review per user per hostel
✅ Review statistics and averages
✅ Edit and delete reviews

### Transactions
✅ Multiple payment types (advance, monthly, full, refund)
✅ Payment method tracking (razorpay, cash, bank transfer, UPI)
✅ Transaction status (pending, completed, failed, refunded)
✅ Razorpay integration support
✅ Unique transaction IDs
✅ Automatic booking payment status updates
✅ Transaction history and details

---

## 🔐 Permissions

### Reviews
- **Students**: Can create, view, and delete their own reviews (no editing allowed)
- **All Users**: Can view hostel reviews (public)
- **Admin**: Can view and delete any review

### Transactions
- **Students**: Can view their own transactions
- **Owners**: Can view transactions for their properties
- **Admin**: Can view all transactions

---

## 💡 Tips

1. **Review Verification**: Reviews are automatically verified if the booking is confirmed
2. **Transaction Tracking**: Each transaction gets a unique ID for easy tracking
3. **Payment Integration**: Transactions work seamlessly with Razorpay
4. **Responsive Design**: All components are mobile-friendly
5. **Error Handling**: Built-in error handling with console logging

---

## 🎨 Customization

### Styling
All components use Tailwind CSS. Customize colors and styles by modifying the className props.

### Icons
Using `lucide-react` icons. Replace with your preferred icon library if needed.

### Toast Notifications
Currently using console.log. Install `react-hot-toast` for better notifications:
```bash
npm install react-hot-toast
```

Then update the hooks to use toast instead of console.log.

---

## 📝 Next Steps

1. **Add to Navigation**: Update your navbar to include links to:
   - `/student/my-reviews`
   - `/student/my-transactions`

2. **Integrate with Existing Pages**:
   - Add `HostelReviewSection` to hostel details pages
   - Add `BookingTransactions` to booking details
   - Add review prompts after successful bookings

3. **Enhance Payment Flow**:
   - Create transactions when payments are initiated
   - Verify transactions after Razorpay confirmation
   - Show transaction history in user dashboard

4. **Add Notifications**:
   - Install and configure toast notifications
   - Add success/error messages for better UX

---

## 🐛 Troubleshooting

**Reviews not showing?**
- Check if hostelId is being passed correctly
- Verify backend routes are accessible
- Check browser console for errors

**Transactions not creating?**
- Ensure booking exists and user is authenticated
- Verify payment data is complete
- Check transaction service API calls

**Can't write review?**
- User must have a confirmed booking
- User can only review once per hostel
- Check if bookingId is provided

---

## ✨ Success!

You now have a complete review and transaction system integrated into your hostel booking app! 🎉

For questions or issues, check the console logs or review the component source code.
