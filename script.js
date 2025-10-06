// JS - Updated with latest taxonomy codes
const GROUP_CODES = ['BWG', 'SPG'];
const BRAND_CODES = [
  'JPC', 'SPC', 'BTW', 'KWT', 'RBF', 'LKN', 'RVG', 'HIP', 'SGX', 'MMG', 'GMC', 'ALS', 'RVB', 'PLP', 'SPP', 'ERP'
];
const REGION_CODES = ['ALL', 'ONT', 'ROC'];
const COUNTRY_CODES = [
  'UK', 'CA', 'IE', 'ES', 'MX', 'NZ', 'AT', 'PA', 'LU'
];
const PRODUCTS = ['SB', 'CS']; // SB = Sports, CS = Casino
const LANGUAGE_CODES = [
  'EN', 'ES', 'FR', 'DE', 'PT', 'IT', 'NL'
];
const CREATIVE_CATEGORIES = ['G', 'P']; // G = Generic, P = Partnership/Sponsorship

// Updated CTA codes from Appendix B
const CTA_CODES = [
  'InstallApp',
  'Register',
  'RespGamble',
  'Branding',
  'Deposit',
  'PlayNow',
  'LearnMore',
  'WatchVideo',
  'ClaimBonus'
];

// Creative Format codes from Appendix B
const CREATIVE_FORMAT_CODES = [
  'STAT', 'GIF', 'HTML', 'VID5S', 'VID10S', 'VID15S', 'AUD15S', 'AUD30S', 'DOOH', 'CTV15S', 'CTV30S', 'CARO'
];

// Partner codes from Appendix B (for PTNR creative category)
const PARTNER_CODES = [
  'Williams', 'Arsenal', 'ManCity', 'Chelsea', 'Brighton', 'Bournmth', 'NottForest', 'BetSumCup', 
  'Springbok', 'TorMaple', 'ThiHen', 'FabRomano', 'GraSmith', 'AtlMadrid', 'MutMadrid', 'MiamiOpen', 
  'NatBankOp', 'SundAFC', 'FulhamFC'
];

function isJobId(str) {
  // JIRA or Other Job IDs without hyphens (e.g., CAN196 for JIRA CAN-196)
  return /^[A-Z]{2,10}\d{1,6}$/.test(str);
}

function isSnakeCase(str) {
  return /^[a-zA-Z0-9]+([A-Z][a-z0-9]+)*$/.test(str);
}
function isShortCode(str) {
  // Accepts PascalCase or CamelCase, 4-12 chars, no spaces/underscores
  return /^[A-Za-z]{4,12}$/.test(str);
}
function isSize(str) {
  return /^\d{2,4}x\d{2,4}$/.test(str);
}

