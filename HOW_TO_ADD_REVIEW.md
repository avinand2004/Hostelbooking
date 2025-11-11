# How to Add a Review - Complete Guide

## Prerequisites

Before you can add a review, you need:
1. ✅ Be logged in as a **Student**
2. ✅ Have a **confirmed booking** for the hostel
3. ✅ Not have already reviewed that hostel (one review per hostel per student)

## Method 1: From Hostel Details Page (Recommended)

### Step-by-Step:

1. **Navigate to Hostel Details**
   - Go to "Browse Hostels" from the navbar
   - Click on any hostel to view its details
   - Scroll down to the "Reviews & Ratings" section

2. **Check if You Can Review**
   - If you have a confirmed booking, you'll see a **"Write Review"** button
   - If you don't see the button, you need to book and confirm a stay first

3. **Click "Write Review"**
   - A modal will open with the review form

4. **Fill Out the Review Form**

   **Required Fields:**
   - **Overall Rating** (1-5 stars) - Click on the stars to rate
   - **Your Review** - Write your experience (text area)

   **Optional Detailed Ratings:**
   - **Cleanliness** (1-5 stars)
   - **Facilities** (1-5 stars)
   - **Location** (1-5 stars)
   - **Value for Money** (1-5 stars)

5. **Submit Your Review**
   - Click the **"Submit Review"** button
   - Your review will be posted immediately
   - The modal will close automatically

## Method 2: From My Reviews Page

### Step-by-Step:

1. **Navigate to My Reviews**
   - Click on your profile or go to navbar
   - Select **"My Reviews"**

2. **View Your Reviews**
   - You'll see all reviews you've written
   - You can delete your reviews if needed

## Review Form Details

### Overall Rating (Required)
```
⭐⭐⭐⭐⭐ (Click to select 1-5 stars)
```
- 1 star = Poor
- 2 stars = Fair
- 3 stars = Good
- 4 stars = Very Good
- 5 stars = Excellent

### Your Review (Required)
```
Share your experience...
(Minimum text required)
```
Example: "Great hostel with clean rooms and friendly staff. The location is perfect for students!"

### Detailed Ratings (Optional)

**Cleanliness:**
- Rate the cleanliness of rooms, bathrooms, and common areas

**Facilities:**
- Rate the quality of amenities (WiFi, kitchen, laundry, etc.)

**Location:**
- Rate the convenience of location (proximity to college, transport, etc.)

**Value for Money:**
- Rate if the price is worth the services provided

## Review Rules & Restrictions

### ✅ You CAN:
- Write one review per hostel
- Rate from 1 to 5 stars
- Include detailed category ratings
- Delete your own review
- Edit your review (by deleting and rewriting)

### ❌ You CANNOT:
- Review without a confirmed booking
- Write multiple reviews for the same hostel
- Review as an Owner or Admin (only Students can review)
- Submit a review without an overall rating

## What Happens After Submission?

1. **Immediate Display**
   - Your review appears on the hostel details page
   - It shows as "Verified" (because you had a confirmed booking)

2. **Owner Can Reply**
   - The hostel owner can reply to your review
   - You'll see the owner's response below your review

3. **Visible to Everyone**
   - All users can see your review
   - Your name and rating are displayed
   - Helps other students make informed decisions

## Review Display Example

```
┌─────────────────────────────────────────────────────┐
│ 👤 John Doe                    ⭐⭐⭐⭐⭐ Verified │
│                                                     │
│ "Great hostel with clean rooms and friendly staff. │
│  The location is perfect for students!"            │
│                                                     │
│ Cleanliness: 5/5  Facilities: 4/5                 │
│ Location: 5/5     Value: 4/5                       │
│                                                     │
│ ┌─────────────────────────────────────────────┐   │
│ │ 💬 Owner's Response                         │   │
│ │ Thank you for your feedback!                │   │
│ └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

## Viewing Your Reviews

### From My Reviews Page:
1. Go to **Navbar → My Reviews**
2. See all your reviews in one place
3. Each review shows:
   - Hostel name and location
   - Your rating and comment
   - Date posted
   - Detailed ratings
   - Delete button

### From Dashboard:
- Your recent reviews appear in the "My Reviews" widget
- Shows last 3 reviews with quick access

## Deleting a Review

1. Go to **"My Reviews"** page
2. Find the review you want to delete
3. Click the **trash icon** (🗑️)
4. Confirm deletion
5. Review is permanently removed

## Common Issues & Solutions

### Issue: "Write Review" button not showing
**Solution:** 
- Make sure you have a confirmed booking for that hostel
- Check your booking status in "My Bookings"
- Only confirmed bookings allow reviews

### Issue: "You have already reviewed this hostel"
**Solution:**
- You can only write one review per hostel
- Delete your existing review first if you want to write a new one
- Go to "My Reviews" to manage your reviews

### Issue: Can't submit without rating
**Solution:**
- Overall rating is mandatory
- Click on the stars to select a rating (1-5)
- Detailed ratings are optional

### Issue: Review not appearing
**Solution:**
- Refresh the page
- Check "My Reviews" to confirm it was submitted
- Make sure you clicked "Submit Review" button

## API Endpoints Used

For developers:
```javascript
// Create Review
POST /api/reviews
Body: {
  hostelId: "...",
  bookingId: "...",
  rating: 5,
  comment: "Great hostel!",
  cleanliness: 5,
  facilities: 4,
  location: 5,
  valueForMoney: 4
}

// Get My Reviews
GET /api/reviews/my-reviews

// Delete Review
DELETE /api/reviews/:reviewId
```

## Tips for Writing Good Reviews

1. **Be Specific**
   - Mention specific aspects (cleanliness, staff, location)
   - Give examples of what you liked or didn't like

2. **Be Honest**
   - Share your genuine experience
   - Help other students make informed decisions

3. **Be Constructive**
   - If you had issues, explain them clearly
   - Suggest improvements if possible

4. **Be Respectful**
   - Avoid offensive language
   - Focus on facts, not personal attacks

5. **Include Details**
   - Mention the room type you stayed in
   - Talk about facilities you used
   - Describe the neighborhood

## Example Good Review

```
⭐⭐⭐⭐⭐ (5 stars)

"I stayed at Sunrise Hostel for 6 months during my college semester. 
The rooms are spacious and well-maintained. The WiFi is fast and 
reliable, which was crucial for my online classes. The location is 
excellent - just 10 minutes walk from the college campus. The staff 
is friendly and responsive to any issues. The only minor downside is 
that the kitchen gets crowded during dinner time, but overall, it's 
an excellent place for students!"

Cleanliness: 5/5
Facilities: 4/5
Location: 5/5
Value for Money: 5/5
```

## Need Help?

If you encounter any issues:
1. Check your booking status first
2. Make sure you're logged in as a Student
3. Refresh the page and try again
4. Contact support if the problem persists

---

**Remember:** Your reviews help other students find the best hostels. Be honest, detailed, and helpful!
