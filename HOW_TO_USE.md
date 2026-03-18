# Shared Expense Tracker - How to Use

## 🔐 Login System

### User Credentials

#### **Admin Access (Rajeev)**
- **Username:** Rajeev
- **Password:** rajeev@admin123
- **Permissions:**
  - ✅ Can view and access the Database tab
  - ✅ Can add expenses for anyone (Rajeev, Nagaraj, or Sanket)
  - ✅ Can delete any expense
  - ✅ Full access to all features

#### **User Access (Nagaraj)**
- **Username:** Nagaraj
- **Password:** nagaraj@user123
- **Permissions:**
  - ✅ Can add expenses (only for himself)
  - ✅ Can delete own expenses only
  - ✅ Can view all expenses and reports
  - ❌ Cannot access Database tab

#### **User Access (Sanket)**
- **Username:** Sanket
- **Password:** sanket@user123
- **Permissions:**
  - ✅ Can add expenses (only for himself)
  - ✅ Can delete own expenses only
  - ✅ Can view all expenses and reports
  - ❌ Cannot access Database tab

### How to Change Passwords

1. Open the file: `/src/app/types/user.ts`
2. Find the USERS array
3. Update the password field for any user
4. Share the new password with that person

Example:
```typescript
{
  name: 'Rajeev',
  role: 'admin',
  password: 'YourNewAdminPassword123', // Change this
}
```

## 📱 How It Works

### Current Setup (LocalStorage)
- Data is stored on each person's device separately
- When one person adds an expense, others won't see it automatically
- Each person needs to manually enter the same expenses OR
- You need to use a shared device

### For True Data Sharing Across All 3 People
To enable real-time data sharing where:
- One person adds an expense
- All 3 people see it instantly on their devices
- Data is synchronized in the cloud

You need to set up **Supabase** (a cloud database). Here's how:

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Copy your project URL and API keys
4. The Figma Make system can integrate with Supabase

**Note:** Currently this is a demo app. For production use with real shared data:
- Use Supabase or another backend database
- Deploy the app to a web server
- Share the URL with all members

## 🎨 Features

### 1. Add Expenses
- Click the **+** button (bottom right)
- Select who paid (Rajeev, Nagaraj, or Sanket)
- Enter amount in ₹ (Indian Rupees)
- Choose category:
  - 🛒 Ration
  - 🥬 Vegetables
  - 💡 Utilities
  - 🚗 Transport
  - 🎬 Entertainment
  - 📝 Other
- Add description and date

### 2. View Expenses
- See all expenses in the **Expenses** tab
- Use the calendar to filter by specific date
- View total amount for selected period

### 3. Monthly Reports
- Go to **Report** tab
- Select month from dropdown
- See:
  - Total expenses for the month
  - How much each person spent
  - Who overpaid and who underpaid
  - Settlement transactions showing who owes whom

### 4. Logout
- Click the logout button (top right) to return to login screen

## 💡 Tips

1. **For Equal Sharing**: At month end, check the Report to see settlement amounts
2. **Categories Help**: Use categories to track what you spend most on
3. **Daily Filter**: Use the calendar to review expenses for specific dates
4. **Responsive Design**: Works on mobile, tablet, and desktop

## ⚠️ Important Notes

- **Data Privacy**: Figma Make is for development/demos, not for storing sensitive financial data long-term
- **Local Storage**: Data is currently stored in browser localStorage (device-specific)
- **Sharing Data**: For true multi-device sharing, you need a backend like Supabase
- **Backup**: Export or screenshot your reports regularly as browser data can be cleared

## 🚀 Next Steps for Production

If you want to use this for real expense tracking:

1. Set up Supabase for cloud database
2. Deploy the app to Vercel, Netlify, or similar
3. Share the deployed URL with all members
4. Each person creates their own account
5. All expenses sync automatically across devices

---

**Default Login Code**: `RSN2024`

Change this in `/src/app/pages/LoginPage.tsx` line 11.