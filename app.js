/* 
  Drawing Canvas Application - Core JavaScript Controller
  Interactions: 
    - Drawing Tools: Selection (1), Rectangle (2), Diamond (3), Circle (4), Arrow (5), Line (6), Pencil (7), Text (8), Image (9), Eraser (0)
    - Locking: Toggle Tool locking behavior
    - Keyboard Shortcuts: 1-9, 0, H (Hand/Pan), Space (Hold to Pan), Ctrl+Z (Undo), Ctrl+Y (Redo), Escape (Cancel/Reset)
    - Navigation: Canvas Panning (Middle click drag, or Space + drag) and Zooming (Mouse wheel zoom)
    - Customization: Stroke Color, Fill Style, Stroke Width, Stroke Pattern
*/

// --- State Variables ---
let shapes = [];
let undoStack = [];
let redoStack = [];

let activeTool = 'selection'; // Default tool as highlighted in the screenshot
let isLocked = false; // Lock tool toggle
let isDrawing = false;
let isPanning = false;
let isPanningTemporarily = false; // Triggered when Space is held down
let lastActiveTool = 'selection'; // Remembers tool before temporary space pan

// Style Settings Defaults
let strokeColor = '#1e1e1e';
let fillStyle = 'transparent'; // 'transparent', 'semi', 'solid'
let strokeWidth = 2;
let strokePattern = 'solid'; // 'solid', 'dashed', 'dotted'

// Transform/Coordinate state
let panX = 0;
let panY = 0;
let zoom = 1;
let startX = 0;
let startY = 0;
let currentShape = null;

// Selection moving state
let selectedShapeIndex = -1;
let dragStartX = 0;
let dragStartY = 0;
let originalShapePos = { x: 0, y: 0, points: [] };

// DOM Elements
let canvas, ctx, container;
let settingsPanel;

// --- Initialize App ---
window.addEventListener('DOMContentLoaded', () => {
  canvas = document.getElementById('drawing-canvas');
  ctx = canvas.getContext('2d');
  container = document.querySelector('.canvas-container');
  settingsPanel = document.getElementById('settings-panel');

  // Set initial canvas resolution
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Setup Event Listeners
  initToolbar();
  initCanvasEvents();
  initShortcutKeys();
  initSettingsPanel();
  initActionControls();

  // Highlight initial active tool
  setActiveTool('selection');
  showToast("Ready! Press 1-9 or Space to draw.");
});

// --- High DPI Retina Canvas Resizing ---
function resizeCanvas() {
  const rect = container.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.resetTransform();
  ctx.scale(dpr, dpr);
  render();
}

