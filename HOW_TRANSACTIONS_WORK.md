# How Transactions Work - Complete Guide

## What Are Transactions?

Transactions are automatic payment records created when you:
- Book a hostel and pay
- Pay advance amount
- Pay monthly rent
- Receive refunds

## How to Create a Transaction (Step-by-Step)

### For Students:

**Step 1: Book a Hostel**
1. Go to **Browse Hostels** from navbar
2. Click on any hostel
3. Click **"Book Now"** button
4. Fill in the booking form:
   - Check-in date
   - Check-out date
   - Room type
   - Number of guests

**Step 2: Complete Payment**
1. After submitting booking, you'll see payment modal
2. Click **"Proceed to Payment"**
3. Razorpay payment gateway opens
4. Complete the payment
5. ✅ **Transaction is created automatically!**

**Step 3: View Your Transaction**
1. Go to **Navbar → My Transactions**
2. You'll see your payment record
3. Details include:
   - Amount paid
   - Payment status
   - Transaction ID
   - Date and time
   - Hostel name

## Transaction Types

### 1. Advance Payment
- Initial booking payment
- Usually a percentage of total
- Status: Completed/Pending/Failed

### 2. Monthly Payment
- Regular rent payments
- Recurring transactions
- Status: Completed/Pending

### 3. Full Payment
- Complete payment upfront
- One-time transaction
- Status: Completed/Failed

### 4. Refund
- Money returned to you
- Negative transaction
- Status: Completed/Pending

## Transaction Status Explained

### ✅ Completed (Green)
- Payment successful
- Money transferred
- Booking confirmed

### ⏳ Pending (Yellow)
- Payment processing
- Awaiting confirmation
- Check back later

### ❌ Failed (Red)
- Payment unsuccessful
- Money not deducted
- Try again

## Where to Find Transactions

### 1. My Transactions Page
- **Navbar → My Transactions**
- See all your payments
- Filter and search
- Export to CSV

### 2. Dashboard Widget
- Shows last 3 transactions
- Quick overview
- Click "View All" for more

### 3. Booking Details
- Each booking shows related transactions
- Payment history
- Status updates

## Why You Don't See Transactions

### Common Reasons:

**1. No Bookings Made Yet**
```
Solution: Make a booking first
→ Browse Hostels → Select Hostel → Book Now → Pay
```

**2. Payment Not Completed**
```
Solution: Complete the payment process
→ Don't close payment window
→ Enter valid payment details
→ Confirm payment
```

**3. Booking Still Pending**
```
Solution: Wait for owner confirmation
→ Check "My Bookings" for status
→ Once confirmed, transaction appears
```

**4. Wrong User Role**
```
Solution: Make sure you're logged in as Student
→ Only students make payments
→ Owners receive payments
→ Admins monitor all
```

## Testing Transactions (For Development)

If you want to test the transaction feature:

### Option 1: Make a Real Booking
1. Browse hostels
2. Book any hostel
3. Use Razorpay test mode
4. Complete payment
5. Transaction created!

### Option 2: Use Test Payment
Razorpay Test Cards:
```
Card Number: 4111 1111 1111 1111
CVV: Any 3 digits
Expiry: Any future date
```

### Option 3: Manual Database Entry (Developers)
```javascript
// Add test transaction to MongoDB
{
  user: "your_user_id",
  hostel: "hostel_id",
  booking: "booking_id",
  amount: 5000,
  paymentType: "advance",
  paymentMethod: "razorpay",
  status: "completed",
  transactionId: "TXN123456",
  razorpayPaymentId: "pay_test123"
}
```

## Transaction Flow Diagram

```
Student Books Hostel
        ↓
Booking Created (Status: Pending)
        ↓
Payment Modal Opens
        ↓
Student Completes Payment
        ↓
Razorpay Processes Payment
        ↓
Backend Verifies Payment
        ↓
Transaction Created ✅
        ↓
Booking Status → Confirmed
        ↓
Transaction Visible in:
- My Transactions
- Dashboard
- Booking Details
```

