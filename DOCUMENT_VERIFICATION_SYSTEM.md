# 🏠 Hostel Owner & Student Verification System

A secure **verification system** built for a **Student Hostel Booking Platform**. It ensures that only **verified hostel owners** can list hostels and only **real college students** can book them.

---

## 🚀 Overview

This module adds a **two-role verification flow**:
- **Hostel Owners** must verify their identity and property ownership before managing hostels
- **College Students** must verify their college affiliation before booking rooms

Built using the **MERN Stack** (MongoDB, Express, React, Node.js) for easy integration into any web app.

---

## 🔑 Features

### 👨‍💼 Hostel Owner Verification
- Role selection during registration (`owner`)
- Upload required documents:
  - Government ID (Aadhar / PAN / Passport)
  - Property proof (rental agreement / electricity bill / property papers)
- Admin reviews uploaded files and approves/rejects
- Verified owners get a ✅ **"Verified Owner"** badge
- Can only list hostels after verification

### 🎓 College Student Verification
- Role selection during registration (`student`)
- Upload required documents:
  - Student ID card (College ID)
  - Bonafide certificate / admission proof
  - Government ID (Aadhar / PAN / Passport)
- Admin reviews documents and approves/rejects
- Verified students get a 🪪 **"Verified Student"** badge
- Can only book hostels after verification

---

## 🗂️ Data Models

### User Model (Enhanced)
```javascript
{
  // Existing fields...
  name: String,
  email: String,
  password: String,
  role: 'student' | 'owner' | 'admin',
  
  // NEW: Document Verification Fields
  documents: {
    // For Students
    studentId: {
      url: String,
      publicId: String,
      uploadedAt: Date
    },
    bonafide: {
      url: String,
      publicId: String,
      uploadedAt: Date
    },
    govtId: {
      url: String,
      publicId: String,
      uploadedAt: Date
    },
    // For Owners
    propertyProof: {
      url: String,
      publicId: String,
      uploadedAt: Date
    }
  },
  verificationStatus: 'pending' | 'submitted' | 'approved' | 'rejected',
  verificationNotes: String,
  verifiedAt: Date,
  verifiedBy: ObjectId (ref: User)
}
```

---

## 📋 Verification Flow

### For Students:
```
1. Student signs up → verificationStatus: 'pending'
        ↓
2. Redirected to verification page
        ↓
3. Upload documents (Student ID, Bonafide, Govt ID)
        ↓
4. verificationStatus: 'submitted'
        ↓
5. Admin reviews documents
        ↓
6. Admin approves → verificationStatus: 'approved'
        ↓
7. Student can access dashboard and book hostels
```

### For Owners:
```
1. Owner signs up → verificationStatus: 'pending'
        ↓
2. Redirected to verification page
        ↓
3. Upload documents (Govt ID, Property Proof)
        ↓
4. verificationStatus: 'submitted'
        ↓
5. Admin reviews documents
        ↓
6. Admin approves → verificationStatus: 'approved'
        ↓
7. Owner can access dashboard and list hostels
```

---

## 🛠️ Backend Implementation

### Controllers Created:
**`Backend/controllers/documentController.js`**
- `uploadDocuments` - Upload user documents
- `getMyDocuments` - Get current user's documents
- `getPendingVerifications` - Get all pending verifications (Admin)
- `getAllVerifications` - Get all verifications (Admin)
- `approveVerification` - Approve user verification (Admin)
- `rejectVerification` - Reject user verification (Admin)
- `getUserVerificationStatus` - Get specific user status (Admin)

### Routes Created:
**`Backend/routes/documentRoutes.js`**
```javascript
POST   /api/documents/upload           // Upload documents
GET    /api/documents/my-documents     // Get my documents
GET    /api/documents/pending          // Get pending (Admin)
GET    /api/documents/all              // Get all (Admin)
PUT    /api/documents/approve/:id      // Approve (Admin)
PUT    /api/documents/reject/:id       // Reject (Admin)
GET    /api/documents/status/:id       // Get status (Admin)
```

### Model Updates:
**`Backend/models/userModel.js`**
- Added `documents` object with nested fields
- Added `verificationStatus` enum field
- Added `verificationNotes` for admin feedback
- Added `verifiedAt` timestamp
- Added `verifiedBy` reference to admin

