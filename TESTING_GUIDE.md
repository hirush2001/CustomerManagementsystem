# Quick Start & Testing Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Java 11+
- MySQL 8.0+
- Maven 3.8+

### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
# Runs on http://localhost:8080
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### Database Setup
```bash
mysql -u root -p < database.sql
# Creates cms_db with all tables and sample data
```

## 📋 Bulk Upload Excel Format

### Column Structure
Create an Excel file (.xlsx) with the following columns:

| Column A | Column B | Column C |
|----------|----------|----------|
| Name | Date of Birth | NIC |
| John Doe | 1990-01-15 | 123456789V |
| Jane Smith | 1995-05-20 | 987654321V |
| Mike Johnson | 1988-03-10 | 456789123V |

**Important Notes:**
- **Date Format**: Must be YYYY-MM-DD (e.g., 1990-01-15)
- **No Header Row**: Start data from row 1 (no column headers)
- **No Dropdowns**: Only mandatory fields needed
- **File Type**: .xlsx or .xls format
- **NIC Uniqueness**: Each NIC must be unique across records

### Sample Excel File Content (for copy-paste)
```
Name                          | Date of Birth | NIC
John Doe                      | 1990-01-15    | 123456789V
Jane Smith                    | 1995-05-20    | 987654321V
Mike Johnson                  | 1988-03-10    | 456789123V
Sarah Williams                | 1992-07-25    | 555666777V
Robert Brown                  | 1985-11-30    | 888999000V
Emily Davis                   | 1998-02-14    | 111222333V
David Miller                  | 1987-09-05    | 444555666V
Lisa Anderson                 | 1994-06-18    | 777888999V
James Taylor                  | 1989-12-22    | 000111222V
Patricia Thomas               | 1991-04-10    | 333444555V
```

## ✅ Testing Scenarios

### 1. Create Customer (Minimum Fields)
1. Click "Add New" from Customers page
2. Fill Name: "Test User"
3. Fill NIC: "999888777V"
4. Fill DOB: "1990-01-01"
5. Click "Save Customer"
6. Verify customer appears in table

### 2. Create Customer (All Fields)
1. Click "Add New"
2. Fill Basic Info:
   - Name: "Full Test"
   - NIC: "111999888V"
   - DOB: "1985-05-15"
3. Add Mobile Numbers:
   - Click "Add" and enter "0712345678"
   - Click "Add" and enter "0787654321"
4. Add Address:
   - Click "Add Address"
   - Address Line 1: "123 Main Street"
   - Address Line 2: "Apt 456"
   - Country: Select "Sri Lanka"
   - City: Wait for dropdown, select "Colombo"
   - Click "Add Address" again for second address
5. Add Family Members:
   - Select from existing customers (if any)
6. Click "Save Customer"

### 3. Edit Customer
1. Click "Edit" next to any customer
2. Modify Name field
3. Change Mobile Numbers
4. Click "Update Customer"
5. Verify changes in list

### 4. Delete Customer
1. Click "Delete" button next to customer
2. Confirm deletion in dialog
3. Verify customer removed from list

### 5. Bulk Upload
1. Prepare Excel file with columns: Name, DOB, NIC
2. Click "Bulk Upload" button
3. Select Excel file
4. Click "Upload"
5. See success message
6. Wait 2-3 seconds for background processing
7. Refresh page to see new customers

### 6. Bulk Upload - Error Cases
Test with:
- Duplicate NIC (should fail on 2nd record)
- Invalid date format (not YYYY-MM-DD)
- Missing mandatory field

### 7. Family Member Linking
1. Create 2+ customers first
2. Edit one customer
3. Check family member checkboxes for others
4. Save and verify relationship
5. Note: Current customer is filtered from list

### 8. Address with Country-City Cascade
1. Add Address
2. Select Country: "India"
3. Wait for cities to load
4. Select City: "Mumbai"
5. Add another address with "USA"
6. Cities should update for new country

## 🔍 Validation Tests

### Server-Side Validation
- NIC Uniqueness: Try creating with duplicate NIC → should fail
- Mandatory Fields: Name, DOB, NIC required on customer
- Address Fields: Line1, Country, City required if adding address

### Client-Side Validation
- Required field indicators (*)
- Error messages show in red
- Form won't submit with incomplete addresses
- City dropdown empty until country selected

## 📊 Expected Results After Full Setup

### Customer List Page
- Shows all customers in table
- Columns: Name, NIC, DOB, Mobile Count, Actions
- Bulk Upload button with collapsible form
- Add New button
- Delete functionality with confirmation

### Customer Form
- 5 organized sections with clear labels
- Mandatory fields marked with *
- Working mobile number add/remove
- Address section with country/city cascade
- Family member checkboxes
- Form validation errors displayed
- Save/Update button changes based on edit mode

### Database
- Sample data preloaded
- Countries: Sri Lanka, India, USA, UK
- Cities linked to countries
- Initial test customers included

## 🐛 Troubleshooting

### Frontend Issues
**Dropdown shows no cities after country selection**
- Verify backend is running on port 8080
- Check browser console for API errors
- Ensure database has cities for selected country

**Form won't submit**
- Check for red error messages
- Ensure all mandatory fields filled
- If adding address, verify country and city selected

**Bulk upload not showing success**
- Verify Excel file format (Name, DOB, NIC columns)
- Check date format (YYYY-MM-DD)
- Wait 2 seconds and refresh page

### Backend Issues
**Database connection error**
- Verify MySQL is running
- Check database.sql was executed
- Verify application.properties has correct DB config

**NIC uniqueness fails on update**
- NIC value hasn't actually changed
- Original NIC is same as new value

## 📞 Database Initialization

The `database.sql` file contains:
1. Create `cms_db` database
2. Create all required tables
3. Insert sample countries (4)
4. Insert sample cities (9)
5. Insert sample customers (2) with data

This creates a ready-to-use system for immediate testing.

## 🎯 Success Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads on localhost:5173
- [ ] Customer list shows sample data
- [ ] Can create new customer
- [ ] Can edit customer
- [ ] Can delete customer
- [ ] Can add multiple mobile numbers
- [ ] Can add multiple addresses
- [ ] Country/City dropdown works with cascade
- [ ] Can select family members
- [ ] Bulk upload accepts Excel file
- [ ] Form validation works (required fields)
- [ ] NIC uniqueness enforced
