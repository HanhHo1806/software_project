# Complete MySQL & DBeaver Setup Guide

**For**: MIT Zone Backend Project  
**Date**: May 11, 2026  
**Status**: Step-by-step from zero

---

## Part 1: MySQL Installation & Setup

### Step 1: Install MySQL on macOS

#### Option A: Using Homebrew (Recommended - 2 minutes)

```bash
# Install MySQL
brew install mysql

# Verify installation
mysql --version
# Should show: mysql  Ver 8.x.x
```

#### Option B: Download DMG Installer

- Go to: https://dev.mysql.com/downloads/mysql/
- Download macOS DMG Archive
- Follow installer (easier but slower)

---

### Step 2: Start MySQL Server

```bash
# Start MySQL service
brew services start mysql

# Verify it's running
brew services list
# Should show: mysql ... started

# Test connection
mysql -u root
# You should see: mysql>

# Exit
exit
```

**✅ MySQL is now running!**

---

### Step 3: Secure MySQL (Optional but Recommended)

```bash
# Run security script
mysql_secure_installation

# Follow prompts:
# - Enter current password: (press Enter - no password set yet)
# - Set root password: YES → enter new password
# - Remove anonymous users: YES
# - Disable root login remotely: YES
# - Remove test database: YES
# - Reload privilege tables: YES
```

**After this**, connect with password:

```bash
mysql -u root -p
# Enter password when prompted
```

---

## Part 2: Database Setup

### Step 1: Verify MySQL is Accessible

```bash
# Test connection with password
mysql -u root -p
# Enter your password
# Should see: mysql>

# Exit
exit
```

### Step 2: Create MIT Zone Database

```bash
# Login to MySQL
mysql -u root -p

# Run these commands one by one
CREATE DATABASE mit_zone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
SHOW DATABASES;  # Verify mit_zone is there
EXIT;
```

### Step 3: Import Sample Data

```bash
# Navigate to backend folder
cd /MIT_Zone/backend

# Run the setup script
mysql -u root -p mit_zone < database-setup.sql

# Enter password when prompted

# You should see: Database setup complete!
```

### Step 4: Verify Database Was Created

```bash
# Login to MySQL
mysql -u root -p

# Connect to mit_zone database
USE mit_zone;

# Check tables
SHOW TABLES;

# Should display 9 tables:
# - users
# - categories
# - products
# - product_variants
# - flash_sales
# - carts
# - cart_items
# - orders
# - order_items
# - reviews

# Count data
SELECT COUNT(*) FROM products;  # Should show 18+
SELECT COUNT(*) FROM users;     # Should show 2
SELECT COUNT(*) FROM flash_sales;  # Should show 3

# Exit
EXIT;
```

**✅ Database is ready!**

---

## Part 3: DBeaver Installation & Configuration

### Step 1: Install DBeaver

#### Option A: Homebrew (Fastest)

```bash
brew install --cask dbeaver-community

# Open DBeaver
open /Applications/DBeaver.app
```

#### Option B: Download

- Go to: https://dbeaver.io/download/
- Download "DBeaver Community"
- Install like any macOS app

#### Option C: Using Direct Link

```bash
# Download
wget https://github.com/dbeaver/dbeaver/releases/download/latest/dbeaver-ce-latest-macos-x86_64.dmg

# Or visit GitHub: https://github.com/dbeaver/dbeaver/releases
```

**✅ DBeaver installed!**

---

### Step 2: Create MySQL Connection in DBeaver

#### Launch DBeaver

```bash
open /Applications/DBeaver.app
```

#### Create New Connection

1. **Click**: "New Database Connection" (or File → New → Database Connection)

2. **Select**: MySQL
   - Choose "MySQL" from the list
   - Click "Next >"

3. **Enter Connection Details**:

   ```
   Connection Name: MIT Zone (any name you like)
   Server Host: localhost
   Port: 3306
   Database: mit_zone
   Username: root
   Password: YOUR_PASSWORD (enter the one you set)

   ☑️ Check "Save password" (optional)
   ☑️ Check "Allow public key retrieval" (if needed)
   ```

4. **Test Connection**
   - Click "Test Connection"
   - Should say: ✅ "Connected"
   - If error, check:
     - MySQL is running: `brew services list`
     - Password is correct
     - Port 3306 is open

