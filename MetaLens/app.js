// app.js

// State variables
let state = {
  title: "MetaLens — Interactive SEO Meta-Tag Previewer",
  desc: "MetaLens provides a real-time SEO previewing and generation utility targeting Google search, Facebook shares, Twitter/X cards, and LinkedIn snippets.",
  url: "https://prismic-palette.vercel.app",
  imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=630&q=80",
  robots: "index, follow",
  defaultImageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=630&q=80"
};

// DOM Elements
const inputUrl = document.getElementById('meta-url');
const inputTitle = document.getElementById('meta-title');
const inputDesc = document.getElementById('meta-desc');
const inputImageUrl = document.getElementById('meta-image-url');
const selectRobots = document.getElementById('meta-robots');

const titleCounter = document.getElementById('title-counter');
const descCounter = document.getElementById('desc-counter');

// Preview DOM elements
const gDomain = document.getElementById('g-domain');
const gTitle = document.getElementById('g-title');
const gDesc = document.getElementById('g-desc');

const fbDomain = document.getElementById('fb-domain');
const fbTitle = document.getElementById('fb-title');
const fbDesc = document.getElementById('fb-desc');
const fbImg = document.getElementById('fb-img');

const twDomain = document.getElementById('tw-domain');
const twTitle = document.getElementById('tw-title');
const twDesc = document.getElementById('tw-desc');
const twImg = document.getElementById('tw-img');

const liDomain = document.getElementById('li-domain');
const liTitle = document.getElementById('li-title');
const liImg = document.getElementById('li-img');

// Image upload DOM
const uploadZone = document.getElementById('upload-zone');
const fileUploader = document.getElementById('file-uploader');
const imageResetRow = document.getElementById('image-reset-row');
const previewThumbnail = document.getElementById('preview-thumbnail');
const resetImageBtn = document.getElementById('reset-image-btn');

// Previews selector tabs
const previewTabs = document.querySelectorAll('.preview-tab');
const previewGoogle = document.getElementById('preview-google');
const previewFacebook = document.getElementById('preview-facebook');
const previewTwitter = document.getElementById('preview-twitter');
const previewLinkedin = document.getElementById('preview-linkedin');

// Code generator output DOM
const tagsCodeOutput = document.getElementById('tags-code-output');
const copyTagsBtn = document.getElementById('copy-tags-btn');

// Toast Notification popup helper
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 2800);
}

// Extract clean hostname for display mockup cards
function getHostname(urlStr) {
  try {
    const cleanUrl = urlStr.trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      return getHostname("https://" + cleanUrl);
    }
    const parsed = new URL(cleanUrl);
    return parsed.hostname;
  } catch (e) {
    return "example.com";
  }
}

// Generate Copy-pasteable SEO HTML codes
function generateHtmlTags() {
  const t = state.title.replace(/"/g, '&quot;');
  const d = state.desc.replace(/"/g, '&quot;');
  const u = state.url.trim();
  const img = state.imageUrl.trim();
  const r = state.robots;

  return `<!-- Primary Meta Tags -->
<title>${t}</title>
<meta name="title" content="${t}">
<meta name="description" content="${d}">
<meta name="robots" content="${r}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="${u}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${img}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${u}">
<meta property="twitter:title" content="${t}">
<meta property="twitter:description" content="${d}">
<meta property="twitter:image" content="${img}">`;
}

// Update View elements and render codeboxes
function updateUI() {
  // Update state values based on input fields
  state.title = inputTitle.value;
  state.desc = inputDesc.value;
  state.url = inputUrl.value;
  state.imageUrl = inputImageUrl.value;
  state.robots = selectRobots.value;

  const domain = getHostname(state.url);
  const ucDomain = domain.toUpperCase();

  // Character Limit warning indicators
  const titleLen = state.title.length;
  titleCounter.textContent = `${titleLen} / 60 chars`;
  if (titleLen > 60) {
    titleCounter.className = "char-counter warning";
  } else if (titleLen > 40) {
    titleCounter.className = "char-counter limit";
  } else {
    titleCounter.className = "char-counter";
  }

  const descLen = state.desc.length;
  descCounter.textContent = `${descLen} / 160 chars`;
  if (descLen > 160) {
    descCounter.className = "char-counter warning";
  } else if (descLen > 100) {
    descCounter.className = "char-counter limit";
  } else {
    descCounter.className = "char-counter";
  }

  // Update Google card
  gDomain.textContent = domain;
  gTitle.textContent = state.title || "Title of Page";
  gDesc.textContent = state.desc || "Write a description for your page to display snippets here.";

  // Update Facebook Card
  fbDomain.textContent = ucDomain;
  fbTitle.textContent = state.title || "Title of Page";
  fbDesc.textContent = state.desc || "Write a description for your page to display snippets here.";
  fbImg.style.backgroundImage = `url('${state.imageUrl}')`;

  // Update Twitter Card
  twDomain.textContent = domain;
  twTitle.textContent = state.title || "Title of Page";
  twDesc.textContent = state.desc || "Write a description for your page to display snippets here.";
  twImg.style.backgroundImage = `url('${state.imageUrl}')`;

  // Update LinkedIn Card
  liDomain.textContent = domain;
  liTitle.textContent = state.title || "Title of Page";
  liImg.style.backgroundImage = `url('${state.imageUrl}')`;

  // Output generated text code
  tagsCodeOutput.textContent = generateHtmlTags();
}

// Handles local files upload preview loading
function handleLocalFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Invalid file format. Please upload an image.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    
    // Override image fields
    inputImageUrl.value = dataUrl;
    state.imageUrl = dataUrl;

    // Show reset indicators
    previewThumbnail.style.backgroundImage = `url('${dataUrl}')`;
    imageResetRow.style.display = 'flex';
    
    updateUI();
    showToast('Local preview card image uploaded!');
  };
  reader.readAsDataURL(file);
}

