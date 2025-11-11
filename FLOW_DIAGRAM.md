# 🔄 User Flow Diagram

## Complete Authentication & Verification Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         HOMEPAGE (/)                             │
│                    Public - No Auth Required                     │
└────────────┬────────────────────────────────────┬────────────────┘
             │                                    │
             ▼                                    ▼
      ┌──────────┐                         ┌──────────┐
      │  LOGIN   │                         │ REGISTER │
      └────┬─────┘                         └────┬─────┘
           │                                    │
           │                              ┌─────┴─────┐
           │                              │           │
           │                         ┌────▼────┐ ┌───▼────┐
           │                         │ STUDENT │ │ OWNER  │
           │                         │ SIGNUP  │ │ SIGNUP │
           │                         └────┬────┘ └───┬────┘
           │                              │          │
           │                              └────┬─────┘
           │                                   │
           │                                   ▼
           │                        ┌──────────────────────┐
           │                        │ Account Created      │
           │                        │ verificationStatus:  │
           │                        │ 'pending'            │
           │                        └──────────┬───────────┘
           │                                   │
           │                                   ▼
           │                        ┌──────────────────────┐
           │                        │ /verification-pending│
           │                        │ Upload Documents     │
           │                        └──────────┬───────────┘
           │                                   │
           │                                   ▼
           │                        ┌──────────────────────┐
           │                        │ Status: 'submitted'  │
           │                        │ Wait for Admin       │
           │                        └──────────┬───────────┘
           │                                   │
           │                                   ▼
           │                        ┌──────────────────────┐
           │                        │ Admin Reviews        │
           │                        │ /admin/verifications │
           │                        └──────────┬───────────┘
           │                                   │
           │                          ┌────────┴────────┐
           │                          │                 │
           │                     ┌────▼────┐      ┌────▼────┐
           │                     │ APPROVE │      │ REJECT  │
           │                     └────┬────┘      └────┬────┘
           │                          │                │
           │                          │                ▼
           │                          │     ┌──────────────────┐
           │                          │     │ Resubmit Docs    │
           │                          │     │ /verification-   │
           │                          │     │ pending          │
           │                          │     └──────────────────┘
           │                          │
           │                          ▼
           │               ┌──────────────────────┐
           │               │ Status: 'approved'   │
           │               │ verificationStatus   │
           │               └──────────┬───────────┘
           │                          │
           ▼                          ▼
    ┌──────────────────────────────────────────────┐
    │         LOGIN SUCCESSFUL                      │
    │         Check Role & Verification             │
    └──────────────┬───────────────────────────────┘
                   │
         ┌─────────┴─────────┬──────────────┐
         │                   │              │
         ▼                   ▼              ▼
    ┌─────────┐         ┌─────────┐   ┌─────────┐
    │ STUDENT │         │  OWNER  │   │  ADMIN  │
    └────┬────┘         └────┬────┘   └────┬────┘
         │                   │              │
         │                   │              │
    ┌────▼────────────┐ ┌────▼────────┐   │
    │ Verified?       │ │ Verified?   │   │
    │ Yes → Dashboard │ │ Yes → Dash  │   │
    │ No → Verify     │ │ No → Verify │   │
    └─────────────────┘ └─────────────┘   │
         │                   │              │
         ▼                   ▼              ▼
    ┌─────────────┐    ┌─────────────┐ ┌──────────────┐
    │  /student   │    │   /owner    │ │   /admin     │
    │  Dashboard  │    │  Dashboard  │ │  Dashboard   │
    └──────┬──────┘    └──────┬──────┘ └──────┬───────┘
           │                  │               │
           │                  │               │
    ┌──────▼──────┐    ┌──────▼──────┐ ┌─────▼────────┐
    │ - Hostels   │    │ - Hostels   │ │ - Users      │
    │ - Bookings  │    │ - Bookings  │ │ - Hostels    │
    │ - Reviews   │    │ - Reviews   │ │ - Bookings   │
    │ - Trans.    │    │ - Trans.    │ │ - Reviews    │
    │ - Profile   │    │ - Profile   │ │ - Trans.     │
    └─────────────┘    └─────────────┘ │ - Verify     │
                                        │ - Profile    │
                                        └──────────────┘
```

---

## Verification Status Flow

```
┌──────────────┐
│   PENDING    │ ← User just registered
└──────┬───────┘
       │
       │ Upload Documents
       ▼
┌──────────────┐
│  SUBMITTED   │ ← Documents uploaded, waiting review
└──────┬───────┘
       │
       │ Admin Reviews
       ▼
   ┌───┴───┐
   │       │
   ▼       ▼
┌────────┐ ┌────────┐
│APPROVED│ │REJECTED│
└───┬────┘ └───┬────┘
    │          │
    │          │ Resubmit
    │          └──────┐
    │                 │
    ▼                 ▼