function validateCreativeName() {
  const input = document.getElementById('creativeName').value.trim();
  const resultDiv = document.getElementById('creativeResult');
  const parts = input.split('_');
  let errors = [];

  // Minimum required fields (12 mandatory + 0-2 optional)
  if (parts.length < 12) {
    errors.push('❌ Creative name must have at least 12 mandatory parts separated by underscores.');
    errors.push('❌ Format: Group_Brand_Country_Region_Language_Product_ProductDetail_CreativeCategory_CreativeVisualDetail_CallToAction_CreativeFormat_Size_[CreativeJobID]_[CreativeContentDetail]');
  }

  // Validate mandatory fields (first 12 parts)
  if (parts.length >= 12) {
    // Field validations based on new taxonomy order
    if (!parts[0] || !GROUP_CODES.includes(parts[0])) {
      errors.push(`❌ Group code "<b>${parts[0] || 'MISSING'}</b>" is required and invalid. Valid codes: ${GROUP_CODES.join(', ')}`);
    }
    
    if (!parts[1] || !BRAND_CODES.includes(parts[1])) {
      errors.push(`❌ Brand code "<b>${parts[1] || 'MISSING'}</b>" is required and invalid. Valid codes: ${BRAND_CODES.join(', ')}`);
    }
    
    if (!parts[2] || !COUNTRY_CODES.includes(parts[2])) {
      errors.push(`❌ Country code "<b>${parts[2] || 'MISSING'}</b>" is required and invalid. Valid codes: ${COUNTRY_CODES.join(', ')}`);
    }
    
    if (!parts[3] || !REGION_CODES.includes(parts[3])) {
      errors.push(`❌ Region code "<b>${parts[3] || 'MISSING'}</b>" is required and invalid. Valid codes: ${REGION_CODES.join(', ')}`);
    }
    
    if (!parts[4] || !LANGUAGE_CODES.includes(parts[4])) {
      errors.push(`❌ Language code "<b>${parts[4] || 'MISSING'}</b>" is required and invalid. Valid codes: ${LANGUAGE_CODES.join(', ')}`);
    }
    
    if (!parts[5] || !PRODUCTS.includes(parts[5])) {
      errors.push(`❌ Product "<b>${parts[5] || 'MISSING'}</b>" is required and invalid. Valid codes: ${PRODUCTS.join(', ')} (SB=Sports, CS=Casino)`);
    }
    
    if (!parts[6] || parts[6].length < 2) {
      errors.push(`❌ Product detail "<b>${parts[6] || 'MISSING'}</b>" is required (e.g., Football, Roulette).`);
    }
    
    if (!parts[7] || !CREATIVE_CATEGORIES.includes(parts[7])) {
      errors.push(`❌ Creative category "<b>${parts[7] || 'MISSING'}</b>" is required and invalid. Valid codes: ${CREATIVE_CATEGORIES.join(', ')} (G=Generic, P=Partnership)`);
    }
    
    // Creative Visual Detail - short code for imagery (mandatory)
    if (!parts[8] || !isShortCode(parts[8])) {
      errors.push(`❌ Creative visual detail "<b>${parts[8] || 'MISSING'}</b>" is required and should be a short code (4-12 letters, e.g., ThiHen).`);
    }
    
    // Creative Call-to-action (mandatory)
    if (!parts[9] || !CTA_CODES.includes(parts[9])) {
      errors.push(`❌ Creative Call To Action "<b>${parts[9] || 'MISSING'}</b>" is required and invalid. Valid codes: ${CTA_CODES.join(', ')}`);
    }
    
    // Creative Format (mandatory)
    if (!parts[10] || !CREATIVE_FORMAT_CODES.includes(parts[10])) {
      errors.push(`❌ Creative Format "<b>${parts[10] || 'MISSING'}</b>" is required and invalid. Valid codes: ${CREATIVE_FORMAT_CODES.join(', ')}`);
    }
    
    // Size validation (mandatory)
    if (!parts[11] || !isSize(parts[11])) {
      errors.push(`❌ Size "<b>${parts[11] || 'MISSING'}</b>" is required and should be in format like 300x250.`);
    }
    
    // Optional fields validation
    if (parts.length > 12) {
      // Creative Job ID (optional - position 12)
      if (parts[12] && parts[12].trim() !== '' && !isJobId(parts[12])) {
        errors.push(`❌ Creative Job ID "<b>${parts[12]}</b>" is invalid. Should be JIRA/Job ID without hyphens (e.g., CAN196).`);
      }
      
      // Creative Content Detail (optional - position 13)
      if (parts[13] && parts[13].trim() !== '' && !isSnakeCase(parts[13])) {
        errors.push(`❌ Creative content detail "<b>${parts[13]}</b>" is invalid. Should be in SnakeCase (e.g., WelcomeBonus).`);
      }
    }
  }

  // Display results
  if (errors.length === 0) {
    resultDiv.innerHTML = `<span style="color:green;">✅ Creative name is valid!</span>`;
  } else {
    resultDiv.innerHTML = errors.join('<br>');
  }
}

// Excel-like Grid Generator
let gridData = [];
let rowCounter = 0;
let selectedCell = null;
let autocompleteOptions = {};
let dragStartCell = null;

function initializeGenerator() {
  // Initialize autocomplete options
  autocompleteOptions = {
    0: GROUP_CODES,
    1: BRAND_CODES,
    2: COUNTRY_CODES,
    3: REGION_CODES,
    4: LANGUAGE_CODES,
    5: PRODUCTS,
    7: CREATIVE_CATEGORIES,
    9: CTA_CODES,
    10: CREATIVE_FORMAT_CODES
  };
  
  // Add initial rows
  addRows(10);
  
  // Setup event listeners
  setupGridEventListeners();
}

