# 🚀 Document Verification System - Quick Setup Guide

## ✅ What's Been Created

### Backend Files:
1. ✅ `Backend/models/userModel.js` - Updated with verification fields
2. ✅ `Backend/controllers/documentController.js` - Document upload & verification logic
3. ✅ `Backend/routes/documentRoutes.js` - API routes for documents
4. ✅ `Backend/index.js` - Updated with document routes

### Frontend Files:
1. ✅ `Client/hostelapp/src/components/DocumentUploadModal.jsx` - Upload modal
2. ✅ `Client/hostelapp/src/components/VerificationGuard.jsx` - Route protection
3. ✅ `Client/hostelapp/src/pages/VerificationPendingPage.jsx` - Verification status page
4. ✅ `Client/hostelapp/src/pages/admin/VerificationManagement.jsx` - Admin panel
5. ✅ `Client/hostelapp/src/api/services/documentService.js` - API service

---

## 🔧 Integration Steps

### Step 1: Update App Routes
Add these routes to your `App.jsx` or routing file:

```javascript
import VerificationPendingPage from './pages/VerificationPendingPage'
import VerificationManagement from './pages/admin/VerificationManagement'
import VerificationGuard from './components/VerificationGuard'

// Add verification pending route
<Route path="/verification-pending" element={
  <PrivateRoute>
    <VerificationPendingPage />
  </PrivateRoute>
} />

// Add admin verification management route
<Route path="/admin/verifications" element={
  <PrivateRoute>
    <AdminRoute>
      <VerificationManagement />
    </AdminRoute>
  </PrivateRoute>
} />

// Wrap existing dashboard routes with VerificationGuard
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

// Wrap all student routes
<Route path="/student/*" element={
  <PrivateRoute>
    <VerificationGuard>
      <StudentRoutes />
    </VerificationGuard>
  </PrivateRoute>
} />

// Wrap all owner routes
<Route path="/owner/*" element={
  <PrivateRoute>
    <VerificationGuard>
      <OwnerRoutes />
    </VerificationGuard>
  </PrivateRoute>
} />
```

### Step 2: Update Login Flow
In your login handler (after successful login):

```javascript
// After login success
if (userInfo.role !== 'admin') {
  // Check verification status
  const verificationData = await documentService.getMyDocuments()
  
  if (verificationData.verificationStatus !== 'approved') {
    navigate('/verification-pending')
    return
  }
}

// If admin or verified, go to dashboard
const dashboardPath = userInfo.role === 'student' ? '/student/dashboard' : 
                     userInfo.role === 'owner' ? '/owner/dashboard' : 
                     '/admin/dashboard'
navigate(dashboardPath)
```

### Step 3: Update Signup Flow
After successful signup, redirect to verification:

```javascript
// After signup success
if (userInfo.role !== 'admin') {
  navigate('/verification-pending')
} else {
  navigate('/admin/dashboard')
}
```

### Step 4: Add Admin Menu Item
In your admin sidebar/navigation:

```javascript
<Link to="/admin/verifications" className="nav-link">
  <FileCheck className="w-5 h-5" />
  Document Verification
</Link>
```

---

## 🧪 Testing Instructions

### Test 1: Student Verification Flow

1. **Sign Up as Student**
   ```
   Navigate to: /signup
   Fill form:
     - Name: Test Student
     - Email: student@test.com
     - Password: Test@123
     - Role: Student
   Submit
   ```

2. **Upload Documents**
   ```
   Should redirect to: /verification-pending
   Click "Upload Documents"
   Upload:
     - Student ID (image/PDF)
     - Bonafide Certificate (image/PDF)
     - Government ID (image/PDF)
   Submit
   ```

3. **Check Status**
   ```
   Status should change to "Submitted"
   See waiting message
   ```

4. **Admin Approval**
   ```
   Login as admin
   Navigate to: /admin/verifications
   Click "Pending" tab
   Find "Test Student"
   Click "View Documents"
   Review documents
   Click "Approve"
   Add notes (optional)
   Confirm
   ```

5. **Access Dashboard**
   ```
   Logout admin
   Login as student
   Should redirect to: /student/dashboard
   Can now browse and book hostels
   ```

### Test 2: Owner Verification Flow

1. **Sign Up as Owner**
   ```
   Navigate to: /signup
   Fill form:
     - Name: Test Owner
     - Email: owner@test.com
     - Password: Test@123
     - Role: Owner
   Submit
   ```

2. **Upload Documents**
   ```
   Should redirect to: /verification-pending
   Click "Upload Documents"
   Upload:
     - Government ID (image/PDF)
     - Property Proof (image/PDF)
   Submit
   ```

3. **Admin Approval**
   ```
   Login as admin
   Navigate to: /admin/verifications
   Approve owner verification
   ```

4. **Access Dashboard**
   ```
   Login as owner
   Should redirect to: /owner/dashboard
   Can now list hostels
   ```

### Test 3: Rejection Flow

1. **Upload Documents**
   ```
   Sign up as student/owner
   Upload documents
   ```

2. **Admin Rejection**
   ```
   Login as admin
   Navigate to: /admin/verifications
   Click "View Documents"
   Click "Reject"
   Enter reason: "Documents are not clear, please upload better quality images"
   Confirm
   ```

3. **Resubmit**
   ```
   Login as user
   Should see rejection message
   See admin feedback
   Click "Resubmit Documents"
   Upload new documents
   Submit
   ```

