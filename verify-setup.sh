#!/bin/bash

# MIT Zone Database & DBeaver Verification Script
# Run this after completing setup to verify everything works
# Usage: bash /Users/hannah.ho1806icloud.com/MIT_Zone/verify-setup.sh

echo "=================================="
echo "MIT Zone Backend Setup Verification"
echo "=================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

passed=0
failed=0
PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"
BACKEND_DIR="$PROJECT_ROOT/backend"
MYSQL_BASE_CMD=(mysql -u root)

# If root password is set, run like: MYSQL_PWD='your_password' bash verify-setup.sh
if [ -n "${MYSQL_PWD:-}" ]; then
    MYSQL_BASE_CMD+=( -p"${MYSQL_PWD}" )
fi

# Function to check if command succeeded
check_result() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ PASS${NC}: $1"
        ((passed++))
    else
        echo -e "${RED}❌ FAIL${NC}: $1"
        ((failed++))
    fi
}

# 1. Check MySQL is installed
echo ""
echo "1️⃣  Checking MySQL Installation..."
mysql --version > /dev/null 2>&1
check_result "MySQL installed"

# 2. Check MySQL is running
echo ""
echo "2️⃣  Checking MySQL Service..."
mysqladmin ping > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ PASS${NC}: MySQL server is reachable"
    ((passed++))
else
    echo -e "${YELLOW}⚠️  MySQL not reachable. Start with: brew services start mysql${NC}"
    ((failed++))
fi

# 3. Check MySQL connection
echo ""
echo "3️⃣  Checking MySQL Connection..."
MYSQL_CONNECTED=0
"${MYSQL_BASE_CMD[@]}" -e "SELECT 1" > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ PASS${NC}: Connected to MySQL"
    ((passed++))
    MYSQL_CONNECTED=1
else
    echo -e "${YELLOW}⚠️  Root password may be required. Trying password login...${NC}"
    if [ -t 0 ]; then
        read -s -p "Enter MySQL root password: " MYSQL_PASSWORD_INPUT
        echo ""
        if [ -n "$MYSQL_PASSWORD_INPUT" ]; then
            MYSQL_BASE_CMD=(mysql -u root -p"$MYSQL_PASSWORD_INPUT")
            MYSQL_PWD="$MYSQL_PASSWORD_INPUT"
            export MYSQL_PWD
            "${MYSQL_BASE_CMD[@]}" -e "SELECT 1" > /dev/null 2>&1
            if [ $? -eq 0 ]; then
                echo -e "${GREEN}✅ PASS${NC}: Connected to MySQL with password"
                ((passed++))
                MYSQL_CONNECTED=1
            else
                echo -e "${RED}❌ FAIL${NC}: Could not connect with provided password"
                ((failed++))
            fi
        else
            echo -e "${RED}❌ FAIL${NC}: No password entered"
            ((failed++))
        fi
    else
        echo "    If root has a password, rerun with:"
        echo "    MYSQL_PWD='your_password' bash \"$PROJECT_ROOT/verify-setup.sh\""
        ((failed++))
    fi
fi

# 4. Check mit_zone database exists
echo ""
echo "4️⃣  Checking MIT Zone Database..."
if [ $MYSQL_CONNECTED -eq 1 ]; then
    "${MYSQL_BASE_CMD[@]}" -e "USE mit_zone;" > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ PASS${NC}: mit_zone database exists"
        ((passed++))
    else
        echo -e "${RED}❌ FAIL${NC}: mit_zone database not found"
        echo "    Create it with: mysql -u root -p"
        echo "    Then: CREATE DATABASE mit_zone;"
        ((failed++))
    fi
else
    echo -e "${YELLOW}⚠️  Skipped: no MySQL connection${NC}"
    ((failed++))
fi

# 5. Check tables exist
echo ""
echo "5️⃣  Checking Database Tables..."
TABLE_COUNT=-1
if [ $MYSQL_CONNECTED -eq 1 ]; then
    TABLE_LINES=$("${MYSQL_BASE_CMD[@]}" -N -e "USE mit_zone; SHOW TABLES;" 2>/dev/null | wc -l | tr -d ' ')
    if [[ "$TABLE_LINES" =~ ^[0-9]+$ ]]; then
        TABLE_COUNT=$TABLE_LINES
    fi