function addRows(count = 1) {
  const tbody = document.getElementById('gridBody');
  
  for (let i = 0; i < count; i++) {
    const row = document.createElement('tr');
    row.className = 'grid-row';
    row.dataset.row = rowCounter;
    
    // Add checkbox cell
    const checkboxCell = document.createElement('td');
    checkboxCell.className = 'row-selector';
    checkboxCell.innerHTML = `<input type="checkbox" class="row-select" data-row="${rowCounter}">`;
    row.appendChild(checkboxCell);
    
    // Add data cells
    for (let col = 0; col < 16; col++) {
      const cell = document.createElement('td');
      cell.className = 'grid-cell';
      cell.dataset.row = rowCounter;
      cell.dataset.col = col;
      
      if (col < 14) {
        // Input cells
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'cell-input';
        input.dataset.row = rowCounter;
        input.dataset.col = col;
        
        if (col >= 12) {
          input.className += ' optional-input';
          input.placeholder = col === 12 ? 'CAN196' : 'WelcomeBonus';
        }
        
        cell.appendChild(input);
      } else if (col === 14) {
        // Generated name cell
        cell.className += ' generated-cell';
      } else {
        // Status cell
        cell.className += ' status-cell';
      }
      
      row.appendChild(cell);
    }
    
    tbody.appendChild(row);
    rowCounter++;
  }
}

function setupGridEventListeners() {
  const grid = document.getElementById('excelGrid');
  
  // Handle input events for autocomplete
  grid.addEventListener('input', handleCellInput);
  grid.addEventListener('keydown', handleKeyNavigation);
  grid.addEventListener('focus', handleCellFocus, true);
  grid.addEventListener('mousedown', handleMouseDown);
  grid.addEventListener('mouseover', handleMouseOver);
  grid.addEventListener('mouseup', handleMouseUp);
  
  // Hide autocomplete when clicking outside
  document.addEventListener('click', hideAutocomplete);
}

function handleCellInput(e) {
  if (!e.target.classList.contains('cell-input')) return;
  
  const col = parseInt(e.target.dataset.col);
  const value = e.target.value;
  
  // Show autocomplete for columns with predefined options
  if (autocompleteOptions[col]) {
    showAutocomplete(e.target, autocompleteOptions[col], value);
  } else {
    hideAutocomplete();
  }
}

function handleKeyNavigation(e) {
  if (!e.target.classList.contains('cell-input')) return;
  
  const currentRow = parseInt(e.target.dataset.row);
  const currentCol = parseInt(e.target.dataset.col);
  
  switch (e.key) {
    case 'Enter':
      e.preventDefault();
      navigateToCell(currentRow + 1, currentCol);
      break;
    case 'Tab':
      e.preventDefault();
      if (e.shiftKey) {
        navigateToCell(currentRow, currentCol - 1);
      } else {
        navigateToCell(currentRow, currentCol + 1);
      }
      break;
    case 'ArrowUp':
      e.preventDefault();
      navigateToCell(currentRow - 1, currentCol);
      break;
    case 'ArrowDown':
      e.preventDefault();
      navigateToCell(currentRow + 1, currentCol);
      break;
    case 'ArrowLeft':
      if (e.target.selectionStart === 0) {
        e.preventDefault();
        navigateToCell(currentRow, currentCol - 1);
      }
      break;
    case 'ArrowRight':
      if (e.target.selectionStart === e.target.value.length) {
        e.preventDefault();
        navigateToCell(currentRow, currentCol + 1);
      }
      break;
  }
}

function navigateToCell(row, col) {
  if (col < 0) {
    col = 13;
    row--;
  } else if (col > 13) {
    col = 0;
    row++;
  }
  
  if (row < 0) return;
  
  // Add new row if navigating beyond existing rows
  if (row >= rowCounter) {
    addRows(1);
  }
  
  const cell = document.querySelector(`input[data-row="${row}"][data-col="${col}"]`);
  if (cell) {
    cell.focus();
    cell.select();
  }
}