// --- Active Tool management ---
function setActiveTool(tool) {
  // If panning temporarily via Spacebar, keep current state intact
  if (isPanningTemporarily && tool !== 'hand') return;

  activeTool = tool;

  // Update Toolbar UI active state
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  const activeBtn = document.querySelector(`.tool-btn[data-tool="${tool}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }

  // Update Cursor display
  if (tool === 'hand') {
    canvas.style.cursor = 'grab';
  } else if (tool === 'selection') {
    canvas.style.cursor = 'default';
  } else if (tool === 'eraser') {
    canvas.style.cursor = 'cell';
  } else if (tool === 'text') {
    canvas.style.cursor = 'text';
  } else {
    canvas.style.cursor = 'crosshair';
  }

  // Update Left Panel visibility. Hide for select/hand/eraser, show for drawing shapes
  if (['rect', 'diamond', 'circle', 'arrow', 'line', 'pencil', 'text', 'image'].includes(tool)) {
    settingsPanel.classList.remove('hidden');
  } else {
    // Keep visible so user can customize properties beforehand if desired
    settingsPanel.classList.remove('hidden');
  }
}

// --- Toolbar Click Event Hooks ---
function initToolbar() {
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tool = btn.getAttribute('data-tool');

      if (tool === 'lock') {
        isLocked = !isLocked;
        btn.classList.toggle('locked', isLocked);
        const lockIcon = btn.querySelector('i');
        if (isLocked) {
          lockIcon.className = 'fa-solid fa-lock';
          showToast("Tool lock enabled");
        } else {
          lockIcon.className = 'fa-solid fa-lock-open';
          showToast("Tool lock disabled");
        }
      } else if (tool === 'library') {
        // Shapes/Library custom function
        addLibraryShape();
      } else {
        setActiveTool(tool);
      }
    });
  });
}

// --- Dynamic Settings Panel ---
function initSettingsPanel() {
  // Color Palette listeners
  document.querySelectorAll('.color-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
      option.classList.add('active');
      strokeColor = option.getAttribute('data-color');
      
      // Update selected shape if selection mode is active
      updateSelectedShapeProperty('color', strokeColor);
    });
  });

  // Custom Color Input
  const customColorInput = document.getElementById('custom-color');
  if (customColorInput) {
    customColorInput.addEventListener('input', (e) => {
      strokeColor = e.target.value;
      updateSelectedShapeProperty('color', strokeColor);
    });
  }

  // Fill Style Segments
  const fillBtns = document.querySelectorAll('#fill-section .segment-btn');
  fillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      fillBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      fillStyle = btn.getAttribute('data-fill');
      updateSelectedShapeProperty('fill', fillStyle);
    });
  });

  // Stroke Width Segments
  const widthBtns = document.querySelectorAll('#width-section .segment-btn');
  widthBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      widthBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      strokeWidth = parseInt(btn.getAttribute('data-width'));
      updateSelectedShapeProperty('width', strokeWidth);
    });
  });

  // Stroke Pattern Segments
  const patternBtns = document.querySelectorAll('#pattern-section .segment-btn');
  patternBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      patternBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      strokePattern = btn.getAttribute('data-pattern');
      updateSelectedShapeProperty('style', strokePattern);
    });
  });
}

// Update properties of the active selected shape instantly
function updateSelectedShapeProperty(property, value) {
  if (activeTool === 'selection' && selectedShapeIndex !== -1) {
    saveState(); // Record to undo stack before editing
    shapes[selectedShapeIndex][property] = value;
    render();
  }
}

// --- Action Controls (Theme, Undo, Redo, Zoom, Clear, Export) ---
function initActionControls() {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    
    // Update theme icon
    const icon = themeToggle.querySelector('i');
    if (newTheme === 'dark') {
      icon.className = 'fa-solid fa-sun';
      showToast("Dark mode activated");
    } else {
      icon.className = 'fa-solid fa-moon';
      showToast("Light mode activated");
    }
    render();
  });

  // Undo Button
  document.getElementById('undo-btn').addEventListener('click', triggerUndo);
  // Redo Button
  document.getElementById('redo-btn').addEventListener('click', triggerRedo);

  // Clear Canvas Button
  document.getElementById('clear-btn').addEventListener('click', () => {
    if (shapes.length === 0) return;
    saveState();
    shapes = [];
    selectedShapeIndex = -1;
    render();
    showToast("Canvas cleared");
  });

  // Export/Download Button
  document.getElementById('export-btn').addEventListener('click', exportAsPNG);

  // Zoom In / Out controls
  document.getElementById('zoom-out').addEventListener('click', () => adjustZoom(-0.1));
  document.getElementById('zoom-in').addEventListener('click', () => adjustZoom(0.1));
  document.getElementById('zoom-reset').addEventListener('click', () => {
    zoom = 1;
    panX = 0;
    panY = 0;
    updateZoomDisplay();
    render();
    showToast("Zoom reset");
  });
}

function adjustZoom(amount) {
  const oldZoom = zoom;
  zoom = Math.max(0.2, Math.min(5, zoom + amount));
  
  // Pivot zoom on center of canvas
  const centerX = canvas.clientWidth / 2;
  const centerY = canvas.clientHeight / 2;
  panX = centerX - (centerX - panX) * (zoom / oldZoom);
  panY = centerY - (centerY - panY) * (zoom / oldZoom);
  
  updateZoomDisplay();
  render();
}

function updateZoomDisplay() {
  const display = document.getElementById('zoom-percent');
  if (display) {
    display.textContent = `${Math.round(zoom * 100)}%`;
  }
}

// --- Keyboard Shortcuts Configuration ---
function initShortcutKeys() {
  window.addEventListener('keydown', (e) => {
    // If typing in the text element, don't trigger shortcuts
    if (document.querySelector('.canvas-text-input')) return;

    const key = e.key;

    // Undo/Redo key bindings
    if ((e.ctrlKey || e.metaKey) && key.toLowerCase() === 'z') {
      e.preventDefault();
      triggerUndo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && key.toLowerCase() === 'y') {
      e.preventDefault();
      triggerRedo();
      return;
    }

    // Number hotkeys matching toolbar layout subscript tags
    if (key === '1') setActiveTool('selection');
    if (key === '2') setActiveTool('rect');
    if (key === '3') setActiveTool('diamond');
    if (key === '4') setActiveTool('circle');
    if (key === '5') setActiveTool('arrow');
    if (key === '6') setActiveTool('line');
    if (key === '7') setActiveTool('pencil');
    if (key === '8') setActiveTool('text');
    if (key === '9') setActiveTool('image');
    if (key === '0') setActiveTool('eraser');

    // Pan tool bindings
    if (key.toLowerCase() === 'h') setActiveTool('hand');

    // Spacebar temporary Pan handler
    if (key === ' ' && !isPanningTemporarily && activeTool !== 'hand') {
      isPanningTemporarily = true;
      lastActiveTool = activeTool;
      canvas.style.cursor = 'grabbing';
      
      // Visual feedback in toolbar
      document.querySelectorAll('.tool-btn').forEach(btn => btn.classList.remove('active'));
      const handBtn = document.querySelector(`.tool-btn[data-tool="hand"]`);
      if (handBtn) handBtn.classList.add('active');
    }

    // Escape cancels drawing or clears active selection
    if (key === 'Escape') {
      if (isDrawing) {
        isDrawing = false;
        currentShape = null;
        render();
        showToast("Drawing canceled");
      }
      if (selectedShapeIndex !== -1) {
        selectedShapeIndex = -1;
        render();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === ' ' && isPanningTemporarily) {
      isPanningTemporarily = false;
      canvas.style.cursor = 'default';
      setActiveTool(lastActiveTool);
    }
  });
}

// --- Canvas Coordinate Conversion Helpers ---
function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left - panX) / zoom,
    y: (e.clientY - rect.top - panY) / zoom
  };
}

// --- Core Canvas Event Handlers ---
function initCanvasEvents() {
  canvas.addEventListener('mousedown', handleMouseDown);
  canvas.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('mouseup', handleMouseUp);
  canvas.addEventListener('wheel', handleWheel, { passive: false });

  // Prevent right-click context menu on canvas so right button can pan
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

function handleMouseDown(e) {
  const pos = getMousePos(e);
  startX = pos.x;
  startY = pos.y;

  // Middle-click or Right-click or Space hold triggers Panning
  if (e.button === 1 || e.button === 2 || isPanningTemporarily || activeTool === 'hand') {
    isPanning = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    canvas.style.cursor = 'grabbing';
    return;
  }

  if (activeTool === 'selection') {
    const clickedIdx = getShapeAt(pos.x, pos.y);
    if (clickedIdx !== -1) {
      selectedShapeIndex = clickedIdx;
      isDrawing = true; // reusing state for moving shapes
      dragStartX = pos.x;
      dragStartY = pos.y;
      
      // Store original coordinates for dragging
      const s = shapes[selectedShapeIndex];
      originalShapePos = {
        x: s.x,
        y: s.y,
        w: s.w,
        h: s.h,
        points: s.points ? JSON.parse(JSON.stringify(s.points)) : []
      };
      
      // Automatically update side panel tools properties to match selected shape
      syncSettingsPanelWithSelectedShape(s);
      render();
    } else {
      // Clear selection
      selectedShapeIndex = -1;
      render();
    }
    return;
  }

  if (activeTool === 'eraser') {
    const targetIdx = getShapeAt(pos.x, pos.y);
    if (targetIdx !== -1) {
      saveState();
      shapes.splice(targetIdx, 1);
      render();
      showToast("Element erased");
    }
    isDrawing = true; // Drag to erase activated
    return;
  }

  if (activeTool === 'text') {
    createTextInput(e.clientX, e.clientY, pos.x, pos.y);
    return;
  }

  if (activeTool === 'image') {
    triggerImageUpload(pos.x, pos.y);
    return;
  }

  // Active Tool Drawing Creation
  saveState(); // Record state before adding a shape
  isDrawing = true;
  
  if (activeTool === 'pencil') {
    currentShape = {
      type: 'pencil',
      points: [{ x: pos.x, y: pos.y }],
      color: strokeColor,
      width: strokeWidth,
      style: strokePattern
    };
  } else {
    currentShape = {
      type: activeTool,
      x: pos.x,
      y: pos.y,
      w: 0,
      h: 0,
      color: strokeColor,
      fill: fillStyle,
      width: strokeWidth,
      style: strokePattern
    };
  }
}

function handleMouseMove(e) {
  if (isPanning) {
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    panX += dx;
    panY += dy;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    render();
    return;
  }

  if (!isDrawing) return;

  const pos = getMousePos(e);

  if (activeTool === 'selection' && selectedShapeIndex !== -1) {
    // Move existing shape
    const dx = pos.x - dragStartX;
    const dy = pos.y - dragStartY;
    const s = shapes[selectedShapeIndex];

    if (s.type === 'pencil') {
      s.points = originalShapePos.points.map(pt => ({
        x: pt.x + dx,
        y: pt.y + dy
      }));
    } else {
      s.x = originalShapePos.x + dx;
      s.y = originalShapePos.y + dy;
    }
    render();
    return;
  }

  if (activeTool === 'eraser') {
    // Drag-to-erase continuous sweep
    const targetIdx = getShapeAt(pos.x, pos.y);
    if (targetIdx !== -1) {
      shapes.splice(targetIdx, 1);
      render();
    }
    return;
  }

  // Live Shape Sizing Preview
  if (!currentShape) return;

  if (activeTool === 'pencil') {
    currentShape.points.push({ x: pos.x, y: pos.y });
  } else {
    currentShape.w = pos.x - startX;
    currentShape.h = pos.y - startY;
  }
  render();
}

function handleMouseUp(e) {
  if (isPanning) {
    isPanning = false;
    canvas.style.cursor = isPanningTemporarily ? 'grabbing' : (activeTool === 'hand' ? 'grab' : 'default');
    return;
  }

  if (!isDrawing) return;
  isDrawing = false;

  if (activeTool === 'selection') {
    // Finished moving shape
    render();
    return;
  }

  if (activeTool === 'eraser') {
    return;
  }

  // Push new shape into canvas elements stack
  if (currentShape) {
    // Clean up empty lines or tiny zero-dimensional shapes
    let isValid = true;
    if (currentShape.type === 'pencil' && currentShape.points.length < 2) isValid = false;
    if (['rect', 'circle', 'diamond', 'line', 'arrow'].includes(currentShape.type) && 
        Math.abs(currentShape.w) < 2 && Math.abs(currentShape.h) < 2) {
      isValid = false;
    }

    if (isValid) {
      shapes.push(currentShape);
      redoStack = []; // Clear redo stack on new action
    }
    currentShape = null;
    render();

    // Auto switch back to selection tool unless tool lock is active
    if (!isLocked) {
      setActiveTool('selection');
    }
  }
}

// --- Zooming on Mouse Wheel scroll ---
function handleWheel(e) {
  e.preventDefault();
  const zoomFactor = 1.05;
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  
  // Calculate coordinate under mouse cursor before zooming
  const worldX = (mouseX - panX) / zoom;
  const worldY = (mouseY - panY) / zoom;

  if (e.deltaY < 0) {
    // Zoom In
    zoom = Math.min(5, zoom * zoomFactor);
  } else {
    // Zoom Out
    zoom = Math.max(0.2, zoom / zoomFactor);
  }

  // Align translation so zoom anchors perfectly at mouse pointer
  panX = mouseX - worldX * zoom;
  panY = mouseY - worldY * zoom;

  updateZoomDisplay();
  render();
}

// Sync Left Panel buttons to match properties of clicked canvas elements
function syncSettingsPanelWithSelectedShape(shape) {
  // Sync Stroke Color
  document.querySelectorAll('.color-option').forEach(o => {
    if (o.getAttribute('data-color') === shape.color) {
      o.classList.add('active');
      strokeColor = shape.color;
    } else {
      o.classList.remove('active');
    }
  });

  // Sync Fill style
  if (shape.fill) {
    document.querySelectorAll('#fill-section .segment-btn').forEach(btn => {
      if (btn.getAttribute('data-fill') === shape.fill) {
        btn.classList.add('active');
        fillStyle = shape.fill;
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Sync Width
  document.querySelectorAll('#width-section .segment-btn').forEach(btn => {
    if (parseInt(btn.getAttribute('data-width')) === shape.width) {
      btn.classList.add('active');
      strokeWidth = shape.width;
    } else {
      btn.classList.remove('active');
    }
  });

  // Sync Pattern
  document.querySelectorAll('#pattern-section .segment-btn').forEach(btn => {
    if (btn.getAttribute('data-pattern') === shape.style) {
      btn.classList.add('active');
      strokePattern = shape.style;
    } else {
      btn.classList.remove('active');
    }
  });
}

// --- Text tool interactive overlay creator ---
function createTextInput(clientX, clientY, worldX, worldY) {
  const input = document.createElement('div');
  input.className = 'canvas-text-input';
  input.contentEditable = true;
  
  // Position text input relative to viewport
  input.style.left = `${clientX}px`;
  input.style.top = `${clientY}px`;
  input.style.font = `600 ${strokeWidth * 8 + 14}px 'Outfit', sans-serif`;
  input.style.color = strokeColor;
  
  document.body.appendChild(input);
  input.focus();

  // Handle closing text entry
  function commitText() {
    const textVal = input.innerText.trim();
    if (textVal.length > 0) {
      saveState();
      shapes.push({
        type: 'text',
        x: worldX,
        y: worldY,
        text: textVal,
        color: strokeColor,
        width: strokeWidth
      });
      redoStack = [];
      render();
    }
    input.remove();
    if (!isLocked) setActiveTool('selection');
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      commitText();
    }
    if (e.key === 'Escape') {
      input.remove();
      if (!isLocked) setActiveTool('selection');
    }
  });

  input.addEventListener('blur', commitText);
}

// --- Image uploading capability ---
function triggerImageUpload(worldX, worldY) {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  
  fileInput.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        saveState();
        
        // Calculate initial bounding proportions (max width 300px)
        const maxWidth = 300;
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = (maxWidth / w) * h;
          w = maxWidth;
        }

        shapes.push({
          type: 'image',
          x: worldX - w / 2,
          y: worldY - h / 2,
          w: w,
          h: h,
          img: img
        });
        
        redoStack = [];
        render();
        if (!isLocked) setActiveTool('selection');
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };
  
  fileInput.click();
}

// --- Custom Shapes Library Generator ---
function addLibraryShape() {
  saveState();
  const cx = (-panX + canvas.clientWidth / 2) / zoom;
  const cy = (-panY + canvas.clientHeight / 2) / zoom;

  // Insert a beautiful custom structural geometry composition!
  shapes.push(
    { type: 'circle', x: cx, y: cy - 20, w: 25, h: 25, color: '#3c24b6', fill: 'semi', width: 2, style: 'solid' },
    { type: 'rect', x: cx - 40, y: cy + 10, w: 35, h: 35, color: '#00b894', fill: 'semi', width: 2, style: 'solid' },
    { type: 'diamond', x: cx + 10, y: cy + 10, w: 35, h: 35, color: '#ff5c5c', fill: 'semi', width: 2, style: 'solid' }
  );
  
  redoStack = [];
  render();
  setActiveTool('selection');
  showToast("Shapes added from Library!");
}

// --- History Undo/Redo Engine ---
function saveState() {
  // Save serialized deep copy of current shapes stack
  const serialized = JSON.stringify(shapes.map(s => {
    if (s.type === 'image') {
      // Image assets cannot be easily serialized to string, store source reference
      return { ...s, imgSource: s.img.src, img: null };
    }
    return s;
  }));
  undoStack.push(serialized);
  if (undoStack.length > 50) undoStack.shift(); // Max history limit 50
}

function triggerUndo() {
  if (undoStack.length === 0) {
    showToast("Nothing to undo");
    return;
  }
  
  // Save state for Redo
  const redoState = JSON.stringify(shapes.map(s => {
    if (s.type === 'image') return { ...s, imgSource: s.img.src, img: null };
    return s;
  }));
  redoStack.push(redoState);

  const stateStr = undoStack.pop();
  deserializeShapes(stateStr);
}

function triggerRedo() {
  if (redoStack.length === 0) {
    showToast("Nothing to redo");
    return;
  }

  const undoState = JSON.stringify(shapes.map(s => {
    if (s.type === 'image') return { ...s, imgSource: s.img.src, img: null };
    return s;
  }));
  undoStack.push(undoState);

  const stateStr = redoStack.pop();
  deserializeShapes(stateStr);
}

function deserializeShapes(stateStr) {
  const parsed = JSON.parse(stateStr);
  
  // Reconstruct shapes stack, reloading image elements
  const loadedShapes = parsed.map(s => {
    if (s.type === 'image' && s.imgSource) {
      const img = new Image();
      img.src = s.imgSource;
      img.onload = () => render(); // re-render once asynchronous image asset is ready
      s.img = img;
    }
    return s;
  });

  shapes = loadedShapes;
  selectedShapeIndex = -1;
  render();
  showToast("Canvas updated");
}

// --- Canvas Main Rendering Pipeline ---
function render() {
  // Clear entire drawing canvas viewport
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  // Apply active Transform panning and scaling
  ctx.translate(panX, panY);
  ctx.scale(zoom, zoom);

  // 1. Draw static shapes database
  shapes.forEach((shape, index) => {
    drawShape(shape);
    
    // Draw selection frame overlay if in selection pointer mode
    if (activeTool === 'selection' && index === selectedShapeIndex) {
      drawSelectionOverlay(shape);
    }
  });

  // 2. Draw live preview shapes
  if (isDrawing && currentShape) {
    drawShape(currentShape);
  }

  ctx.restore();
}

// Draw individual shape
function drawShape(shape) {
  ctx.beginPath();
  ctx.lineWidth = shape.width;
  ctx.strokeStyle = shape.color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Apply dashed/dotted styles
  if (shape.style === 'dashed') {
    ctx.setLineDash([10, 5]);
  } else if (shape.style === 'dotted') {
    ctx.setLineDash([2, 5]);
  } else {
    ctx.setLineDash([]);
  }

  if (shape.type === 'pencil') {
    if (shape.points.length > 0) {
      ctx.moveTo(shape.points[0].x, shape.points[0].y);
      for (let i = 1; i < shape.points.length; i++) {
        ctx.lineTo(shape.points[i].x, shape.points[i].y);
      }
      ctx.stroke();
    }
  } 
  
  else if (shape.type === 'rect') {
    ctx.rect(shape.x, shape.y, shape.w, shape.h);
    if (shape.fill !== 'transparent') {
      ctx.fillStyle = shape.fill === 'solid' ? shape.color : hexToRgba(shape.color, 0.2);
      ctx.fill();
    }
    ctx.stroke();
  } 
  
  else if (shape.type === 'diamond') {
    const rx = shape.x;
    const ry = shape.y;
    const rw = shape.w;
    const rh = shape.h;
    
    ctx.moveTo(rx + rw / 2, ry);
    ctx.lineTo(rx + rw, ry + rh / 2);
    ctx.lineTo(rx + rw / 2, ry + rh);
    ctx.lineTo(rx, ry + rh / 2);
    ctx.closePath();
    
    if (shape.fill !== 'transparent') {
      ctx.fillStyle = shape.fill === 'solid' ? shape.color : hexToRgba(shape.color, 0.2);
      ctx.fill();
    }
    ctx.stroke();
  } 
  
  else if (shape.type === 'circle') {
    const r = Math.sqrt(shape.w * shape.w + shape.h * shape.h);
    ctx.arc(shape.x, shape.y, r, 0, 2 * Math.PI);
    
    if (shape.fill !== 'transparent') {
      ctx.fillStyle = shape.fill === 'solid' ? shape.color : hexToRgba(shape.color, 0.2);
      ctx.fill();
    }
    ctx.stroke();
  } 
  
  else if (shape.type === 'line') {
    ctx.moveTo(shape.x, shape.y);
    ctx.lineTo(shape.x + shape.w, shape.y + shape.h);
    ctx.stroke();
  } 
  
  else if (shape.type === 'arrow') {
    const fromx = shape.x;
    const fromy = shape.y;
    const tox = shape.x + shape.w;
    const toy = shape.y + shape.h;

    ctx.moveTo(fromx, fromy);
    ctx.lineTo(tox, toy);
    ctx.stroke();

    // Calculate angles to draw a crisp arrow head
    const angle = Math.atan2(toy - fromy, tox - fromx);
    const headlen = 14;
    ctx.beginPath();
    ctx.fillStyle = shape.color;
    ctx.moveTo(tox, toy);
    ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 6), toy - headlen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 6), toy - headlen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  } 
  
  else if (shape.type === 'text') {
    ctx.font = `600 ${shape.width * 8 + 14}px 'Outfit', sans-serif`;
    ctx.fillStyle = shape.color;
    ctx.textBaseline = 'top';
    ctx.fillText(shape.text, shape.x, shape.y);
  } 
  
  else if (shape.type === 'image') {
    if (shape.img && shape.img.complete) {
      ctx.drawImage(shape.img, shape.x, shape.y, shape.w, shape.h);
    } else {
      // Draw placeholder border outline until asset is ready
      ctx.strokeStyle = '#adb5bd';
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(shape.x, shape.y, shape.w, shape.h);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(shape.x, shape.y, shape.w, shape.h);
    }
  }
}

// Bounding selection helper box frame surrounding selected shape elements
function drawSelectionOverlay(shape) {
  ctx.save();
  ctx.strokeStyle = '#6c5ce7';
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 3]);

  if (shape.type === 'pencil') {
    // Construct bounding envelope frame of points
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    shape.points.forEach(p => {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    });
    ctx.strokeRect(minX - 4, minY - 4, (maxX - minX) + 8, (maxY - minY) + 8);
  } else if (shape.type === 'circle') {
    const r = Math.sqrt(shape.w * shape.w + shape.h * shape.h);
    ctx.strokeRect(shape.x - r - 4, shape.y - r - 4, r * 2 + 8, r * 2 + 8);
  } else {
    const x = Math.min(shape.x, shape.x + shape.w);
    const y = Math.min(shape.y, shape.y + shape.h);
    const w = Math.abs(shape.w);
    const h = Math.abs(shape.h);
    ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
  }
  ctx.restore();
}

// --- Hit-Testing Algorithms (Detect elements clicked) ---
function getShapeAt(x, y) {
  // Backward iteration selects top-most shapes first
  for (let i = shapes.length - 1; i >= 0; i--) {
    const s = shapes[i];

    if (s.type === 'rect' || s.type === 'image' || s.type === 'diamond') {
      const minX = Math.min(s.x, s.x + s.w);
      const maxX = Math.max(s.x, s.x + s.w);
      const minY = Math.min(s.y, s.y + s.h);
      const maxY = Math.max(s.y, s.y + s.h);
      if (x >= minX - 8 && x <= maxX + 8 && y >= minY - 8 && y <= maxY + 8) {
        return i;
      }
    } 
    
    else if (s.type === 'circle') {
      const r = Math.sqrt(s.w * s.w + s.h * s.h);
      const dist = Math.sqrt((x - s.x) ** 2 + (y - s.y) ** 2);
      if (Math.abs(dist - r) <= 10 || (s.fill !== 'transparent' && dist <= r)) {
        return i;
      }
    } 
    
    else if (s.type === 'line' || s.type === 'arrow') {
      const dist = distToSegment({ x, y }, { x: s.x, y: s.y }, { x: s.x + s.w, y: s.y + s.h });
      if (dist <= 8) return i;
    } 
    
    else if (s.type === 'pencil') {
      for (let pt of s.points) {
        const dist = Math.sqrt((x - pt.x) ** 2 + (y - pt.y) ** 2);
        if (dist <= 12) return i;
      }
    } 
    
    else if (s.type === 'text') {
      // Approximate bounding coordinates for hit test on text blocks
      const textWidth = ctx.measureText(s.text).width || 80;
      const textHeight = s.width * 8 + 14;
      if (x >= s.x - 4 && x <= s.x + textWidth + 4 && y >= s.y - 4 && y <= s.y + textHeight + 4) {
        return i;
      }
    }
  }
  return -1;
}

// Distance calculation helpers for vector lines
function sqr(x) { return x * x; }
function dist2(v, w) { return sqr(v.x - w.x) + sqr(v.y - w.y); }
function distToSegmentSquared(p, v, w) {
  const l2 = dist2(v, w);
  if (l2 === 0) return dist2(p, v);
  let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  return dist2(p, { x: v.x + t * (w.x - v.x), y: v.y + t * (w.y - v.y) });
}
function distToSegment(p, v, w) { return Math.sqrt(distToSegmentSquared(p, v, w)); }

// Transparent overlay color helper
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// --- Export masterpieces to image files ---
function exportAsPNG() {
  if (shapes.length === 0) {
    showToast("Canvas is empty!");
    return;
  }

  // Clear selections for pure output image
  const prevSelection = selectedShapeIndex;
  selectedShapeIndex = -1;
  render();

  // Create absolute bounding envelope of active contents
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  shapes.forEach(s => {
    if (s.type === 'pencil') {
      s.points.forEach(pt => {
        if (pt.x < minX) minX = pt.x;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.y > maxY) maxY = pt.y;
      });
    } else if (s.type === 'circle') {
      const r = Math.sqrt(s.w * s.w + s.h * s.h);
      if (s.x - r < minX) minX = s.x - r;
      if (s.x + r > maxX) maxX = s.x + r;
      if (s.y - r < minY) minY = s.y - r;
      if (s.y + r > maxY) maxY = s.y + r;
    } else {
      const x1 = Math.min(s.x, s.x + s.w);
      const x2 = Math.max(s.x, s.x + s.w);
      const y1 = Math.min(s.y, s.y + s.h);
      const y2 = Math.max(s.y, s.y + s.h);
      if (x1 < minX) minX = x1;
      if (x2 > maxX) maxX = x2;
      if (y1 < minY) minY = y1;
      if (y2 > maxY) maxY = y2;
    }
  });

  // Expand bounds slightly for padding
  const padding = 20;
  minX -= padding;
  minY -= padding;
  maxX += padding;
  maxY += padding;

  const w = maxX - minX;
  const h = maxY - minY;

  // Create temporary export canvas
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = w;
  tempCanvas.height = h;
  const tempCtx = tempCanvas.getContext('2d');

  // Fill canvas theme color
  const theme = document.body.getAttribute('data-theme');
  tempCtx.fillStyle = theme === 'dark' ? '#121214' : '#ffffff';
  tempCtx.fillRect(0, 0, w, h);

  // Draw shapes relative to new crop coordinate box
  tempCtx.save();
  tempCtx.translate(-minX, -minY);

  // Use local drawing routine on the export canvas
  const realCtx = ctx;
  ctx = tempCtx;
  shapes.forEach(s => drawShape(s));
  ctx = realCtx;

  tempCtx.restore();

  // Trigger download action
  const link = document.createElement('a');
  link.download = 'my-masterpiece.png';
  link.href = tempCanvas.toDataURL('image/png');
  link.click();

  // Restore selection and render
  selectedShapeIndex = prevSelection;
  render();
  showToast("Canvas exported successfully!");
}

// --- Toast alert notifications helper ---
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');
  
  // Clear existing timeouts
  if (toast.timeoutId) clearTimeout(toast.timeoutId);
  
  toast.timeoutId = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}
