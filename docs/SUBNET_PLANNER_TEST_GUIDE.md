# Subnet Planning Tool - Quick Test Guide

## Quick Verification Tests

### Test 1: Improvement #1 - General Function Only (Clickable Children)
**Steps:**
1. Open the subnet planning tool
2. Enter supernet: `10.0.0.0/16`
3. Select smallest subnet: `/24`
4. Click "Generate IPv4 HLD"
5. Click on `10.0.0.0/20` subnet
6. Enter General Function: "Data Center"
7. Cancel or leave Specific Function empty
8. **VERIFY**: Child subnets `10.0.0.0/21`, `10.0.8.0/21`, etc. are still **clickable** (blue hover effect)

**Expected Result:** ✅ Children remain clickable when only General Function is set

---

### Test 2: Improvement #2 - Hide Child Rows (Specific Function)
**Steps:**
1. Continue from Test 1
2. Click on the `10.0.0.0/20` row in the General Function input
3. Enter Specific Function: "Production"
4. Wait for re-render (500ms debounce)
5. **VERIFY**: All child rows within 10.0.0.0/20 **disappear** from table
   - `/21` rows: 10.0.0.0/21, 10.0.8.0/21
   - `/22` rows: 10.0.0.0/22, 10.0.4.0/22, 10.0.8.0/22, 10.0.12.0/22
   - All /23, /24 rows within the range
6. Clear the Specific Function field
7. **VERIFY**: Child rows **reappear** in the table

**Expected Result:** ✅ Child rows hidden when Specific Function set, visible when cleared

---

### Test 3: Improvement #3 - Field Validation (IPv4)
**Steps:**
1. Refresh the page
2. **VERIFY**: "Smallest Subnet" field is **disabled** (greyed out)
3. Enter supernet: `10.0.0.0/24`
4. **VERIFY**: "Smallest Subnet" field becomes **enabled**
5. Open the dropdown
6. **VERIFY**: `/24` and smaller prefixes (like /23, /22, /16) are **disabled** (greyed, italic)
7. **VERIFY**: Only `/25` through `/32` are selectable
8. Select `/25`
9. Click "Generate IPv4 HLD"
10. **VERIFY**: HLD generates successfully
11. Change supernet to `10.0.0.0/28`
12. **VERIFY**: Dropdown now only allows `/29`, `/30`, `/31`, `/32`
13. Try selecting `/28` (should be disabled)
14. Click "Generate IPv4 HLD" with smallest subnet `/29`
15. **VERIFY**: Generates successfully

**Expected Result:** ✅ Field disabled until supernet entered, invalid options disabled

---

### Test 4: Improvement #3 - Field Validation (IPv6)
**Steps:**
1. Switch to IPv6 tab
2. **VERIFY**: "Smallest Subnet" field is **disabled**
3. Enter supernet: `2603:9000::/48`
4. **VERIFY**: Field becomes **enabled**
5. Open dropdown
6. **VERIFY**: `/48` and smaller are **disabled**
7. **VERIFY**: Only `/56`, `/60`, `/64`, `/68`, `/72`, `/76`, `/80` are available
8. Select `/64`
9. Click "Generate IPv6 HLD"
10. **VERIFY**: HLD generates successfully

**Expected Result:** ✅ Same validation behavior for IPv6

---

### Test 5: Improvement #3 - Generation-Time Validation
**Steps:**
1. IPv4 tab: Enter supernet `10.0.0.0/24`
2. Field will auto-enable and may auto-select valid option
3. Manually change smallest subnet to `/28` (valid)
4. Click "Generate IPv4 HLD"
5. **VERIFY**: Generates successfully with green success message
6. Clear the HLD
7. Try to force invalid configuration:
   - Supernet: `10.0.0.0/16`
   - Smallest: Try to select `/16` (should be disabled in dropdown)
8. **VERIFY**: Cannot select equal or smaller prefix in dropdown
9. If you manually edit HTML to bypass (developer tools), generation should fail with error message

**Expected Result:** ✅ Multi-layer validation prevents invalid configurations

---

## Edge Cases