┌────────────┐  ┌──────────────┐
│ FULL ACCESS│  │ RESUBMIT DOCS│
└────────────┘  └──────────────┘
```

---

## Route Protection Flow

```
User tries to access protected route
            │
            ▼
    ┌───────────────┐
    │ Authenticated?│
    └───────┬───────┘
            │
        ┌───┴───┐
        │       │
       NO      YES
        │       │
        ▼       ▼
    ┌────────┐ ┌──────────┐
    │/login  │ │Has Role? │
    └────────┘ └────┬─────┘
                    │
                ┌───┴───┐
                │       │
               NO      YES
                │       │
                ▼       ▼
         ┌──────────┐ ┌──────────┐
         │ Redirect │ │Is Admin? │
         │ to Role  │ └────┬─────┘
         │ Dashboard│      │
         └──────────┘  ┌───┴───┐
                       │       │
                      YES     NO
                       │       │
                       ▼       ▼
                  ┌────────┐ ┌──────────┐
                  │ ALLOW  │ │Verified? │
                  │ ACCESS │ └────┬─────┘
                  └────────┘      │
                              ┌───┴───┐
                              │       │
                             YES     NO
                              │       │
                              ▼       ▼
                         ┌────────┐ ┌──────────────┐
                         │ ALLOW  │ │ /verification│
                         │ ACCESS │ │ -pending     │
                         └────────┘ └──────────────┘
```

---

## Login Decision Tree

```
                    LOGIN
                      │
                      ▼
              ┌───────────────┐
              │ Credentials OK│
              └───────┬───────┘
                      │
                      ▼
              ┌───────────────┐
              │  Check Role   │
              └───────┬───────┘
                      │
         ┌────────────┼────────────┐
         │            │            │
         ▼            ▼            ▼
    ┌────────┐  ┌────────┐  ┌────────┐
    │ ADMIN  │  │STUDENT │  │ OWNER  │
    └───┬────┘  └───┬────┘  └───┬────┘
        │           │            │
        │           ▼            ▼
        │    ┌──────────────────────┐
        │    │ Check Verification   │
        │    └──────────┬───────────┘
        │               │
        │          ┌────┴────┐
        │          │         │
        │      APPROVED   NOT APPROVED
        │          │         │
        ▼          ▼         ▼
    /admin    /student   /verification
              /owner     -pending
```

---

## Registration Flow

```
        REGISTER
            │
            ▼
    ┌───────────────┐
    │  Select Role  │
    └───────┬───────┘
            │
       ┌────┴────┐
       │         │
       ▼         ▼
  ┌────────┐ ┌────────┐
  │STUDENT │ │ OWNER  │
  └───┬────┘ └───┬────┘
      │          │
      └────┬─────┘
           │
           ▼
   ┌───────────────┐
   │ Fill Form     │
   └───────┬───────┘
           │
           ▼
   ┌───────────────┐
   │ Submit        │
   └───────┬───────┘
           │
           ▼
   ┌───────────────┐
   │ Account       │
   │ Created       │
   │ Status:       │
   │ 'pending'     │
   └───────┬───────┘
           │
           ▼
   ┌───────────────┐
   │ Redirect to   │
   │ /verification │
   │ -pending      │
   └───────────────┘
```

---

## Admin Verification Process

```
    ADMIN DASHBOARD
            │
            ▼
    ┌───────────────┐
    │ Verifications │
    │ Menu Item     │
    └───────┬───────┘
            │
            ▼
    ┌───────────────┐
    │ Pending List  │
    └───────┬───────┘
            │
            ▼
    ┌───────────────┐
    │ View Documents│
    └───────┬───────┘
            │
            ▼
    ┌───────────────┐
    │ Review Files  │
    │ - Student ID  │
    │ - Bonafide    │
    │ - Govt ID     │
    │ - Property    │
    └───────┬───────┘
            │
       ┌────┴────┐
       │         │
       ▼         ▼
  ┌────────┐ ┌────────┐
  │APPROVE │ │ REJECT │
  └───┬────┘ └───┬────┘
      │          │
      │          ▼
      │    ┌──────────┐
      │    │Add Notes │
      │    └────┬─────┘
      │         │
      └────┬────┘
           │
           ▼
   ┌───────────────┐
   │ Update Status │
   └───────┬───────┘
           │
           ▼
   ┌───────────────┐
   │ User Notified │
   └───────────────┘
```

---

## Summary

### Key Points:
1. **Registration** → Always redirects to verification (except admin)
2. **Login** → Checks verification before dashboard access
3. **Protected Routes** → Verify authentication, role, and verification status
4. **Admin** → Bypasses verification checks
5. **Verification** → Required for students and owners

### Flow States:
- **Pending** → Need to upload documents
- **Submitted** → Waiting for admin review
- **Approved** → Full access granted
- **Rejected** → Must resubmit documents

### Access Control:
- **Public** → Homepage, Login, Register
- **Verification** → Students & Owners only
- **Student Routes** → Verified students only
- **Owner Routes** → Verified owners only
- **Admin Routes** → Admins only (no verification needed)