function showAutocomplete(input, options, value) {
  const dropdown = document.getElementById('autocompleteDropdown');
  const rect = input.getBoundingClientRect();
  
  // Filter options based on input
  const filteredOptions = options.filter(option => 
    option.toLowerCase().includes(value.toLowerCase())
  );
  
  if (filteredOptions.length === 0 || (filteredOptions.length === 1 && filteredOptions[0] === value)) {
    hideAutocomplete();
    return;
  }
  
  dropdown.innerHTML = '';
  dropdown.style.left = rect.left + 'px';
  dropdown.style.top = (rect.bottom + window.scrollY) + 'px';
  dropdown.style.width = rect.width + 'px';
  dropdown.style.display = 'block';
  
  filteredOptions.forEach(option => {
    const item = document.createElement('div');
    item.className = 'autocomplete-item';
    item.textContent = option;
    item.onclick = () => {
      input.value = option;
      hideAutocomplete();
      input.focus();
    };
    dropdown.appendChild(item);
  });
}

function hideAutocomplete() {
  document.getElementById('autocompleteDropdown').style.display = 'none';
}

function handleCellFocus(e) {
  if (e.target.classList.contains('cell-input')) {
    selectedCell = e.target;
    e.target.parentElement.classList.add('selected-cell');
  }
}

// Drag to fill functionality
function handleMouseDown(e) {
  if (e.target.classList.contains('cell-input')) {
    dragStartCell = e.target;
    e.target.parentElement.classList.add('drag-start');
  }
}

function handleMouseOver(e) {
  if (dragStartCell && e.buttons === 1 && e.target.classList.contains('cell-input')) {
    // Highlight cells being dragged over
    const cells = getSelectedRange(dragStartCell, e.target);
    clearDragHighlight();
    cells.forEach(cell => {
      cell.parentElement.classList.add('drag-highlight');
    });
  }
}

function handleMouseUp(e) {
  if (dragStartCell && e.target.classList.contains('cell-input') && dragStartCell !== e.target) {
    // Fill range with drag start value
    const cells = getSelectedRange(dragStartCell, e.target);
    const value = dragStartCell.value;
    
    cells.forEach(cell => {
      if (cell !== dragStartCell) {
        cell.value = value;
      }
    });
  }
  
  clearDragHighlight();
  dragStartCell = null;
}

function getSelectedRange(startCell, endCell) {
  const startRow = parseInt(startCell.dataset.row);
  const startCol = parseInt(startCell.dataset.col);
  const endRow = parseInt(endCell.dataset.row);
  const endCol = parseInt(endCell.dataset.col);
  
  const minRow = Math.min(startRow, endRow);
  const maxRow = Math.max(startRow, endRow);
  const minCol = Math.min(startCol, endCol);
  const maxCol = Math.max(startCol, endCol);
  
  const cells = [];
  for (let row = minRow; row <= maxRow; row++) {
    for (let col = minCol; col <= maxCol; col++) {
      const cell = document.querySelector(`input[data-row="${row}"][data-col="${col}"]`);
      if (cell) cells.push(cell);
    }
  }
  
  return cells;
}

function clearDragHighlight() {
  document.querySelectorAll('.drag-highlight, .drag-start, .selected-cell').forEach(cell => {
    cell.classList.remove('drag-highlight', 'drag-start', 'selected-cell');
  });
}

function fillDown() {
  const selectedRows = Array.from(document.querySelectorAll('.row-select:checked')).map(cb => 
    parseInt(cb.dataset.row)
  ).sort((a, b) => a - b);
  
  if (selectedRows.length < 2) {
    alert('Please select at least 2 rows to fill down');
    return;
  }
  
  const firstRow = selectedRows[0];
  
  // Get values from first selected row
  const sourceValues = [];
  for (let col = 0; col < 14; col++) {
    const cell = document.querySelector(`input[data-row="${firstRow}"][data-col="${col}"]`);
    sourceValues[col] = cell ? cell.value : '';
  }
  
  // Fill down to other selected rows
  selectedRows.slice(1).forEach(row => {
    for (let col = 0; col < 14; col++) {
      const cell = document.querySelector(`input[data-row="${row}"][data-col="${col}"]`);
      if (cell) {
        cell.value = sourceValues[col];
      }
    }
  });
  
  showToast(`Filled down values to ${selectedRows.length - 1} rows`);
}

function removeSelectedRows() {
  const checkboxes = document.querySelectorAll('.row-select:checked');
  checkboxes.forEach(checkbox => {
    const row = checkbox.closest('tr');
    row.remove();
  });
  
  document.getElementById('selectAll').checked = false;
  showToast(`Removed ${checkboxes.length} rows`);
}

