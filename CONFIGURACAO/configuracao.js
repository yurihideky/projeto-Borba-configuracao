// ===== Traduções =====
const translations = {
  pt: {
    inicio: "Início",
    produtos: "Produtos",
    pedidos: "Meus Pedidos",
    configuracoes: "Configurações",
    estoque: "Estoque",
    sair: "Sair",
    tema: "Tema do Sistema",
    idioma: "Idioma do Sistema",
    cor: "Cor Padrão",
    fonte: "Fonte do Sistema",
    tamanhoFonte: "Tamanho da Fonte",
    logo: "Upload de Logo",
    salvar: "Salvar Configurações",
    redefinir: "Redefinir Configurações",
    exportar: "Exportar Configurações",
    relatorio: "Relatório de Alterações",
    alertSaved: "✔️ Configurações salvas com sucesso!",
    noLogo: "Nenhuma imagem enviada",
    usuario: "Usuário do Sistema",
    removerUsuario: "Remover Usuário"
  },
  en: {
    inicio: "Home",
    produtos: "Products",
    pedidos: "My Orders",
    configuracoes: "Settings",
    estoque: "Stock",
    sair: "Logout",
    tema: "System Theme",
    idioma: "System Language",
    cor: "Default Color",
    fonte: "System Font",
    tamanhoFonte: "Font Size",
    logo: "Upload Logo",
    salvar: "Save Settings",
    redefinir: "Reset Settings",
    exportar: "Export Settings",
    relatorio: "Change Report",
    alertSaved: "✔️ Settings saved successfully!",
    noLogo: "No image uploaded",
    usuario: "System User",
    removerUsuario: "Remove User"
  },
  es: {
    inicio: "Inicio",
    produtos: "Productos",
    pedidos: "Mis Pedidos",
    configuracoes: "Configuraciones",
    estoque: "Inventario",
    sair: "Salir",
    tema: "Tema del Sistema",
    idioma: "Idioma del Sistema",
    cor: "Color Predeterminado",
    fonte: "Fuente del Sistema",
    tamanhoFonte: "Tamaño de Fuente",
    logo: "Subir Logo",
    salvar: "Guardar Configuraciones",
    redefinir: "Restablecer Configuraciones",
    exportar: "Exportar Configuraciones",
    relatorio: "Informe de Cambios",
    alertSaved: "✔️ ¡Configuraciones guardadas con éxito!",
    noLogo: "No se subió imagen",
    usuario: "Usuario del Sistema",
    removerUsuario: "Eliminar Usuario"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // ===== Elementos =====
  const themeSelect = document.getElementById("themeSelect");
  const languageSelect = document.getElementById("languageSelect");
  const fontSelect = document.getElementById("fontSelect");
  const fontSizeInput = document.getElementById("fontSize");
  const logoInput = document.getElementById("logoInput");
  const logoPreview = document.getElementById("logoPreview");
  const saveBtn = document.getElementById("saveBtn");
  const resetBtn = document.getElementById("resetBtn");
  const exportBtn = document.getElementById("exportBtn");
  const reportArea = document.getElementById("reportArea");
  const alertBox = document.getElementById("alertBox");
  const headerLogoImg = document.getElementById("headerLogoImg");
  const activeUserSpan = document.getElementById("activeUser");

  // Usuário único
  const userInput = document.getElementById("userInput");
  const removeUserBtn = document.getElementById("removeUserBtn");

  // ===== Estado =====
  let currentUser = localStorage.getItem("fasicomercioUsuarioAtual") || "";

  // ===== Funções =====
  function updateActiveUserSpan() {
    if (activeUserSpan) activeUserSpan.textContent = currentUser || "Usuário";
  }

  function buildReportHTML(config, t) {
    let html = `
      <p><strong>Tema:</strong> ${config.theme}</p>
      <p><strong>Cor Principal:</strong> ${config.color}</p>
      <p><strong>Fonte:</strong> ${config.font}</p>
      <p><strong>Tamanho da Fonte:</strong> ${config.fontSize}px</p>
      <p><strong>Usuário:</strong> ${currentUser || "Nenhum"}</p>
    `;
    html += config.logo
      ? `<p><strong>Logo:</strong></p><img src="${config.logo}" alt="Logo" style="max-width:120px; margin-top:10px; border-radius:6px;">`
      : `<p><strong>Logo:</strong> ${t.noLogo}</p>`;
    return html;
  }

  function applyLanguage(lang) {
    const t = translations[lang] || translations.pt;

    // Sidebar
    const sidebarBtns = document.querySelectorAll(".sidebar button");
    if (sidebarBtns[0]) sidebarBtns[0].textContent = t.inicio;
    if (sidebarBtns[1]) sidebarBtns[1].textContent = t.produtos;
    if (sidebarBtns[2]) sidebarBtns[2].textContent = t.pedidos;
    if (sidebarBtns[3]) sidebarBtns[3].textContent = t.configuracoes;
    if (sidebarBtns[4]) sidebarBtns[4].textContent = t.estoque;
    if (sidebarBtns[5]) sidebarBtns[5].textContent = t.sair;

    // Títulos dos blocos (ordem conforme HTML)
    const settingTitles = document.querySelectorAll(".setting h3");
    if (settingTitles[0]) settingTitles[0].textContent = t.tema;
    if (settingTitles[1]) settingTitles[1].textContent = t.idioma;
    if (settingTitles[2]) settingTitles[2].textContent = t.cor;
    if (settingTitles[3]) settingTitles[3].textContent = t.fonte;
    if (settingTitles[4]) settingTitles[4].textContent = t.tamanhoFonte;
    if (settingTitles[5]) settingTitles[5].textContent = t.logo;
    if (settingTitles[6]) settingTitles[6].textContent = t.usuario;
    if (settingTitles[7]) settingTitles[7].textContent = t.relatorio;

    // Botões de ação
    const actionSetting = Array.from(document.querySelectorAll(".setting")).find(s => s.querySelector("#saveBtn"));
    if (actionSetting) {
      const actionBtns = actionSetting.querySelectorAll("button");
      if (actionBtns[0]) actionBtns[0].textContent = t.salvar;          // saveBtn
      if (actionBtns[1]) actionBtns[1].textContent = t.redefinir;       // resetBtn
      if (actionBtns[2]) actionBtns[2].textContent = t.exportar;        // exportBtn
    }

    // Botão remover usuário
    if (removeUserBtn) removeUserBtn.textContent = t.removerUsuario;

    // Texto do alerta
    if (alertBox) alertBox.textContent = t.alertSaved;
  }

  // ===== Carregar configurações salvas =====
  const savedConfig = JSON.parse(localStorage.getItem("fasicomercioConfig"));

  if (savedConfig) {
    const theme = savedConfig.theme || "light";
    const color = savedConfig.color || getComputedStyle(document.documentElement).getPropertyValue("--main-color").trim();
    const font = savedConfig.font || "'Montserrat', sans-serif";
    const fontSize = savedConfig.fontSize || "16";
    const logo = savedConfig.logo || "";
    const lang = savedConfig.language || "pt";

    document.body.classList.remove("theme-light", "theme-dark");
    document.body.classList.add(`theme-${theme}`);
    if (themeSelect) themeSelect.value = theme;

    document.documentElement.style.setProperty("--main-color", color);

    document.body.style.fontFamily = font;
    if (fontSelect) fontSelect.value = font;

    document.body.style.setProperty("--font-size", fontSize + "px");
    if (fontSizeInput) fontSizeInput.value = fontSize;

    if (logoPreview) {
      if (logo) {
        logoPreview.innerHTML = `<img src="${logo}" alt="Logo" style="max-width:150px; margin-top:10px; border-radius:8px;">`;
        if (headerLogoImg) {
          headerLogoImg.src = logo;
          headerLogoImg.style.display = "inline-block";
        }
      } else {
        logoPreview.innerHTML = "";
        if (headerLogoImg) headerLogoImg.style.display = "none";
      }
    }

    // Marcar cor ativa
    document.querySelectorAll(".color-btn").forEach(b => {
      const c = b.getAttribute("data-color");
      if (c && c.toLowerCase() === color.toLowerCase()) {
        b.classList.add("active");
      } else {
        b.classList.remove("active");
      }
    });

    // Relatório inicial
    if (reportArea) {
      const t = translations[lang] || translations.pt;
      reportArea.innerHTML = buildReportHTML(
        { theme, color, font, fontSize, logo, language: lang },
        t
      );
    }

    // Idioma
    if (languageSelect) languageSelect.value = lang;
    applyLanguage(lang);
  } else {
    // Estado inicial padrão
    applyLanguage("pt");
  }

  // Usuário na navbar
  updateActiveUserSpan();

  // ===== Eventos =====

  // Tema
  if (themeSelect) {
    themeSelect.addEventListener("change", () => {
      document.body.classList.remove("theme-light", "theme-dark");
      document.body.classList.add(`theme-${themeSelect.value}`);
    });
  }

  // Idioma
  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      const lang = languageSelect.value;
      applyLanguage(lang);
      const config = JSON.parse(localStorage.getItem("fasicomercioConfig")) || {};
      config.language = lang;
      localStorage.setItem("fasicomercioConfig", JSON.stringify(config));
    });
  }

  // Cor principal
  document.querySelectorAll(".color-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const color = btn.getAttribute("data-color");
      if (!color) return;
      document.documentElement.style.setProperty("--main-color", color);
      document.querySelectorAll(".color-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Tamanho da fonte
  if (fontSizeInput) {
    fontSizeInput.addEventListener("input", () => {
      const size = fontSizeInput.value + "px";
      document.body.style.setProperty("--font-size", size);
    });
  }

  // Fonte
  if (fontSelect) {
    fontSelect.addEventListener("change", () => {
      document.body.style.fontFamily = fontSelect.value;
    });
  }

  // Preview de logo
  if (logoInput && logoPreview) {
    logoInput.addEventListener("change", () => {
      const file = logoInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = e => {
          logoPreview.innerHTML = "";
          const img = document.createElement("img");
          img.src = e.target.result;
          img.alt = "Logo";
          img.style.maxWidth = "150px";
          img.style.marginTop = "10px";
          img.style.borderRadius = "8px";
          logoPreview.appendChild(img);

          if (headerLogoImg) {
            headerLogoImg.src = e.target.result;
            headerLogoImg.style.display = "inline-block";
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Salvar configurações (inclui usuário)
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const lang = (languageSelect?.value) || "pt";
      const t = translations[lang] || translations.pt;

      // Salva usuário a partir do input (se preenchido)
      const typedUser = userInput?.value.trim();
      if (typedUser) currentUser = typedUser;
      localStorage.setItem("fasicomercioUsuarioAtual", currentUser);

      const config = {
        theme: (themeSelect?.value) || "light",
        color: getComputedStyle(document.documentElement).getPropertyValue("--main-color").trim(),
        font: (fontSelect?.value) || "'Montserrat', sans-serif",
        fontSize: (fontSizeInput?.value) || "16",
        logo: (logoPreview?.querySelector("img")?.src) || "",
        language: lang
      };

      localStorage.setItem("fasicomercioConfig", JSON.stringify(config));

      // Atualiza logo no header
      if (headerLogoImg) {
        if (config.logo) {
          headerLogoImg.src = config.logo;
          headerLogoImg.style.display = "inline-block";
        } else {
          headerLogoImg.style.display = "none";
        }
      }

      // Atualiza relatório
      if (reportArea) {
        reportArea.innerHTML = buildReportHTML(config, t);
      }

      // Atualiza navbar com usuário
      updateActiveUserSpan();

      // Alerta e refresh
      if (alertBox) {
        alertBox.textContent = t.alertSaved;
        alertBox.classList.add("show");
        setTimeout(() => {
          alertBox.classList.remove("show");
          window.location.reload(true);
        }, 1000);
      } else {
        window.location.reload(true);
      }
    });
  }

  // Resetar configurações (mantém usuário salvo)
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      localStorage.removeItem("fasicomercioConfig");
      location.reload();
    });
  }

  // Exportar configurações (inclui usuário)
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const config = JSON.parse(localStorage.getItem("fasicomercioConfig")) || {};
      const usuario = localStorage.getItem("fasicomercioUsuarioAtual") || "Nenhum";

      const exportObj = { ...config, usuario };
      const exportText = JSON.stringify(exportObj, null, 2);

      navigator.clipboard.writeText(exportText)
        .then(() => alert("Configurações copiadas para a área de transferência!"))
        .catch(() => alert("Não foi possível copiar."));

      const blob = new Blob([exportText], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "configuracoes-fasicomercio.json";
      link.click();
    });
  }

  // Remover usuário
  if (removeUserBtn) {
    removeUserBtn.addEventListener("click", () => {
      currentUser = "";
      localStorage.removeItem("fasicomercioUsuarioAtual");
      updateActiveUserSpan();
      if (userInput) userInput.value = "";
    });
  }
});