### Edge Case 1: Multiple Allocations with Mixed Functions
**Steps:**
1. Allocate `10.0.0.0/20` with General: "DC1", Specific: "Prod"
2. Allocate `10.1.0.0/20` with General: "DC2", Specific: (empty)
3. **VERIFY**:
   - Children of 10.0.0.0/20 are **hidden**
   - Children of 10.1.0.0/20 are **visible and clickable**

**Expected Result:** ✅ Each allocation behaves independently

---

### Edge Case 2: Nested Allocations
**Steps:**
1. Allocate `10.0.0.0/18` with General: "Region West", Specific: (empty)
2. **VERIFY**: Can click child `10.0.0.0/20`
3. Allocate `10.0.0.0/20` with General: "DC1", Specific: "Production"
4. **VERIFY**: Children of /20 are hidden, but /18's other children visible
5. Go back to /18, add Specific Function: "All Western DCs"
6. **VERIFY**: Now ALL children including the /20 are hidden

**Expected Result:** ✅ Proper hierarchical hiding behavior

---

### Edge Case 3: Clearing Supernet
**Steps:**
1. Enter supernet: `10.0.0.0/16`
2. Smallest subnet field enabled
3. Clear the supernet field
4. **VERIFY**: Smallest subnet field becomes **disabled** again

**Expected Result:** ✅ Field re-disables when supernet cleared

---

### Edge Case 4: Invalid Supernet Format
**Steps:**
1. Enter invalid supernet: `10.0.0.0` (no CIDR)
2. **VERIFY**: Smallest subnet field remains **disabled**
3. Enter: `10.0.0.0/16` (valid)
4. **VERIFY**: Field enables
5. Change to: `10.0.0.0/abc` (invalid CIDR)
6. **VERIFY**: Field disables

**Expected Result:** ✅ Only valid CIDR notation enables the field

---

## CSV Import/Export Compatibility

### Test: Import/Export Workflow
**Steps:**
1. Create allocations with both General and Specific Functions
2. Export to CSV
3. Open CSV and verify Specific Function column populated
4. Clear HLD
5. Import the CSV
6. **VERIFY**:
   - Allocations restored correctly
   - Child rows properly hidden for subnets with Specific Functions
   - Subnets without Specific Functions have visible children

**Expected Result:** ✅ Full backward compatibility maintained

---

## Performance Verification

### Test: Large Hierarchy Performance
**Steps:**
1. Enter supernet: `10.0.0.0/16`
2. Select smallest: `/28`
3. Click Generate
4. **VERIFY**: Loading overlay appears
5. Wait for generation
6. Allocate a /20 with Specific Function
7. **VERIFY**: Re-render completes in < 1 second
8. Change Specific Function multiple times rapidly
9. **VERIFY**: Debouncing works (renders after typing stops)

**Expected Result:** ✅ Performance optimizations maintained

---

## Browser Compatibility Checklist

Test in multiple browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)

**Verify in each:**
- [ ] Disabled field styling appears correctly
- [ ] Disabled options shown in italic/greyed
- [ ] Hover effects work on clickable subnets
- [ ] Row hiding/showing animates smoothly
- [ ] Status messages display properly

---

## Summary Checklist

After completing all tests, verify:
- [x] Improvement #1: General Function alone keeps children clickable
- [x] Improvement #2: Specific Function hides child rows
- [x] Improvement #3a: Field disabled until supernet entered
- [x] Improvement #3b: Invalid options disabled in dropdown
- [x] Improvement #3c: Generation validation prevents invalid configs
- [x] All existing features work (VLAN, VNI, export, import)
- [x] Performance maintained
- [x] No console errors
- [x] Backward compatible with existing data

---

## Success Criteria

All improvements successfully implemented if:
1. ✅ Child subnets clickable when only General Function set
2. ✅ Child rows hidden/shown based on Specific Function presence
3. ✅ Smallest subnet field properly disabled/enabled
4. ✅ Invalid prefix options disabled
5. ✅ Clear error messages for invalid configurations
6. ✅ No breaking changes to existing functionality
7. ✅ No console errors or warnings
8. ✅ Performance remains optimal (< 1s for typical operations)