---

## 🎨 Frontend Implementation

### Components Created:

#### 1. **DocumentUploadModal.jsx**
- Modal for uploading documents
- File validation (max 5MB, JPG/PNG/PDF only)
- Preview uploaded files
- Upload progress indicator
- Role-based document requirements

#### 2. **VerificationPendingPage.jsx**
- Shows verification status
- Different UI for each status:
  - **Pending**: Upload documents button
  - **Submitted**: Waiting message with refresh
  - **Approved**: Redirect to dashboard
  - **Rejected**: Resubmit with admin feedback
- Logout option

#### 3. **VerificationGuard.jsx**
- Route protection component
- Checks verification status before allowing access
- Redirects unverified users to verification page
- Admin bypass (no verification needed)

#### 4. **VerificationManagement.jsx** (Admin)
- View all pending verifications
- View all verifications (approved/rejected)
- View user documents in modal
- Approve/reject with notes
- Real-time status updates

### Services Created:
**`Client/hostelapp/src/api/services/documentService.js`**
- API calls for document operations
- Handles all verification endpoints

---

## 🔐 Security Features

### File Upload Security:
- File size limit: 5MB
- Allowed formats: JPG, PNG, PDF only
- Server-side validation
- Secure file storage (Cloudinary/AWS S3)

### Access Control:
- Students can only upload their own documents
- Owners can only upload their own documents
- Only admins can approve/reject verifications
- Protected routes with authentication middleware

### Data Privacy:
- Documents only visible to user and admin
- Secure document URLs
- Encrypted storage
- GDPR compliant

---

## 📱 User Interface

### Verification Pending Page:
- **Status: Pending**
  - Yellow theme
  - Upload documents button
  - List of required documents
  - File format guidelines

- **Status: Submitted**
  - Blue theme
  - Waiting animation
  - Refresh status button
  - Timeline of next steps

- **Status: Approved**
  - Green theme
  - Success message
  - Go to dashboard button
  - Congratulations animation

- **Status: Rejected**
  - Red theme
  - Admin feedback displayed
  - Resubmit documents button
  - Clear rejection reasons

### Admin Verification Panel:
- **Pending Tab**
  - List of users awaiting verification
  - User details (name, email, role, date)
  - View documents button

- **All Verifications Tab**
  - Complete history
  - Filter by status
  - Search functionality

- **Document View Modal**
  - Side-by-side document preview
  - Approve/reject buttons
  - Notes textarea
  - Full document view links

---

## 🧪 Testing Guide

### Test Student Verification:
1. **Sign up as student**
   ```
   Name: Test Student
   Email: student@test.com
   Password: Test@123
   Role: Student
   ```

2. **Upload Documents**
   - Student ID: Upload college ID card
   - Bonafide: Upload bonafide certificate
   - Government ID: Upload Aadhar/PAN

3. **Check Status**
   - Should show "Submitted" status
   - Wait for admin approval

4. **Admin Approval**
   - Login as admin
   - Go to Verification Management
   - View documents
   - Approve verification

5. **Access Dashboard**
   - Student can now access dashboard
   - Can browse and book hostels

### Test Owner Verification:
1. **Sign up as owner**
   ```
   Name: Test Owner
   Email: owner@test.com
   Password: Test@123
   Role: Owner
   ```

2. **Upload Documents**
   - Government ID: Upload Aadhar/PAN
   - Property Proof: Upload rental agreement

3. **Check Status**
   - Should show "Submitted" status

4. **Admin Approval**
   - Login as admin
   - Approve verification

5. **Access Dashboard**
   - Owner can now list hostels

---

## 🚀 Integration Steps

### Step 1: Update Routes
Add verification guard to protected routes:

```javascript
// In App.jsx or routes file
import VerificationGuard from './components/VerificationGuard'

// Wrap protected routes
<Route path="/student/dashboard" element={
  <PrivateRoute>
    <VerificationGuard>
      <StudentDashboard />
    </VerificationGuard>
  </PrivateRoute>
} />

<Route path="/owner/dashboard" element={
  <PrivateRoute>
    <VerificationGuard>
      <OwnerDashboard />
    </VerificationGuard>
  </PrivateRoute>
} />
```

