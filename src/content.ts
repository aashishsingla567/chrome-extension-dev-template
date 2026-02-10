console.log('Content script loaded on:', window.location.href);

// Example: Add a floating button to the page
const button = document.createElement('button');
button.textContent = '🚀 Extension Active';
button.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999;
  padding: 10px 20px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-family: sans-serif;
  font-size: 14px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
`;

button.addEventListener('click', () => {
  alert('Hello from Chrome Extension!');
});

document.body.appendChild(button);
