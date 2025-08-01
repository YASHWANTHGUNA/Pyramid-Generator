const form = document.getElementById('pyramidForm');
const pyramidDisplay = document.getElementById('pyramidDisplay');
const copyBtn = document.getElementById('copyBtn');
const colorInput = document.getElementById('color');

// Generate and display pyramid
function generatePyramid(height, character, inverted) {
  const count = height;
  let rows = [];

  function padRow(rowNumber, rowCount) {
    return " ".repeat(rowCount - rowNumber) +
      character.repeat(2 * rowNumber - 1) +
      " ".repeat(rowCount - rowNumber);
  }

  for (let i = 1; i <= count; i++) {
    if (inverted) {
      rows.unshift(padRow(i, count));
    } else {
      rows.push(padRow(i, count));
    }
  }
  return rows.join('\n');
}

// Update pyramid on form submit
form.addEventListener('submit', e => {
  e.preventDefault();
  const height = parseInt(document.getElementById('height').value, 10);
  const char = document.getElementById('char').value || '#';
  const inverted = document.getElementById('inverted').checked;
  const color = colorInput.value;

  const pyramid = generatePyramid(height, char[0], inverted);
  pyramidDisplay.textContent = pyramid;

  pyramidDisplay.style.setProperty('--pyramid-color', color);
});

// Copy to clipboard
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(pyramidDisplay.textContent);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => copyBtn.textContent = 'Copy to Clipboard', 1200);
});

// Initialize with default
form.dispatchEvent(new Event('submit'));
 