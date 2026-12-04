# Subnet Edit Feature - Interaction Flow Diagram

## User Interaction Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                     SUBNET PLANNING TOOL                            │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────┐    │
│  │ Subnet Hierarchy Table (HLD)                              │    │
│  │                                                            │    │
│  │  Supernet | /17    | /18    | /19    | ...               │    │
│  │  ────────────────────────────────────────────────────    │    │
│  │           | 10.5.0.0/17 [Colored Cell]                   │    │
│  │           |        ↑                                       │    │
│  │           |        │ Click allocated cell                 │    │
│  │           |        │ (Hover: "Data Center - Click to edit")    │
│  └────────────────────┼────────────────────────────────────┘      │
│                       │                                            │
│                       ▼                                            │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │           EDIT MODAL OPENS                              │     │
│  │  ┌───────────────────────────────────────────────┐     │     │
│  │  │ Edit Subnet Allocation                    [X] │     │     │
│  │  ├───────────────────────────────────────────────┤     │     │
│  │  │ Subnet: 10.5.0.0/17 (read-only)              │     │     │
│  │  │                                               │     │     │
│  │  │ General Function: [Data Center____________]  │     │     │
│  │  │                                               │     │     │
│  │  │ Specific Function: [Production____________]  │     │     │
│  │  │                                               │     │     │
│  │  │ VLAN: [100]  ← Real-time validation         │     │     │
│  │  │                                               │     │     │
│  │  │ VNI: [10100]                                 │     │     │
│  │  │                                               │     │     │
│  │  │ Color: [🎨 #FFCDD2] [Preview────]          │     │     │
│  │  │         ↑              ↑                      │     │     │
│  │  │         │              │ Live update          │     │     │
│  │  │         Pick color     │                      │     │     │
│  │  ├───────────────────────────────────────────────┤     │     │
│  │  │ [Delete] [Cancel] [Save Changes]             │     │     │
│  │  │     ↓        ↓           ↓                     │     │     │
│  │  └─────┼────────┼───────────┼──────────────────┘      │     │
│  └────────┼────────┼───────────┼─────────────────────────┘     │
│           │        │           │                                │
└───────────┼────────┼───────────┼────────────────────────────────┘
            │        │           │
            ▼        ▼           ▼
       ┌────────┬────────┬──────────────┐
       │ Delete │ Cancel │ Save Changes │
       └────┬───┴────┬───┴──────┬───────┘
            │        │          │
            ▼        ▼          ▼
```

## Detailed Flow Paths

### Path 1: SAVE CHANGES
```
User clicks "Save Changes" (or presses Enter)
    │
    ├─> validateEditVLAN()
    │   ├─> Check range (1-4096)
    │   └─> Check uniqueness
    │
    ├─> Check General Function not empty
    │
    ├─> Update VLAN tracking
    │   ├─> Remove old VLAN from usedVLANs Set
    │   └─> Add new VLAN to usedVLANs Set
    │
    ├─> Update allocation object
    │   ├─> allocation.genFunc = newValue
    │   ├─> allocation.specFunc = newValue
    │   ├─> allocation.vlan = newValue
    │   ├─> allocation.vni = newValue
    │   └─> allocation.color = newValue
    │
    ├─> rebuildAllocationCache(protocol)
    │
    ├─> renderHLD(protocol)
    │   ├─> Re-render subnet table
    │   └─> Show/hide children based on specFunc
    │
    ├─> updateDetailTable()
    │
    ├─> closeEditModal()
    │
    └─> showStatus("Updated ...", "success")
```

### Path 2: CANCEL
```
User clicks "Cancel" (or presses Escape, or clicks outside)
    │
    ├─> closeEditModal()
    │   ├─> Hide modal (remove .show class)
    │   ├─> Clear state variables
    │   │   ├─> currentEditAllocation = null
    │   │   ├─> currentEditProtocol = null
    │   │   └─> originalVLAN = null
    │   └─> Remove .editing highlight from cell
    │
    └─> NO CHANGES SAVED
```

### Path 3: DELETE
```
User clicks "Delete Allocation"
    │
    ├─> Confirm with user (confirm dialog)
    │
    ├─> If confirmed:
    │   ├─> deleteAllocation(currentEditAllocation)
    │   │   ├─> Remove VLAN from usedVLANs Set
    │   │   ├─> Remove from ipv4Allocations/ipv6Allocations array
    │   │   ├─> rebuildAllocationCache(protocol)
    │   │   ├─> renderHLD(protocol)
    │   │   │   └─> Children become available
    │   │   └─> updateDetailTable()
    │   │
    │   ├─> closeEditModal()
    │   │
    │   └─> showStatus("Allocation removed", "info")
    │
    └─> If cancelled: stay in modal
```

## Validation Flow

### VLAN Validation (Real-time)
```
User types in VLAN field
    │
    ├─> validateEditVLAN() triggered on 'input' event
    │
    ├─> Empty? → VALID (VLAN optional)
    │
    ├─> Check range
    │   ├─> < 1 or > 4096? → ERROR: "Must be between 1 and 4096"
    │   └─> In range → Continue
    │
    ├─> Check uniqueness
    │   ├─> usedVLANs.has(vlan) AND vlan ≠ originalVLAN?
    │   │   └─> ERROR: "VLAN already in use"
    │   └─> Not in use or is current → VALID
    │
    └─> Update UI
        ├─> VALID: Remove error class, clear error message
        └─> ERROR: Add error class, show error message
```

### General Function Validation (On Save)
```
User clicks "Save Changes"
    │
    ├─> Get value from editGenFunc input
    │
    ├─> Trim whitespace
    │
    ├─> Empty?
    │   ├─> YES → ERROR: "General Function is required"
    │   │         Focus on field, prevent save
    │   └─> NO → VALID, continue save
```

## State Management Flow

### Opening Modal
```
Click allocated cell
    │
    ├─> openEditModal(subnet, prefix, protocol)
    │
    ├─> Get allocation from cache
    │   └─> allocationCache[protocol].get(key)
    │
    ├─> Store state
    │   ├─> currentEditAllocation = allocation (object reference)
    │   ├─> currentEditProtocol = protocol
    │   └─> originalVLAN = allocation.vlan (for validation)
    │
    ├─> Populate form fields
    │   ├─> editSubnet.value = subnet/prefix
    │   ├─> editGenFunc.value = allocation.genFunc
    │   ├─> editSpecFunc.value = allocation.specFunc
    │   ├─> editVLAN.value = allocation.vlan
    │   ├─> editVNI.value = allocation.vni
    │   └─> editColor.value = allocation.color
    │
    ├─> updateColorPreview()
    │
    ├─> highlightEditingCell()
    │   └─> Add .editing class to cell
    │
    └─> Show modal (add .show class)
```

### Closing Modal
```
Any close trigger
    │
    ├─> closeEditModal()
    │
    ├─> Hide modal (remove .show class)
    │
    ├─> Clear state
    │   ├─> currentEditAllocation = null
    │   ├─> currentEditProtocol = null
    │   └─> originalVLAN = null
    │
    └─> Remove highlight
        └─> Remove .editing class from all cells
```

## Visual Feedback Flow

### Cell Highlighting
```
Allocated Cell States:
    │
    ├─> DEFAULT (allocated but not editing)
    │   ├─> Background: allocation.color
    │   ├─> Cursor: pointer
    │   ├─> Hover: scale(1.08) + shadow
    │   └─> Tooltip: "Function - Click to edit"
    │
    └─> EDITING (modal open for this cell)
        ├─> Everything from DEFAULT, PLUS:
        ├─> Outline: 3px solid #4CAF50
        ├─> Outline offset: 2px
        └─> Z-index: 20 (stays on top)
```

### Color Preview
```
User interacts with color picker
    │
    ├─> 'input' event on editColor
    │
    ├─> updateColorPreview() triggered
    │
    ├─> Get selected color
    │   └─> color = editColor.value (e.g., "#FF5733")
    │
    └─> Update preview box
        ├─> Background: color
        └─> Text: color.toUpperCase() (e.g., "#FF5733")
```

### Error States
```
Validation Error Occurs
    │
    ├─> Field with error (e.g., VLAN input)
    │   ├─> Add .error class
    │   ├─> Border: red (#f44336)
    │   └─> Background: pink (#ffebee)
    │
    ├─> Error message
    │   ├─> Add .show class
    │   ├─> Color: red (#f44336)
    │   └─> Text: specific error description
    │
    └─> Save button
        └─> Disabled by validation logic

Error Cleared
    │
    ├─> Remove .error class from field
    ├─> Remove .show class from message
    └─> Field returns to normal appearance
```

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    GLOBAL STATE                         │
├─────────────────────────────────────────────────────────┤
│ ipv4Allocations: Array<Allocation>                     │
│ ipv6Allocations: Array<Allocation>                     │
│ usedVLANs: Set<number>                                 │
│ allocationCache: { ipv4: Map, ipv6: Map }              │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Read/Write
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  EDIT MODAL STATE                       │
├─────────────────────────────────────────────────────────┤
│ currentEditAllocation: Allocation (object reference)   │
│ currentEditProtocol: 'ipv4' | 'ipv6'                   │
│ originalVLAN: number | ''                              │
└─────────────────────────────────────────────────────────┘
                          │
                          │ On Save
                          ▼
┌─────────────────────────────────────────────────────────┐
│                   UPDATE PIPELINE                       │
├─────────────────────────────────────────────────────────┤
│ 1. Modify allocation object (in-place)                 │
│ 2. Update usedVLANs Set                                │
│ 3. rebuildAllocationCache()                            │
│ 4. renderHLD() - O(n) where n = visible rows           │
│ 5. updateDetailTable() - O(m) where m = allocations    │
│ 6. updateLegend() - O(unique functions)                │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Result
                          ▼
┌─────────────────────────────────────────────────────────┐
│                      UI UPDATE                          │
├─────────────────────────────────────────────────────────┤
│ - HLD table cells re-colored                           │
│ - Tooltips updated                                     │
│ - Detail table rows updated                            │
│ - Legend items updated                                 │
│ - Child visibility changed (if specFunc changed)       │
│ - Success message shown                                │
└─────────────────────────────────────────────────────────┘
```

## Performance Characteristics

### Operation Complexity
```
openEditModal()          O(1)  - Cache lookup
validateEditVLAN()       O(1)  - Set lookup
updateColorPreview()     O(1)  - DOM update
saveEditModal()          O(1)  - Object modification
                         + O(n) - Re-render (n = visible rows)
rebuildAllocationCache() O(m)  - (m = total allocations)
closeEditModal()         O(1)  - State cleanup
```

### Memory Usage
```
Modal State:        3 variables (negligible)
DOM Elements:       1 modal + 7 form fields (< 5KB)
Event Listeners:    5 listeners (minimal)
CSS:                ~180 lines (< 10KB minified)
JavaScript:         ~170 lines (< 5KB minified)
```

## Browser Events Summary

```
┌──────────────────┬─────────────────┬──────────────────┐
│ Event            │ Element         │ Handler          │
├──────────────────┼─────────────────┼──────────────────┤
│ click            │ allocated cell  │ openEditModal    │
│ click            │ Save button     │ saveEditModal    │
│ click            │ Cancel button   │ closeEditModal   │
│ click            │ Delete button   │ deleteFromModal  │
│ click            │ X button        │ closeEditModal   │
│ click            │ modal overlay   │ closeEditModal   │
│ input            │ color picker    │ updateColorPreview│
│ input            │ VLAN field      │ validateEditVLAN │
│ keydown (Enter)  │ form inputs     │ saveEditModal    │
│ keydown (Escape) │ document        │ closeEditModal   │
└──────────────────┴─────────────────┴──────────────────┘
```

---

**Note**: All flows maintain data consistency and provide immediate visual feedback to the user.
