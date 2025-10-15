# MongoDB Setup Guide - REQUIRED

## 🚨 Current Issue
Your MongoDB instance has **authentication enabled** and requires credentials for ALL operations (read, write, delete, aggregate).

The seed scripts cannot run without proper MongoDB configuration.

---

## ✅ SOLUTION OPTIONS

### **Option 1: Disable MongoDB Authentication (Quickest)**

This is the **fastest solution** for local development:

#### Windows Steps:

1. **Stop MongoDB Service:**
   ```powershell
   net stop MongoDB
   ```

2. **Edit MongoDB Configuration:**
   - Open: `C:\Program Files\MongoDB\Server\{version}\bin\mongod.cfg`
   - Find the `security:` section
   - Comment it out or disable auth:
   ```yaml
   # security:
   #   authorization: "enabled"
   ```

3. **Restart MongoDB Service:**
   ```powershell
   net start MongoDB
   ```

4. **Run Seed Script:**
   ```bash
   cd backend
   node scripts/quickSeed.js
   ```

---

### **Option 2: Create MongoDB User with Credentials**

If you want to keep authentication enabled:

#### Step 1: Connect to MongoDB Shell
```powershell
mongosh
```

#### Step 2: Switch to admin database
```javascript
use admin
```

#### Step 3: Create root user
```javascript
db.createUser({
  user: "elecxo_admin",
  pwd: "ElecxoPass123!",
  roles: [
    { role: "root", db: "admin" }
  ]
})
```

#### Step 4: Exit mongosh
```javascript
exit
```

#### Step 5: Update your `.env` file
```env
MONGODB_URI=mongodb://elecxo_admin:ElecxoPass123!@localhost:27017/elecxo_db?authSource=admin
```

#### Step 6: Run seed script
```bash
cd backend
node scripts/quickSeed.js
```

---

### **Option 3: Use MongoDB Atlas (Cloud - Recommended for Production)**

1. **Go to:** https://www.mongodb.com/cloud/atlas/register
2. **Create free account** (M0 cluster is free forever)
3. **Create cluster** (takes 3-5 minutes)
4. **Get connection string:**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
5. **Update `.env`:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/elecxo_db?retryWrites=true&w=majority
   ```
6. **Run seed script**

---

## 🔍 How to Check Your Current Setup

Run this command to see if authentication is required:

```powershell
mongosh --eval "db.runCommand({ connectionStatus: 1 })"
```

If you see authentication errors, you need to follow one of the options above.

---

## 📊 After MongoDB is Configured

Run the quick seed script to populate your database:

```bash
cd backend
node scripts/quickSeed.js
```

**Expected Output:**
```
✅ MongoDB Connected: localhost
📊 Current Database State:
   Users: 0
   Categories: 0
   Products: 0
   Orders: 0
   ...

✅ Batch 1/40: 100 orders, 100 transactions, ...
✅ Batch 2/40: 100 orders, 100 transactions, ...
...

🎉 Database Seeding Complete!
═════════════════════════════════════════════════
📊 Final Database State:
   Users: 101 (1 admin + 100 customers)
   Categories: 5
   Products: 9
   Orders: 4000
   Transactions: 4000
   Reviews: ~800
   Interactions: ~8000
   TOTAL: ~16,915 records
═════════════════════════════════════════════════

🔐 Login Credentials:
   Email: admin@elecxo.com
   Password: password123
```

---

## ⚠️ Common Errors & Solutions

### Error: "Command requires authentication"
**Solution:** Follow Option 1 or Option 2 above

### Error: "Authentication failed"
**Solution:** Check username/password in connection string

### Error: "ECONNREFUSED"
**Solution:** MongoDB service is not running
```powershell
net start MongoDB
```

### Error: "Cannot find module"
**Solution:** Install dependencies
```bash
cd backend
npm install
```

---

## 🎯 Quick Test

After configuring MongoDB, test the connection:

```bash
cd backend
node -e "const mongoose = require('mongoose'); mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/elecxo_db').then(() => { console.log('✅ Connected!'); process.exit(0); }).catch(err => { console.error('❌ Error:', err.message); process.exit(1); });"
```

If you see `✅ Connected!`, your MongoDB is configured correctly.

---

## 📞 Need Help?

1. Check MongoDB service status: `net start MongoDB`
2. Check MongoDB version: `mongod --version`
3. Check if port 27017 is in use: `netstat -ano | findstr :27017`
4. Restart MongoDB: `net stop MongoDB` then `net start MongoDB`

---

## 🚀 Next Steps After Seeding

Once the database is populated with 4000+ orders:

1. **Start Backend:**
   ```bash
   cd backend
   npm start
   ```

2. **Start ML Service:**
   ```bash
   cd ml-service
   python main.py
   ```

3. **Start Frontend:**
   ```bash
   npm start
   ```

4. **Login as Admin:**
   - Email: `admin@elecxo.com`
   - Password: `password123`

5. **Test ML Features:**
   - View customer segments dashboard
   - Check product recommendations
   - Analyze transaction patterns
   - View customer analytics

---

## ✅ Verification Checklist

- [ ] MongoDB service is running
- [ ] Authentication is configured (disabled OR credentials added)
- [ ] Connection string is correct in `.env`
- [ ] Seed script runs without errors
- [ ] Database has 4000+ orders
- [ ] Admin login works
- [ ] ML endpoints respond successfully

---

**Created:** October 14, 2025  
**Project:** ElecXo E-commerce Platform  
**Database:** MongoDB with ML-Enhanced Schema