5. **Finish**
   - Click "Finish"
   - Connection appears in left sidebar

---

### Step 3: Explore Your Database in DBeaver

#### View Database Structure

1. **Expand** "MIT Zone" connection in left sidebar
2. **Expand** "Databases"
3. **Expand** "mit_zone"
4. **See all tables**:
   - users
   - categories
   - products
   - product_variants
   - flash_sales
   - carts
   - cart_items
   - orders
   - order_items
   - reviews

#### Browse Data

1. **Right-click** on "products" table
2. **Click** "View Data"
3. See all 18+ products in a spreadsheet-like view
4. You can edit, add, delete rows here!

#### View Table Structure

1. **Click** on "products" table
2. **See tabs at bottom**:
   - **Data**: View/edit data
   - **DDL**: SQL schema definition
   - **Columns**: Column details
   - **Indexes**: Database indexes

---

### Step 4: Generate ER Diagram (For Documentation)

This creates a professional diagram of your database for your submission!

1. **Right-click** on "mit_zone" database
2. **Select** "Generate ER Diagram"
3. **Wait** for it to generate (30 seconds)
4. **View** the visual diagram showing all tables & relationships

#### Export Diagram

1. **Right-click** on diagram
2. **Select** "Export As"
3. **Choose format**: PNG or SVG (SVG is better for quality)
4. **Save** to: `/MIT_Zone/backend/docs/database-schema.png`

```
This image goes in your documentation!
Perfect for your teacher to see the database design.
```

---

## Part 4: Run Database Setup Script

### Option A: Using DBeaver (Easiest)

1. **Open DBeaver**
2. **File → Open File**
3. **Select**: `/MIT_Zone/backend/database-setup.sql`
4. **Click** "Execute" (or Ctrl+Enter)
5. **Confirm**: All 9 tables created

### Option B: Using Terminal (Alternative)

```bash
# Navigate to backend folder
cd /MIT_Zone/backend

# Run the setup script
mysql -u root -p mit_zone < database-setup.sql

# Enter password
# Should see: Database setup complete!
```

---

## Part 5: Verify Everything Works

### Checklist

```bash
# 1. MySQL is running
brew services list
# Should show: mysql ... started ✅

# 2. Database exists
mysql -u root -p -e "SHOW DATABASES;"
# Should include: mit_zone ✅

# 3. Tables exist
mysql -u root -p -e "USE mit_zone; SHOW TABLES;"
# Should show 9 tables ✅

# 4. Sample data exists
mysql -u root -p -e "USE mit_zone; SELECT COUNT(*) FROM products;"
# Should show: 18+ ✅

# 5. DBeaver connects
# (Open DBeaver and verify MIT Zone connection) ✅
```

**✅ Everything ready!**

---

## Part 6: Common Commands Reference

### MySQL Command Line

```bash
# Connect to MySQL
mysql -u root -p

# Once inside MySQL:

# List all databases
SHOW DATABASES;

# Use MIT Zone database
USE mit_zone;

# List all tables
SHOW TABLES;

# View table structure
DESCRIBE products;
# Or
SHOW COLUMNS FROM products;

# View all data in a table
SELECT * FROM products;

# Count rows
SELECT COUNT(*) FROM products;

# View specific rows
SELECT * FROM products WHERE id = 1;

# View specific columns
SELECT name, base_price FROM products;

# Exit
EXIT;
```

### DBeaver Keyboard Shortcuts

```
Ctrl + Enter    Execute SQL query
Ctrl + /        Comment/uncomment
Ctrl + Shift + F Format SQL code
Ctrl + Alt + F  Find in database
F4              Edit table data
```

---

## Part 7: Troubleshooting

### Issue: MySQL Connection Refused

```bash
# Solution 1: Start MySQL
brew services start mysql

# Solution 2: Check if MySQL is running
brew services list

# Solution 3: Restart MySQL
brew services restart mysql
```

### Issue: Access Denied (Wrong Password)