## API Endpoints for Transactions

### Create Transaction
```
POST /api/transactions
Body: {
  hostel: "hostel_id",
  booking: "booking_id",
  amount: 5000,
  paymentType: "advance",
  paymentMethod: "razorpay",
  razorpayPaymentId: "pay_xxx",
  razorpayOrderId: "order_xxx"
}
```

### Get My Transactions
```
GET /api/transactions/my-transactions
Response: Array of transactions
```

### Verify Transaction
```
PUT /api/transactions/:id/verify
Body: {
  razorpaySignature: "signature"
}
```

## Transaction Details

Each transaction shows:
- **Amount**: ₹5,000
- **Type**: Advance Payment
- **Status**: Completed ✅
- **Method**: Razorpay
- **Transaction ID**: TXN123456
- **Date**: Nov 10, 2025, 3:30 PM
- **Hostel**: Sunrise Hostel, Mumbai

## Filtering Transactions

### By Status:
- All
- Completed (successful payments)
- Pending (processing)
- Failed (unsuccessful)

### By Type:
- All
- Advance (initial payment)
- Monthly (rent payments)
- Full (complete payment)
- Refund (money returned)

## Exporting Transactions

1. Go to **My Transactions**
2. Apply filters (optional)
3. Click **"Export CSV"**
4. File downloads automatically
5. Open in Excel/Google Sheets

CSV includes:
- Date
- Transaction ID
- Type
- Amount
- Status
- Method
- Hostel Name

## Troubleshooting

### Issue: "No transactions found"
**Solutions:**
1. Make a booking first
2. Complete the payment
3. Refresh the page
4. Check if you're logged in

### Issue: Transaction shows "Pending"
**Solutions:**
1. Wait a few minutes
2. Refresh the page
3. Check payment status in Razorpay
4. Contact support if stuck

### Issue: Payment completed but no transaction
**Solutions:**
1. Refresh the page
2. Check "My Bookings" for booking status
3. Look in dashboard widget
4. Check backend logs (developers)

### Issue: Can't export transactions
**Solutions:**
1. Make sure you have transactions
2. Try different browser
3. Check popup blockers
4. Use filters to reduce data

## For Owners

Owners see transactions differently:

### Owner Transactions Show:
- Payments received from students
- Revenue tracking
- Monthly income
- Transaction history

### Owner Can:
- View all incoming payments
- Filter by status/type
- Export for accounting
- Track revenue

## For Admins

Admins see all platform transactions:

### Admin View Includes:
- All user transactions
- Platform-wide revenue
- Transaction statistics
- Failed payment monitoring

### Admin Can:
- Monitor all payments
- Generate reports
- Export all data
- Track platform health

## Quick Start Guide

**Want to see transactions right now?**

1. **Make a Booking:**
   - Navbar → Browse Hostels
   - Select any hostel
   - Click "Book Now"

2. **Complete Payment:**
   - Fill booking form
   - Click "Proceed to Payment"
   - Use test card (if in test mode)
   - Complete payment

3. **View Transaction:**
   - Navbar → My Transactions
   - Your payment appears!

## Important Notes

- ✅ Transactions are created automatically
- ✅ You don't manually create transactions
- ✅ Every payment creates a transaction
- ✅ Transactions are permanent records
- ✅ You can export for your records
- ❌ You cannot delete transactions
- ❌ You cannot edit transactions
- ❌ Refunds create new transactions

## Need Help?

If you still don't see transactions:
1. Make sure you've completed a booking
2. Check payment was successful
3. Refresh the page
4. Check you're logged in as correct user
5. Look in dashboard widget
6. Check "My Bookings" for payment status

---

**Remember:** Transactions are automatic! Just book a hostel and complete payment - the transaction will appear automatically.
