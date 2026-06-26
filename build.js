const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const destDir = path.join(__dirname, 'www');

console.log('--- Starting Build Process ---');

// 1. Create www folder if it doesn't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir);
  console.log('Created directory: www/');
} else {
  // Clean build folder
  console.log('Cleaning existing www/ directory...');
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir);
}

// 2. Files to copy directly
const filesToCopy = ['index.html', 'style.css', 'app.js'];
filesToCopy.forEach(file => {
  const srcPath = path.join(srcDir, file);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(destDir, file));
    console.log(`Copied: ${file} -> www/${file}`);
  } else {
    console.warn(`Warning: ${file} not found in workspace root!`);
  }
});

// 3. Helper to recursively copy directories
function copyFolderSync(from, to) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(to);
  }
  fs.readdirSync(from).forEach(element => {
    const fromPath = path.join(from, element);
    const toPath = path.join(to, element);
    
    // Ignore patterns
    if (
      element === 'node_modules' ||
      element === '.git' ||
      element === '.github' ||
      element === 'functions' ||
      element === 'www' ||
      element === '.capacitor' ||
      element === 'android' ||
      element === 'ios'
    ) {
      return;
    }
    
    const stat = fs.lstatSync(fromPath);
    if (stat.isFile()) {
      fs.copyFileSync(fromPath, toPath);
    } else if (stat.isDirectory()) {
      copyFolderSync(fromPath, toPath);
    }
  });
}

// 4. Copy assets folder (if exists)
const assetsSrc = path.join(srcDir, 'assets');
const assetsDest = path.join(destDir, 'assets');
if (fs.existsSync(assetsSrc)) {
  copyFolderSync(assetsSrc, assetsDest);
  console.log('Copied folder: assets/ -> www/assets/');
} else {
  console.warn('Warning: assets/ folder not found!');
}

console.log('--- Build Completed Successfully ---');