```bash
# Reset MySQL root password
# First, stop MySQL
brew services stop mysql

# Start without authentication
mysql.server start --skip-grant-tables

# Connect without password
mysql -u root

# In MySQL:
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
EXIT;

# Restart MySQL normally
brew services restart mysql

# Connect with new password
mysql -u root -p
```

### Issue: DBeaver Can't Connect

1. **Verify MySQL is running**: `brew services list`
2. **Check password is correct**: `mysql -u root -p`
3. **In DBeaver**: Edit connection → Test Connection → Debug output
4. **Reset connection**: Delete connection in DBeaver and recreate

### Issue: Port 3306 Already in Use

```bash
# Find process using port 3306
lsof -i :3306

# Kill the process
kill -9 <PID>

# Restart MySQL
brew services restart mysql
```

---

## Part 8: Next Steps (After Setup)

### ✅ What You Have Now:

- MySQL running locally
- mit_zone database created
- 9 tables with sample data
- DBeaver connected & ready
- ER diagram exported for documentation

### ❌ What's Next (Backend Development):

1. **Configure Backend Application**
   - Edit: `/MIT_Zone/backend/src/main/resources/application.properties`
   - Update MySQL password

2. **Build Backend**

   ```bash
   cd /MIT_Zone/backend
   mvn clean install
   ```

3. **Start implementing services**
   - AuthService.java
   - ProductService.java
   - Etc.

4. **Connect Spring Boot to DBeaver**
   - Application will auto-create/update tables via JPA
   - You can monitor changes in DBeaver in real-time!

---

## Part 9: Pro Tips

### Tip 1: Monitor Queries

In DBeaver → Windows → Show View → SQL Script:

- See all queries executed
- Watch your Spring Boot app query the database in real-time

### Tip 2: Run SQL Tests

In DBeaver, create test queries:

```sql
-- Test: Get products in price range
SELECT * FROM products
WHERE base_price BETWEEN 10000000 AND 30000000
ORDER BY base_price DESC;

-- Test: Join products with categories
SELECT p.name, c.name as category
FROM products p
JOIN categories c ON p.category_id = c.id;

-- Test: Count flash sales
SELECT COUNT(*) FROM flash_sales
WHERE status = 'ACTIVE';
```

### Tip 3: Backup Database

```bash
# Export database
mysqldump -u root -p mit_zone > /MIT_Zone/backend/backup.sql

# Restore from backup
mysql -u root -p mit_zone < /MIT_Zone/backend/backup.sql
```

### Tip 4: Generate Documentation

1. Right-click database in DBeaver
2. Tools → Generate Script
3. Choose "HTML Documentation"
4. Save to: `/MIT_Zone/backend/docs/database-docs.html`
5. Open in browser → Professional database documentation!

---

## Part 10: Screenshot Guide (For Your Submission)

Take screenshots showing:

1. **ER Diagram**
   - How to generate: Right-click database → Generate ER Diagram
   - Screenshot shows all 9 tables & relationships
   - Perfect for your project documentation!

2. **Sample Data**
   - Right-click "products" → View Data
   - Shows 18+ products with TopZone pricing
   - Proves database is properly seeded

3. **Connection Status**
   - DBeaver left sidebar showing connected database
   - Shows professional setup

4. **Backup**
   - Database exported to SQL file
   - Shows backup strategy (good for project management!)

---

## Summary Checklist

Complete these in order:

- [ ] **MySQL Installed**: `brew install mysql`
- [ ] **MySQL Running**: `brew services start mysql`
- [ ] **Database Created**: `CREATE DATABASE mit_zone;`
- [ ] **Setup Script Run**: `mysql -u root -p mit_zone < database-setup.sql`
- [ ] **9 Tables Created**: Verified in MySQL or DBeaver
- [ ] **Sample Data Inserted**: 18+ products visible
- [ ] **DBeaver Installed**: `brew install --cask dbeaver-community`
- [ ] **DBeaver Connected**: MIT Zone connection working
- [ ] **ER Diagram Generated**: Saved for documentation
- [ ] **Test Query Executed**: Count products = 18+

**✅ When all checked → You're ready to start backend development!**

---

**Time Required**: 30-45 minutes first time  
**Ongoing**: Just `mysql -u root -p` when you need database access

**Any issues?** Everything above covers 99% of setup problems. Just follow step-by-step!
