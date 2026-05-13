# Quick Start: 15-Minute Setup

**Copy-paste commands below in order. Takes ~15 minutes start to finish.**

---

## 1. Install MySQL (3 minutes)

```bash
brew install mysql
brew services start mysql
mysql --version  # Verify
```

---

## 2. Set Root Password (2 minutes)

```bash
mysql -u root
# Inside MySQL:
ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_password_here';
FLUSH PRIVILEGES;
EXIT;

# Test with password
mysql -u root -p
# Enter your password
EXIT;
```

---

## 3. Create Database (1 minute)

```bash
mysql -u root -p
# Enter password

# Inside MySQL:
CREATE DATABASE mit_zone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

---

## 4. Import Sample Data (2 minutes)

```bash
cd /MIT_Zone/backend
mysql -u root -p mit_zone < database-setup.sql
# Enter password
# Wait for completion...
```

---

## 5. Verify Database (1 minute)

```bash
mysql -u root -p
# Enter password

# Inside MySQL:
USE mit_zone;
SHOW TABLES;  # Should show 9 tables
SELECT COUNT(*) FROM products;  # Should show 18+
EXIT;
```

---

## 6. Install DBeaver (3 minutes)

```bash
brew install --cask dbeaver-community
open /Applications/DBeaver.app
```

---

## 7. Connect DBeaver to MySQL (3 minutes)

1. Open DBeaver
2. Click "New Database Connection" → MySQL → Next
3. Fill in:
   - **Server Host**: localhost
   - **Port**: 3306
   - **Database**: mit_zone
   - **Username**: root
   - **Password**: (your password)
4. Click "Test Connection" → Should see ✅
5. Click "Finish"

---

## 8. Test Everything (1 minute)

In DBeaver:

1. Expand "MIT Zone" in left sidebar
2. Expand "Databases" → "mit_zone"
3. See all 9 tables
4. Right-click "products" → View Data → See products

---

## ✅ Done! You're Ready to Code

Now you can:

- Start implementing the Spring Boot backend
- DBeaver will show database changes in real-time
- Continue to [BACKEND_SETUP_GUIDE.md](../backend/BACKEND_SETUP_GUIDE.md)

---

## Common Issues

| Problem                         | Solution                                                       |
| ------------------------------- | -------------------------------------------------------------- |
| `mysql: command not found`      | Run `brew install mysql`                                       |
| `Access denied for user 'root'` | Password incorrect or not set. Reset it (see section 2)        |
| `Can't connect to MySQL server` | Run `brew services start mysql`                                |
| DBeaver connection fails        | Click "Test Connection" → Check error → Verify password & port |
| Port 3306 already in use        | Run `lsof -i :3306` to find process, then `kill -9 <PID>`      |

---

**Time**: 15 minutes  
**Cost**: Free (MySQL + DBeaver Community)  
**Next Step**: Start backend development in `/MIT_Zone/backend/`
