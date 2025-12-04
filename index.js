function generateRandomContract() {
  const chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let prefix = "";
  const prefixLength = 4;
  for (let i = 0; i < prefixLength; i++) prefix += chars.charAt(Math.floor(Math.random() * chars.length));
  let suffix = "";
  const suffixLength = 3;
  for (let i = 0; i < suffixLength; i++) suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  return `${prefix}...${suffix}`;
}
function generateRandomGain() {
  let seed = new Date().getTime() + Math.random() * 10000;
  const randomGenerator = function () {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };
  const min = 50;
  const max = 1200;
  const gain = min + randomGenerator() * (max - min);
  return `+${gain.toFixed(2)}%`;
}
function updateContract() {
  let contractDisplay = document.querySelector(".live-main #contract-display");
  if (!contractDisplay || window.getComputedStyle(contractDisplay.parentElement).display === "none") {
    contractDisplay = document.querySelector(".live-header #contract-display");
  }
  if (!contractDisplay) {
    contractDisplay = document.getElementById("contract-display");
  }
  let contractElement = document.querySelector(".live-main .contract");
  let gainElement = document.querySelector(".live-main .gain");
  if (!contractElement || !gainElement || contractDisplay && !contractDisplay.closest(".live-main")) {
    const headerContract = document.querySelector(".live-header .contract");
    const headerGain = document.querySelector(".live-header .gain");
    if (headerContract && window.getComputedStyle(headerContract.closest(".live-header")).display !== "none") {
      contractElement = headerContract;
      gainElement = headerGain;
    }
  }
  if (!contractElement) contractElement = document.getElementById("contract");
  if (!gainElement) gainElement = document.getElementById("gain");
  const contractTitleElement = document.getElementById("contract-title");
  const gainTitleElement = document.getElementById("gain-title");
  if (contractDisplay) {
    contractDisplay.classList.add("fade-out");
  }
  setTimeout(() => {
    const newContract = generateRandomContract();
    const newGain = generateRandomGain();
    if (contractElement) contractElement.textContent = newContract;
    if (gainElement) gainElement.textContent = newGain;
    if (contractTitleElement) contractTitleElement.textContent = newContract;
    if (gainTitleElement) gainTitleElement.textContent = newGain;
    if (contractDisplay) {
      contractDisplay.classList.remove("fade-out");
      contractDisplay.classList.add("fade-in");
      setTimeout(() => contractDisplay.classList.remove("fade-in"), 500);
    }
  }, 500);
}
let updateInterval;
function startUpdates() {
  updateContract();
  updateInterval = setInterval(function () {
    const jitter = Math.floor(Math.random() * 400) - 200;
    setTimeout(updateContract, jitter);
  }, 3000);
}
function stopUpdates() {
  clearInterval(updateInterval);
}
document.addEventListener("visibilitychange", function () {
  if (document.hidden) stopUpdates(); else startUpdates();
});
window.addEventListener("DOMContentLoaded", function () {
  const contractElement = document.getElementById("contract");
  const gainElement = document.getElementById("gain");
  if (contractElement && gainElement) {
    contractElement.textContent = generateRandomContract();
    gainElement.textContent = generateRandomGain();
  }
  startUpdates();
  const header = document.querySelector("header");
  if (window.scrollY > 10) header.classList.add("header-scrolled");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 10) header.classList.add("header-scrolled"); else header.classList.remove("header-scrolled");
  });
  document.getElementById("tokenForm").addEventListener("submit", function (e) {
    e.preventDefault();
  });
  const dexButtons = document.querySelectorAll(".dex-button");
  dexButtons.forEach(button => {
    button.addEventListener("click", () => {
      dexButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
    });
  });
  const fileInput = document.getElementById("imageUpload");
  const dropZone = document.getElementById("drop-zone");
  const previewContainer = document.getElementById("preview-container");
  const imagePreview = document.getElementById("image-preview");
  const removeButton = document.getElementById("remove-image");
  const dropZonePrompt = dropZone.querySelector(".drop-zone-prompt");
  const plusIcon = dropZone.querySelector(".plus-icon");
  function showPreview(file) {
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        imagePreview.src = e.target.result;
        previewContainer.classList.remove("hidden");
        dropZonePrompt.classList.add("hidden");
      };
      reader.readAsDataURL(file);
    }
  }
  function resetDropZone() {
    fileInput.value = "";
    previewContainer.classList.add("hidden");
    dropZonePrompt.classList.remove("hidden");
  }
  dropZone.onclick = function (e) {
    if (e.target.closest("#remove-image")) return;
    fileInput.click();
  };
  removeButton.onclick = function (e) {
    e.stopPropagation();
    resetDropZone();
  };
  fileInput.onchange = function () {
    if (fileInput.files.length) showPreview(fileInput.files[0]);
  };
  ["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
    dropZone.addEventListener(eventName, function (e) {
      e.preventDefault();
      e.stopPropagation();
    });
  });
  ["dragenter", "dragover"].forEach(eventName => {
    dropZone.addEventListener(eventName, function () {
      dropZone.classList.add("drop-zone-active");
      plusIcon.style.stroke = "#ff79c6";
    });
  });
  ["dragleave", "drop"].forEach(eventName => {
    dropZone.addEventListener(eventName, function () {
      dropZone.classList.remove("drop-zone-active");
      plusIcon.style.stroke = "#bd93f9";
    });
  });
  dropZone.addEventListener("drop", function (e) {
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) showPreview(file);
  });
  dropZone.addEventListener("mouseenter", function () {
    plusIcon.style.stroke = "#ff79c6";
    plusIcon.style.transform = "scale(1.05)";
    plusIcon.style.transition = "all 0.3s ease";
  });
  dropZone.addEventListener("mouseleave", function () {
    plusIcon.style.stroke = "#bd93f9";
    plusIcon.style.transform = "scale(1)";
  });
  const logoutBtn = document.getElementById("logout-btn");
  const navLogoutBtn = document.getElementById("nav-logout-btn");
  const handleLogout = function (e) {
    e.preventDefault();
    window.location.reload();
    return false;
  };
  if (logoutBtn) logoutBtn.onclick = handleLogout;
  if (navLogoutBtn) navLogoutBtn.onclick = handleLogout;
  const loginOverlay = document.getElementById("login-overlay");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const errorPopup = document.getElementById("login-error-popup");
  const errorPopupClose = document.getElementById("error-popup-close");
  const successPopup = document.getElementById("register-success-popup");
  const successPopupClose = document.getElementById("success-popup-close");
  function handleMobileScrollLock() {
    const isMobile = window.innerWidth <= 768;
    const isOverlayVisible = !loginOverlay.classList.contains("hidden");
    if (isMobile && isOverlayVisible) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
  }
  loginOverlay.addEventListener("touchmove", function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
    }
  }, {
    passive: false
  });
  handleMobileScrollLock();
  window.addEventListener("resize", handleMobileScrollLock);
  function preventScrollOnFocus(e) {
    if (window.innerWidth <= 768) {
      setTimeout(() => {
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
      }, 100);
    }
  }
  usernameInput.addEventListener("focus", preventScrollOnFocus);
  passwordInput.addEventListener("focus", preventScrollOnFocus);
  if (!usernameInput || !passwordInput || !loginBtn || !registerBtn || !loginOverlay) {
    console.error("Un ou plusieurs éléments du formulaire de login sont introuvables");
    return;
  }
  const validationMessage = document.getElementById("validation-message");
  function showValidationMessage(message) {
    if (validationMessage) {
      validationMessage.textContent = message;
      validationMessage.style.display = "block";
      requestAnimationFrame(() => {
        validationMessage.classList.add("show");
      });
    }
  }
  function hideValidationMessage() {
    if (validationMessage) {
      validationMessage.classList.remove("show");
      setTimeout(() => {
        if (!validationMessage.classList.contains("show")) {
          validationMessage.style.display = "none";
        }
      }, 400);
    }
  }
  function validateForm() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const usernamePattern = /^[a-zA-Z0-9_-]+$/;
    const passwordPattern = /^[a-zA-Z0-9_-]+$/;
    const minLength = 3;
    const isUsernameValid = username.length >= minLength && usernamePattern.test(username);
    const isPasswordValid = password.length >= minLength && passwordPattern.test(password);
    const errors = [];
    if (!username) {
      errors.push("Username is required");
    } else if (username.length < minLength) {
      errors.push(`Username must be at least ${minLength} characters`);
    } else if (!usernamePattern.test(username)) {
      errors.push("Username can only contain letters, numbers, underscore (_) or hyphen (-)");
    }
    if (!password) {
      errors.push("Password is required");
    } else if (password.length < minLength) {
      errors.push(`Password must be at least ${minLength} characters`);
    } else if (!passwordPattern.test(password)) {
      errors.push("Password can only contain letters, numbers, underscore (_) or hyphen (-)");
    }
    const isFormValid = errors.length === 0;
    return isFormValid;
  }
  function checkForm() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
  }
  checkForm();
  usernameInput.addEventListener("input", function (e) {
    this.value = this.value.replace(/[^a-zA-Z0-9_-]/g, "");
    hideValidationMessage();
  });
  passwordInput.addEventListener("input", function (e) {
    this.value = this.value.replace(/[^a-zA-Z0-9_-]/g, "");
    hideValidationMessage();
  });
  function showLoading(button, callback) {
    button.disabled = true;
    button.classList.add("loading");
    button.textContent = "";
    setTimeout(() => {
      button.classList.remove("loading");
      button.disabled = false;
      button.textContent = button.id === "login-btn" ? "Login" : "Register";
      callback();
    }, 2000);
  }
  function validateAndShowMessage() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const usernamePattern = /^[a-zA-Z0-9_-]+$/;
    const passwordPattern = /^[a-zA-Z0-9_-]+$/;
    const minLength = 3;
    const isUsernameValid = username.length >= minLength && usernamePattern.test(username);
    const isPasswordValid = password.length >= minLength && passwordPattern.test(password);
    const errors = [];
    if (!username) {
      errors.push("Username is required");
    } else if (username.length < minLength) {
      errors.push(`Username must be at least ${minLength} characters`);
    } else if (!usernamePattern.test(username)) {
      errors.push("Username can only contain letters, numbers, underscore (_) or hyphen (-)");
    }
    if (!password) {
      errors.push("Password is required");
    } else if (password.length < minLength) {
      errors.push(`Password must be at least ${minLength} characters`);
    } else if (!passwordPattern.test(password)) {
      errors.push("Password can only contain letters, numbers, underscore (_) or hyphen (-)");
    }
    const isFormValid = errors.length === 0;
    if (!isFormValid) {
      showValidationMessage(errors.join(". "));
    } else {
      hideValidationMessage();
    }
    return isFormValid;
  }
  function showErrorPopup() {
    if (errorPopup) {
      errorPopup.classList.add("show");
    }
  }
  function hideErrorPopup() {
    if (errorPopup) {
      errorPopup.classList.remove("show");
    }
  }
  if (errorPopupClose) {
    errorPopupClose.addEventListener("click", function () {
      hideErrorPopup();
    });
  }
  if (errorPopup) {
    errorPopup.addEventListener("click", function (e) {
      if (e.target === errorPopup) {
        hideErrorPopup();
      }
    });
  }
  function showSuccessPopup() {
    if (successPopup) {
      successPopup.classList.add("show");
    }
  }
  function hideSuccessPopup() {
    if (successPopup) {
      successPopup.classList.remove("show");
    }
  }
  if (successPopupClose) {
    successPopupClose.addEventListener("click", function () {
      hideSuccessPopup();
    });
  }
  if (successPopup) {
    successPopup.addEventListener("click", function (e) {
      if (e.target === successPopup) {
        hideSuccessPopup();
      }
    });
  }
  loginBtn.addEventListener("click", function () {
    const isValid = validateAndShowMessage();
    if (!isValid) {
      return;
    }
    showLoading(loginBtn, () => {
      showErrorPopup();
    });
  });
  registerBtn.addEventListener("click", function () {
    const isValid = validateAndShowMessage();
    if (!isValid) {
      return;
    }
    showLoading(registerBtn, () => {
      loginOverlay.classList.add("hidden");
      handleMobileScrollLock();
      setTimeout(() => {
        showSuccessPopup();
      }, 300);
    });
  });
  const sidebarItems = document.querySelectorAll(".sidebar-item");
  const tokenCreator = document.querySelector(".token-creator");
  const tokenList = document.querySelector(".token-list");
  const howToUseContainer = document.querySelector(".how-to-use");
  const supportContainer = document.querySelector(".support-container");
  const platformIcon = document.getElementById("platform-icon");
  const mobileSidebarToggle = document.getElementById("check");
  function switchSection(targetSection, displayType = "flex") {
    tokenCreator.classList.add("section-hidden");
    tokenList.classList.add("section-hidden");
    howToUseContainer.classList.add("section-hidden");
    supportContainer.classList.add("section-hidden");
    setTimeout(() => {
      tokenCreator.style.display = "none";
      tokenList.style.display = "none";
      howToUseContainer.style.display = "none";
      supportContainer.style.display = "none";
      if (targetSection) {
        targetSection.style.display = displayType;
        setTimeout(() => {
          targetSection.classList.remove("section-hidden");
        }, 10);
      }
    }, 400);
  }
  tokenList.classList.add("section-hidden");
  howToUseContainer.classList.add("section-hidden");
  supportContainer.classList.add("section-hidden");
  tokenList.style.display = "none";
  howToUseContainer.style.display = "none";
  supportContainer.style.display = "none";
  tokenCreator.classList.remove("section-hidden");
  tokenCreator.style.display = "flex";
  sidebarItems.forEach(item => {
    item.addEventListener("click", function () {
      const section = this.dataset.section;
      sidebarItems.forEach(i => i.classList.remove("active"));
      document.querySelectorAll(`.sidebar-item[data-section="${section}"]`).forEach(el => el.classList.add("active"));
      platformIcon.innerHTML = "";
      if (section === "create") {
        switchSection(tokenCreator, "flex");
        const activePlatform = document.querySelector(".platform-btn.active");
        if (activePlatform) {
          const platform = activePlatform.dataset.platform;
          const imgSrc = platform === "pump" ? "pump.png" : platform === "raydium" ? "raydium.png" : platform === "fluxbeam" ? "fluxbeam.png" : "meteora.png";
          if (platformIcon) {
            platformIcon.innerHTML = `<img src="${imgSrc}" alt="${platform} Logo" style="height: 30px;">`;
          }
        } else {
          if (platformIcon) {
            platformIcon.innerHTML = `<img src="pump.png" alt="pump Logo" style="height: 30px;">`;
          }
        }
      } else if (section === "tokens") {
        switchSection(tokenList, "flex");
      } else if (section === "how-to-use") {
        switchSection(howToUseContainer, "block");
      } else if (section === "support") {
        switchSection(supportContainer, "flex");
      } else if (["pump", "raydium", "fluxbeam", "meteora"].includes(section)) {
        switchSection(tokenCreator, "flex");
        const imgSrc = section === "pump" ? "pump.png" : section === "raydium" ? "raydium.png" : section === "fluxbeam" ? "fluxbeam.png" : "meteora.png";
        platformIcon.innerHTML = `<img src="${imgSrc}" alt="${section} Logo" style="height: 30px;">`;
      }
      if (this.closest("nav")) mobileSidebarToggle.checked = false;
    });
  });
  window.openModal = function () {};
  const navLinks = document.querySelectorAll(".nav-link");
  const platformBtns = document.querySelectorAll(".platform-btn");
  navLinks.forEach(link => {
    link.addEventListener("click", function () {
      const target = this.dataset.target;
      navLinks.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
      if (target === "create") {
        switchSection(tokenCreator, "flex");
        if (!document.querySelector(".platform-btn.active")) {}
      } else if (target === "tokens") {
        switchSection(tokenList, "flex");
      } else if (target === "how-to-use") {
        switchSection(howToUseContainer, "block");
      } else if (target === "support") {
        switchSection(supportContainer, "flex");
      }
    });
  });
  platformBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      const platform = this.dataset.platform;
      platformBtns.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      if (platformIcon) {
        const imgSrc = platform === "pump" ? "pump.png" : platform === "raydium" ? "raydium.png" : platform === "fluxbeam" ? "fluxbeam.png" : "meteora.png";
        platformIcon.innerHTML = `<img src="${imgSrc}" alt="${platform} Logo" style="height: 30px;">`;
      }
    });
  });
  document.getElementById("connectWallet").addEventListener("click", function (e) {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