function toggleSelectAll() {
  const selectAll = document.getElementById('selectAll');
  const checkboxes = document.querySelectorAll('.row-select');
  
  checkboxes.forEach(checkbox => {
    checkbox.checked = selectAll.checked;
  });
}

function generateAllNames() {
  const rows = document.querySelectorAll('.grid-row');
  let successCount = 0;
  let errorCount = 0;
  
  rows.forEach(row => {
    const result = generateRowName(row);
    if (result.success) {
      successCount++;
    } else {
      errorCount++;
    }
  });
  
  const bulkResults = document.getElementById('bulkResults');
  bulkResults.innerHTML = `
    <div class="bulk-summary">
      <h3>Generation Results</h3>
      <p>✅ Successfully generated: <strong>${successCount}</strong> names</p>
      ${errorCount > 0 ? `<p>❌ Errors: <strong>${errorCount}</strong> rows</p>` : ''}
    </div>
  `;
}

function generateRowName(row) {
  const inputs = row.querySelectorAll('.cell-input');
  const values = Array.from(inputs).map(input => input.value.trim());
  const errors = [];
  
  // Validate mandatory fields (0-11)
  const fieldNames = ['Group', 'Brand', 'Country', 'Region', 'Language', 'Product', 
                     'Product Detail', 'Category', 'Visual Detail', 'Call to Action', 
                     'Creative Format', 'Size'];
  
  for (let i = 0; i < 12; i++) {
    if (!values[i]) {
      errors.push(`${fieldNames[i]} is required`);
    }
  }
  
  // Validate formats
  if (values[6] && values[6].length < 2) errors.push('Product Detail must be at least 2 characters');
  if (values[8] && !isShortCode(values[8])) errors.push('Visual Detail must be a short code');
  if (values[11] && !isSize(values[11])) errors.push('Size must be in format like 300x250');
  if (values[12] && !isJobId(values[12])) errors.push('Job ID format invalid');
  if (values[13] && !isSnakeCase(values[13])) errors.push('Content Detail must be SnakeCase');
  
  const generatedCell = row.querySelector('.generated-cell');
  const statusCell = row.querySelector('.status-cell');
  
  if (errors.length > 0) {
    generatedCell.innerHTML = '';
    statusCell.innerHTML = `<span class="error-status" title="${errors.join(', ')}">❌ Error</span>`;
    return { success: false, errors };
  }
  
  // Generate creative name
  let creativeName = values.slice(0, 12).join('_');
  if (values[12]) creativeName += '_' + values[12];
  if (values[13]) creativeName += '_' + values[13];
  
  generatedCell.innerHTML = `<span class="generated-text" onclick="copyText('${creativeName}')" title="Click to copy">${creativeName}</span>`;
  statusCell.innerHTML = '<span class="success-status">✅ Generated</span>';
  
  return { success: true, name: creativeName };
}

function clearAllRows() {
  document.getElementById('gridBody').innerHTML = '';
  rowCounter = 0;
  document.getElementById('bulkResults').innerHTML = '';
  addRows(10);
  showToast('Grid cleared and reset with 10 new rows');
}

function exportResults() {
  const generatedCells = document.querySelectorAll('.generated-text');
  const results = Array.from(generatedCells).map(cell => cell.textContent);
  
  if (results.length === 0) {
    alert('No generated names to export. Please generate names first.');
    return;
  }
  
  const blob = new Blob([results.join('\\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'creative_names.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast(`Exported ${results.length} creative names!`);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!');
  }).catch(() => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showToast('Copied to clipboard!');
  });
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 100);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => document.body.removeChild(toast), 300);
  }, 2000);
}

function validateGenerated(creativeName) {
  document.getElementById('creativeName').value = creativeName;
  validateCreativeName();
  document.querySelector('.validator-container').scrollIntoView({ behavior: 'smooth' });
}

function copyExampleToInput(exampleText) {
  document.getElementById('creativeName').value = exampleText;
  document.getElementById('creativeName').focus();
  showToast('Example loaded! Click Validate to test it.');
}

// Initialize generator when page loads
window.addEventListener('load', initializeGenerator);