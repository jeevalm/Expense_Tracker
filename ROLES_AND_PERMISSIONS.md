# 👥 Roles and Permissions Guide

## 🔐 Login Credentials

### 👑 **Admin (Rajeev)**
```
Username: Rajeev
Password: rajeev@admin123
```

**Admin Powers:**
- ✅ Can view **Database** tab (exclusive access)
- ✅ Can add expenses for **anyone** (Rajeev, Nagaraj, or Sanket)
- ✅ Can delete **any** expense
- ✅ Full control over the system

---

### 👤 **User (Nagaraj)**
```
Username: Nagaraj
Password: nagaraj@user123
```

**User Permissions:**
- ✅ Can add expenses **only for himself**
- ✅ Can delete **only his own** expenses
- ✅ Can view all expenses (from all 3 people)
- ✅ Can view monthly reports
- ❌ **Cannot** access Database tab

---

### 👤 **User (Sanket)**
```
Username: Sanket
Password: sanket@user123
```

**User Permissions:**
- ✅ Can add expenses **only for himself**
- ✅ Can delete **only his own** expenses
- ✅ Can view all expenses (from all 3 people)
- ✅ Can view monthly reports
- ❌ **Cannot** access Database tab

---

## 🎯 How It Works

### 1. **Logged-in User Display**
When you login, the top-left shows your name:
- **Rajeev** → Shows "Rajeev (Admin)" with blue badge 🛡️
- **Nagaraj** → Shows "Nagaraj" with green badge
- **Sanket** → Shows "Sanket" with green badge

### 2. **Adding Expenses**
#### As Admin (Rajeev):
- Can choose who paid: Rajeev, Nagaraj, or Sanket
- Useful when adding expenses on behalf of others

#### As User (Nagaraj/Sanket):
- The "Who Paid?" field is **locked** to your own name
- You can only add expenses for yourself
- Shows message: "ℹ️ You can only add expenses for yourself"

### 3. **Deleting Expenses**
#### As Admin (Rajeev):
- Can delete **any** expense from anyone

#### As User (Nagaraj/Sanket):
- Can only delete **your own** expenses
- Delete button is **disabled** for other people's expenses
- Trying to delete shows: "You can only delete your own expenses"

### 4. **Database Access**
#### As Admin (Rajeev):
- **Database** tab appears in navigation
- Can view all raw data stored in Supabase
- Can refresh and see real-time data

#### As User (Nagaraj/Sanket):
- **Database** tab is **hidden** (doesn't appear)
- If somehow accessed (by URL), shows "Access Denied" page

### 5. **Reports**
- **Everyone** can view monthly reports
- Reports show **all 3 people's** expenses combined
- Shows settlements: who owes whom

---

## 🔄 Example Workflow

### Scenario 1: Rajeev (Admin) adds expense
1. Rajeev logs in → Shows "Rajeev (Admin)"
2. Clicks + button to add expense
3. Can choose: "Rajeev", "Nagaraj", or "Sanket"
4. Selects "Nagaraj" → Adds grocery expense
5. Expense shows as "Nagaraj" paid it

### Scenario 2: Nagaraj (User) adds expense
1. Nagaraj logs in → Shows "Nagaraj"
2. Clicks + button to add expense
3. "Who Paid?" field is locked to "Nagaraj"
4. Cannot select others
5. Adds transport expense
6. Expense shows as "Nagaraj" paid it

### Scenario 3: Viewing Expenses
1. **All 3 people** can see all expenses
2. Rajeev sees Nagaraj's and Sanket's expenses
3. Nagaraj sees Rajeev's and Sanket's expenses
4. Sanket sees Rajeev's and Nagaraj's expenses

### Scenario 4: Deleting Expenses
1. Nagaraj tries to delete Rajeev's expense → **Blocked**
2. Nagaraj deletes his own expense → **Success**
3. Rajeev deletes anyone's expense → **Success** (Admin power)

---

## 🛠️ How to Change Passwords

1. Open file: `/src/app/types/user.ts`
2. Update the `password` field:

```typescript
export const USERS: User[] = [
  {
    name: 'Rajeev',
    role: 'admin',
    password: 'rajeev@admin123', // ← Change this
  },
  {
    name: 'Nagaraj',
    role: 'user',
    password: 'nagaraj@user123', // ← Change this
  },
  {
    name: 'Sanket',
    role: 'user',
    password: 'sanket@user123', // ← Change this
  },
];
```

3. Save the file
4. Share new passwords with respective users

---

## 📊 Summary Table

| Feature | Admin (Rajeev) | User (Nagaraj) | User (Sanket) |
|---------|---------------|----------------|---------------|
| View all expenses | ✅ | ✅ | ✅ |
| Add expense for self | ✅ | ✅ | ✅ |
| Add expense for others | ✅ | ❌ | ❌ |
| Delete own expense | ✅ | ✅ | ✅ |
| Delete others' expense | ✅ | ❌ | ❌ |
| View reports | ✅ | ✅ | ✅ |
| Access Database tab | ✅ | ❌ | ❌ |
| Username shows as | "Rajeev (Admin)" | "Nagaraj" | "Sanket" |

---

## 🚀 Quick Start

1. **Login as Admin:**
   - Username: `Rajeev`
   - Password: `rajeev@admin123`

2. **Login as User:**
   - Username: `Nagaraj` or `Sanket`
   - Password: `nagaraj@user123` or `sanket@user123`

3. **Test the system:**
   - Add expenses as different users
   - Try deleting others' expenses (blocked for users)
   - Check Database tab (only Rajeev can access)
   - View reports (everyone can see)

---

**Note:** All passwords are visible on the login page for easy reference!