// Setup Event listeners
inputTitle.oninput = updateUI;
inputDesc.oninput = updateUI;
inputUrl.oninput = updateUI;
inputImageUrl.oninput = updateUI;
selectRobots.onchange = updateUI;

// Tab switcher handler
previewTabs.forEach(tab => {
  tab.onclick = () => {
    previewTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const platform = tab.getAttribute('data-platform');
    
    // Hide all preview screens
    previewGoogle.style.display = 'none';
    previewFacebook.style.display = 'none';
    previewTwitter.style.display = 'none';
    previewLinkedin.style.display = 'none';

    // Show corresponding platform preview
    if (platform === 'google') previewGoogle.style.display = 'block';
    else if (platform === 'facebook') previewFacebook.style.display = 'block';
    else if (platform === 'twitter') previewTwitter.style.display = 'block';
    else if (platform === 'linkedin') previewLinkedin.style.display = 'block';
  };
});

// Drag and drop events on file upload zone
uploadZone.onclick = () => fileUploader.click();
fileUploader.onchange = (e) => {
  if (e.target.files.length > 0) {
    handleLocalFile(e.target.files[0]);
  }
};

uploadZone.ondragover = (e) => {
  e.preventDefault();
  uploadZone.style.borderColor = 'var(--accent-color)';
  uploadZone.style.background = 'rgba(99, 102, 241, 0.04)';
};

uploadZone.ondragleave = (e) => {
  e.preventDefault();
  uploadZone.style.borderColor = 'var(--border-color)';
  uploadZone.style.background = 'rgba(255, 255, 255, 0.01)';
};

uploadZone.ondrop = (e) => {
  e.preventDefault();
  uploadZone.style.borderColor = 'var(--border-color)';
  uploadZone.style.background = 'rgba(255, 255, 255, 0.01)';
  
  if (e.dataTransfer.files.length > 0) {
    handleLocalFile(e.dataTransfer.files[0]);
  }
};

// Reset social image to default
resetImageBtn.onclick = () => {
  inputImageUrl.value = state.defaultImageUrl;
  state.imageUrl = state.defaultImageUrl;
  imageResetRow.style.display = 'none';
  fileUploader.value = ''; // Reset input element
  updateUI();
  showToast('Reverted to default mockup image');
};

// Clipboard copying
copyTagsBtn.onclick = () => {
  const codeText = generateHtmlTags();
  navigator.clipboard.writeText(codeText).then(() => {
    showToast('Meta tags copied to clipboard!');
  }).catch(() => {
    showToast('Failed to copy to clipboard.');
  });
};

// Initial Load
window.onload = () => {
  // Pre-fill fields with default state
  inputTitle.value = state.title;
  inputDesc.value = state.desc;
  inputUrl.value = state.url;
  inputImageUrl.value = state.imageUrl;
  selectRobots.value = state.robots;

  updateUI();
};
