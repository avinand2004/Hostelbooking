# Reviews & Transactions API Documentation

## Reviews API

### Create Review
**POST** `/api/reviews`
- **Auth Required**: Yes
- **Body**:
```json
{
  "hostelId": "hostel_id",
  "bookingId": "booking_id",
  "rating": 4.5,
  "comment": "Great hostel!",
  "cleanliness": 5,
  "facilities": 4,
  "location": 5,
  "valueForMoney": 4
}
```

### Get Hostel Reviews
**GET** `/api/reviews/hostel/:hostelId`
- **Auth Required**: No
- **Returns**: Reviews with statistics (avg ratings)

### Get My Reviews
**GET** `/api/reviews/my-reviews`
- **Auth Required**: Yes
- **Returns**: All reviews by logged-in user

### Update Review
**PUT** `/api/reviews/:id`
- **Auth Required**: Yes (must be review owner)
- **Body**: Same as create review

### Delete Review
**DELETE** `/api/reviews/:id`
- **Auth Required**: Yes (must be review owner or admin)

### Get All Reviews (Admin)
**GET** `/api/reviews`
- **Auth Required**: Yes (Admin only)

---

## Transactions API

### Create Transaction
**POST** `/api/transactions`
- **Auth Required**: Yes
- **Body**:
```json
{
  "bookingId": "booking_id",
  "amount": 5000,
  "paymentType": "advance",
  "paymentMethod": "razorpay",
  "razorpayOrderId": "order_id",
  "description": "Advance payment"
}
```

### Verify Transaction
**PUT** `/api/transactions/:id/verify`
- **Auth Required**: Yes
- **Body**:
```json
{
  "razorpayPaymentId": "payment_id",
  "razorpaySignature": "signature"
}
```

### Get My Transactions
**GET** `/api/transactions/my-transactions`
- **Auth Required**: Yes
- **Returns**: All transactions by logged-in user

### Get Transaction by ID
**GET** `/api/transactions/:id`
- **Auth Required**: Yes

### Get Transactions by Booking
**GET** `/api/transactions/booking/:bookingId`
- **Auth Required**: Yes

### Get All Transactions (Admin/Owner)
**GET** `/api/transactions?pageNumber=1`
- **Auth Required**: Yes (Admin or Owner)
- **Returns**: Paginated transactions

---

## Models

### Review Model
- hostel (ref: Hostel)
- user (ref: User)
- booking (ref: Booking)
- rating (1-5)
- comment
- cleanliness (1-5)
- facilities (1-5)
- location (1-5)
- valueForMoney (1-5)
- isVerified (boolean)

### Transaction Model
- booking (ref: Booking)
- user (ref: User)
- hostel (ref: Hostel)
- amount
- paymentType (advance, monthly, full, refund)
- paymentMethod (razorpay, cash, bank_transfer, upi)
- status (pending, completed, failed, refunded)
- razorpayOrderId
- razorpayPaymentId
- razorpaySignature
- transactionId (unique)
- description
- metadata
