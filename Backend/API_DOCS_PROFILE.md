# Profile Management API Documentation

## Overview
Complete profile management system with image upload functionality using Cloudinary.

---

## Endpoints

### Get User Profile
**GET** `/api/users/profile`
- **Auth Required**: Yes
- **Description**: Get current user's complete profile
- **Returns**: User object with all profile fields

**Response**:
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "phone": "+91 9876543210",
  "address": "123 Main St",
  "profileImage": {
    "url": "https://cloudinary.com/image.jpg",
    "publicId": "hostelfinder/profiles/abc123"
  },
  "bio": "Computer Science student",
  "dateOfBirth": "2000-01-15",
  "gender": "male",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "+91 9876543211",
    "relation": "Mother"
  },
  "college": "IIT Mumbai",
  "course": "B.Tech Computer Science",
  "year": "3rd Year",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-15T00:00:00.000Z"
}
```

---

### Update User Profile
**PUT** `/api/users/profile`
- **Auth Required**: Yes
- **Description**: Update user profile information
- **Body**: All fields are optional

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "address": "123 Main St",
  "bio": "Computer Science student passionate about AI",
  "dateOfBirth": "2000-01-15",
  "gender": "male",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "+91 9876543211",
    "relation": "Mother"
  },
  "college": "IIT Mumbai",
  "course": "B.Tech Computer Science",
  "year": "3rd Year",
  "password": "newPassword123"
}
```

**Student Specific Fields**:
- `college` - College/University name
- `course` - Course name
- `year` - Current year of study

**Owner Specific Fields**:
- `businessName` - Business name
- `businessAddress` - Business address
- `gstNumber` - GST registration number

---

### Upload Profile Image
**POST** `/api/users/profile/image`
- **Auth Required**: Yes
- **Content-Type**: multipart/form-data
- **Description**: Upload or update profile picture

**Form Data**:
- `image` (file) - Image file (JPEG, PNG, etc.)

**Response**:
```json
{
  "success": true,
  "data": {
    "url": "https://res.cloudinary.com/demo/image/upload/v1234567890/hostelfinder/profiles/abc123.jpg",
    "publicId": "hostelfinder/profiles/abc123"
  }
}
```

**Mock Response** (when Cloudinary not configured):
```json
{
  "success": true,
  "data": {
    "url": "https://ui-avatars.com/api/?name=John+Doe&size=200&background=random",
    "publicId": "mock_1234567890_abc123"
  },
  "message": "Mock upload - Cloudinary not configured. Using avatar placeholder."
}
```

---

### Delete Profile Image
**DELETE** `/api/users/profile/image`
- **Auth Required**: Yes
- **Description**: Remove profile picture

**Response**:
```json
{
  "success": true,
  "message": "Profile image deleted successfully"
}
```

---

## User Model Schema

### Basic Fields
- `name` (String, required) - Full name
- `email` (String, required, unique) - Email address
- `password` (String, required) - Hashed password
- `role` (String, enum: ['student', 'owner', 'admin']) - User role
- `phone` (String) - Phone number
- `address` (String) - Full address

### Profile Fields
- `profileImage` (Object)
  - `url` (String) - Image URL
  - `publicId` (String) - Cloudinary public ID
- `bio` (String) - Short biography
- `dateOfBirth` (Date) - Date of birth
- `gender` (String, enum: ['male', 'female', 'other', '']) - Gender
- `city` (String) - City
- `state` (String) - State
- `pincode` (String) - PIN code

### Emergency Contact
- `emergencyContact` (Object)
  - `name` (String) - Contact person name
  - `phone` (String) - Contact phone number
  - `relation` (String) - Relationship

### Student Fields
- `college` (String) - College/University name
- `course` (String) - Course name
- `year` (String) - Current year

### Owner Fields
- `businessName` (String) - Business name
- `businessAddress` (String) - Business address
- `gstNumber` (String) - GST number

---

## Image Upload Details

### Supported Formats
- JPEG/JPG
- PNG
- WebP
- GIF

### File Size Limit
- Maximum: 5MB per image

### Storage
- **Production**: Cloudinary cloud storage
- **Development**: Mock mode with placeholder avatars

### Image Processing
- Automatic optimization
- Format conversion
- Responsive sizing
- CDN delivery

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "No file uploaded"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token"
}
```

### 404 Not Found
```json
{
  "message": "User not found"
}
```

### 500 Server Error
```json
{
  "message": "Failed to upload profile image"
}
```

---

## Usage Examples

### Update Profile with cURL
```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "phone": "+91 9876543210",
    "bio": "Computer Science student",
    "city": "Mumbai"
  }'
```

### Upload Profile Image with cURL
```bash
curl -X POST http://localhost:5000/api/users/profile/image \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "image=@/path/to/image.jpg"
```

### Delete Profile Image with cURL
```bash
curl -X DELETE http://localhost:5000/api/users/profile/image \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Frontend Integration

### Fetch Profile
```javascript
const getProfile = async () => {
  const response = await fetch('/api/users/profile', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  return data;
};
```

### Update Profile
```javascript
const updateProfile = async (profileData) => {
  const response = await fetch('/api/users/profile', {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(profileData)
  });
  const data = await response.json();
  return data;
};
```

### Upload Profile Image
```javascript
const uploadProfileImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch('/api/users/profile/image', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });
  const data = await response.json();
  return data;
};
```

---

## Security Features

### Authentication
- JWT token required for all profile operations
- Token validation on every request
- Automatic token expiration (30 days)

### Authorization
- Users can only access/modify their own profile
- Admins have additional privileges
- Role-based access control

### Data Validation
- Email format validation
- Phone number validation
- File type validation
- File size validation

### Password Security
- Bcrypt hashing (10 rounds)
- Password never returned in responses
- Secure password update process

---

## Best Practices

### Profile Updates
1. Validate data on frontend before sending
2. Handle loading states during updates
3. Show success/error messages to users
4. Update local state after successful update

### Image Uploads
1. Compress images before upload
2. Show upload progress
3. Preview image before upload
4. Handle upload errors gracefully
5. Provide image cropping if needed

### Error Handling
1. Display user-friendly error messages
2. Log errors for debugging
3. Implement retry logic for failed uploads
4. Validate file types and sizes on frontend

---

## Testing

### Test Profile Update
```javascript
// Test data
const testProfile = {
  name: "Test User",
  phone: "+91 9876543210",
  bio: "Test bio",
  city: "Mumbai"
};

// Make request
const response = await updateProfile(testProfile);
console.log(response);
```

### Test Image Upload
```javascript
// Create test file
const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });

// Upload
const response = await uploadProfileImage(file);
console.log(response);
```

---

## Cloudinary Configuration

### Environment Variables
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Mock Mode
When Cloudinary is not configured:
- Profile images use UI Avatars service
- Mock public IDs are generated
- All operations work normally
- Perfect for development/testing

---

## Migration Guide

### Existing Users
Existing users without new fields will have default values:
- Empty strings for text fields
- Empty objects for nested fields
- No profile image

### Database Update
No migration script needed - Mongoose handles defaults automatically.

---

## Support

For issues or questions:
1. Check error messages in response
2. Verify authentication token
3. Ensure Cloudinary is configured (production)
4. Check file size and format
5. Review server logs

---

**Profile management system is now complete and ready to use!** 🎉