### Step 2: Add Verification Route
```javascript
<Route path="/verification-pending" element={
  <PrivateRoute>
    <VerificationPendingPage />
  </PrivateRoute>
} />
```

### Step 3: Add Admin Route
```javascript
<Route path="/admin/verifications" element={
  <PrivateRoute>
    <AdminRoute>
      <VerificationManagement />
    </AdminRoute>
  </PrivateRoute>
} />
```

### Step 4: Update Login Flow
After successful login, check verification status:
```javascript
// In login handler
if (userInfo.role !== 'admin' && userInfo.verificationStatus !== 'approved') {
  navigate('/verification-pending')
} else {
  navigate('/dashboard')
}
```

---

## 📊 Database Queries

### Get Pending Verifications:
```javascript
User.find({ verificationStatus: 'submitted' })
  .select('name email role documents verificationStatus createdAt')
  .sort({ createdAt: -1 })
```

### Approve Verification:
```javascript
User.findByIdAndUpdate(userId, {
  verificationStatus: 'approved',
  verificationNotes: notes,
  verifiedAt: new Date(),
  verifiedBy: adminId
})
```

### Check User Verification:
```javascript
User.findById(userId)
  .select('verificationStatus documents verificationNotes')
```

---

## 🎯 Benefits

### For Platform:
- ✅ Ensures genuine users
- ✅ Reduces fraud and fake listings
- ✅ Builds trust in the platform
- ✅ Legal compliance
- ✅ Quality control

### For Students:
- ✅ Safe booking experience
- ✅ Verified hostel owners
- ✅ Authentic properties
- ✅ Secure transactions

### For Owners:
- ✅ Verified student tenants
- ✅ Reduced risk
- ✅ Professional platform
- ✅ Trust badge

---

## 🔄 Future Enhancements

### Planned Features:
1. **Email Notifications**
   - Notify users on status change
   - Reminder emails for pending uploads

2. **Document Expiry**
   - Set expiry dates for documents
   - Auto-request renewal

3. **Bulk Approval**
   - Approve multiple users at once
   - Batch processing

4. **Advanced Verification**
   - AI-powered document validation
   - OCR for automatic data extraction
   - Face matching with ID

5. **Verification Levels**
   - Basic verification (documents only)
   - Advanced verification (video call)
   - Premium verification (background check)

---

## 📞 Support

### Common Issues:

**Q: Documents not uploading?**
A: Check file size (max 5MB) and format (JPG/PNG/PDF only)

**Q: Verification taking too long?**
A: Admin reviews within 24-48 hours. Contact support if delayed.

**Q: Rejected verification?**
A: Read admin feedback carefully and resubmit correct documents.

**Q: Can't access dashboard?**
A: Ensure your verification status is "approved"

---

## 📝 Summary

### Files Created:
**Backend:**
- `Backend/controllers/documentController.js`
- `Backend/routes/documentRoutes.js`
- `Backend/models/userModel.js` (updated)

**Frontend:**
- `Client/hostelapp/src/components/DocumentUploadModal.jsx`
- `Client/hostelapp/src/components/VerificationGuard.jsx`
- `Client/hostelapp/src/pages/VerificationPendingPage.jsx`
- `Client/hostelapp/src/pages/admin/VerificationManagement.jsx`
- `Client/hostelapp/src/api/services/documentService.js`

### API Endpoints:
- POST `/api/documents/upload`
- GET `/api/documents/my-documents`
- GET `/api/documents/pending`
- GET `/api/documents/all`
- PUT `/api/documents/approve/:id`
- PUT `/api/documents/reject/:id`
- GET `/api/documents/status/:id`

### Verification Statuses:
- `pending` - User registered, no documents uploaded
- `submitted` - Documents uploaded, awaiting review
- `approved` - Verified by admin, full access granted
- `rejected` - Documents rejected, needs resubmission

---

**🎉 The verification system is now complete and ready for testing!**

Test the flow:
1. Sign up as student/owner
2. Upload documents
3. Login as admin
4. Approve verification
5. Access dashboard

For questions or issues, contact the development team.