---

## 🔍 Verification Checklist

### Backend:
- [ ] User model updated with verification fields
- [ ] Document controller created
- [ ] Document routes created
- [ ] Routes registered in index.js
- [ ] Backend server restarted
- [ ] MongoDB connected

### Frontend:
- [ ] DocumentUploadModal component created
- [ ] VerificationPendingPage created
- [ ] VerificationGuard component created
- [ ] VerificationManagement (admin) created
- [ ] documentService created
- [ ] Routes added to App.jsx
- [ ] Login flow updated
- [ ] Signup flow updated
- [ ] Frontend server restarted

### Testing:
- [ ] Student can sign up
- [ ] Student redirected to verification page
- [ ] Student can upload documents
- [ ] Admin can see pending verifications
- [ ] Admin can approve verification
- [ ] Admin can reject verification
- [ ] Approved student can access dashboard
- [ ] Rejected student sees feedback
- [ ] Owner verification works
- [ ] Verification guard blocks unverified users

---

## 🎯 Expected Behavior

### For New Users (Student/Owner):
1. Sign up → Redirect to `/verification-pending`
2. See "Upload Documents" button
3. Upload required documents
4. See "Verification Pending" message
5. Wait for admin approval
6. After approval → Access dashboard

### For Admins:
1. Login → Access admin dashboard
2. Navigate to "Document Verification"
3. See list of pending verifications
4. Click "View Documents"
5. Review uploaded documents
6. Approve or reject with notes
7. User notified of status change

### For Verified Users:
1. Login → Redirect to dashboard
2. Full access to all features
3. Can book hostels (students)
4. Can list hostels (owners)

### For Unverified Users:
1. Try to access dashboard → Redirect to `/verification-pending`
2. Try to access any protected route → Redirect to verification
3. Cannot book hostels
4. Cannot list hostels

---

## 🐛 Troubleshooting

### Issue: Documents not uploading
**Solution:**
- Check file size (max 5MB)
- Check file format (JPG, PNG, PDF only)
- Check upload service is working
- Check network tab for errors

### Issue: Verification page not showing
**Solution:**
- Check route is added to App.jsx
- Check PrivateRoute is working
- Check user is logged in
- Check browser console for errors

### Issue: Admin can't see verifications
**Solution:**
- Check admin role is set correctly
- Check document routes are registered
- Check backend is running
- Check API endpoint: GET /api/documents/pending

### Issue: Approved user still can't access dashboard
**Solution:**
- Check verificationStatus is "approved" in database
- Check VerificationGuard is working
- Logout and login again
- Clear browser cache

### Issue: File upload fails
**Solution:**
- Check uploadService is configured
- Check Cloudinary/AWS credentials
- Check file size and format
- Check backend logs for errors

---

## 📊 Database Verification

### Check User Verification Status:
```javascript
// In MongoDB or using Mongoose
db.users.findOne({ email: "student@test.com" })

// Should see:
{
  verificationStatus: "approved",
  documents: {
    studentId: { url: "...", publicId: "...", uploadedAt: Date },
    bonafide: { url: "...", publicId: "...", uploadedAt: Date },
    govtId: { url: "...", publicId: "...", uploadedAt: Date }
  },
  verifiedAt: Date,
  verifiedBy: ObjectId
}
```

### Update Verification Status Manually (if needed):
```javascript
// In MongoDB
db.users.updateOne(
  { email: "student@test.com" },
  { 
    $set: { 
      verificationStatus: "approved",
      verifiedAt: new Date()
    } 
  }
)
```

---

## 🎨 UI Customization

### Change Colors:
Edit the gradient colors in components:
- `DocumentUploadModal.jsx` - Line 200 (header gradient)
- `VerificationPendingPage.jsx` - Line 80 (status colors)
- `VerificationManagement.jsx` - Line 150 (admin panel)

### Change Required Documents:
Edit the document requirements in:
- `DocumentUploadModal.jsx` - Line 180 (instructions)
- `documentController.js` - Line 15 (validation)

### Change File Size Limit:
Edit in `DocumentUploadModal.jsx` - Line 60:
```javascript
if (file.size > 5 * 1024 * 1024) { // Change 5 to desired MB
```

---

## 📞 Support

### Need Help?
1. Check browser console for errors
2. Check backend logs
3. Check network tab for failed requests
4. Review this guide again
5. Contact development team

### Common Questions:

**Q: Can I skip verification for testing?**
A: Yes, manually set `verificationStatus: "approved"` in database

**Q: How long does verification take?**
A: Depends on admin availability, usually 24-48 hours

**Q: Can users access anything before verification?**
A: No, VerificationGuard blocks all protected routes

**Q: What if user uploads wrong documents?**
A: Admin can reject with feedback, user can resubmit

---

## ✅ Final Checklist

Before going live:
- [ ] All routes added and tested
- [ ] Login/signup flows updated
- [ ] Admin panel accessible
- [ ] Document upload working
- [ ] File validation working
- [ ] Approval/rejection working
- [ ] Email notifications (optional)
- [ ] Error handling tested
- [ ] Mobile responsive
- [ ] Security tested
- [ ] Database backups enabled
- [ ] Monitoring setup

---

**🎉 Setup Complete!**

Your document verification system is now ready. Test thoroughly before deploying to production.

For detailed documentation, see `DOCUMENT_VERIFICATION_SYSTEM.md`