fi

if [ $TABLE_COUNT -eq 9 ]; then
    echo -e "${GREEN}✅ PASS${NC}: All 9 tables found"
    ((passed++))
    
    echo "   Tables:"
    "${MYSQL_BASE_CMD[@]}" -N -e "USE mit_zone; SHOW TABLES;" | sed 's/^/     - /'
else
    echo -e "${RED}❌ FAIL${NC}: Expected 9 tables, found $TABLE_COUNT"
    echo "    Run: mysql -u root -p mit_zone < \"$BACKEND_DIR/database-setup.sql\""
    ((failed++))
fi

# 6. Check sample data
echo ""
echo "6️⃣  Checking Sample Data..."
PRODUCT_COUNT=0
if [ $MYSQL_CONNECTED -eq 1 ]; then
    PRODUCT_COUNT=$("${MYSQL_BASE_CMD[@]}" -N -e "USE mit_zone; SELECT COUNT(*) FROM products;" 2>/dev/null | tr -d ' ')
fi

if [[ "$PRODUCT_COUNT" =~ ^[0-9]+$ ]] && [ "$PRODUCT_COUNT" -gt 15 ]; then
    echo -e "${GREEN}✅ PASS${NC}: Sample data exists ($PRODUCT_COUNT products)"
    ((passed++))
else
    echo -e "${RED}❌ FAIL${NC}: Sample data missing (found $PRODUCT_COUNT products, expected 18+)"
    ((failed++))
fi

# 7. Check DBeaver installation
echo ""
echo "7️⃣  Checking DBeaver Installation..."
if [ -d "/Applications/DBeaver.app" ]; then
    echo -e "${GREEN}✅ PASS${NC}: DBeaver installed at /Applications/DBeaver.app"
    ((passed++))
else
    echo -e "${YELLOW}⚠️  DBeaver not found. Install with: brew install --cask dbeaver-community${NC}"
fi

# 8. Check backend files exist
echo ""
echo "8️⃣  Checking Backend Project Files..."
if [ -f "$BACKEND_DIR/pom.xml" ]; then
    echo -e "${GREEN}✅ PASS${NC}: Backend pom.xml found"
    ((passed++))
else
    echo -e "${RED}❌ FAIL${NC}: Backend pom.xml not found"
    ((failed++))
fi

if [ -f "$BACKEND_DIR/src/main/resources/application.properties" ]; then
    echo -e "${GREEN}✅ PASS${NC}: Backend application.properties found"
    ((passed++))
else
    echo -e "${RED}❌ FAIL${NC}: Backend application.properties not found"
    ((failed++))
fi

# 9. Check database setup script
echo ""
echo "9️⃣  Checking Database Setup Script..."
if [ -f "$BACKEND_DIR/database-setup.sql" ]; then
    echo -e "${GREEN}✅ PASS${NC}: Database setup script found"
    ((passed++))
else
    echo -e "${RED}❌ FAIL${NC}: Database setup script not found"
    ((failed++))
fi

# Summary
echo ""
echo "=================================="
echo "Verification Summary"
echo "=================================="
echo -e "${GREEN}Passed: $passed${NC}"
echo -e "${RED}Failed: $failed${NC}"
echo ""

if [ $failed -eq 0 ]; then
    echo -e "${GREEN}✅ ALL CHECKS PASSED!${NC}"
    echo ""
    echo "🎉 Your environment is ready!"
    echo ""
    echo "Next steps:"
    echo "1. Start backend: cd \"$BACKEND_DIR\" && mvn spring-boot:run"
    echo "2. Open DBeaver and connect to MIT Zone database"
    echo "3. Begin implementing services"
    echo ""
    exit 0
else
    echo -e "${RED}❌ SOME CHECKS FAILED${NC}"
    echo ""
    echo "Please fix the issues above and run this script again."
    echo ""
    exit 1
fi
