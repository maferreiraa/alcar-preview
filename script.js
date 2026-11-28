const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
      menuToggle.focus();
    }
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    });
  });
}

const form = document.getElementById('lumensForm');
const resultado = document.getElementById('resultado');

if (form && resultado) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const ambienteSelect = document.getElementById('ambiente');
    const area = Number(document.getElementById('area').value);
    const lux = Number(ambienteSelect.value);
    const fator = Number(document.getElementById('tipoIluminacao').value);
    const lumensMetro = Number(document.getElementById('lumensMetro').value);
    const ambienteTexto = ambienteSelect.options[ambienteSelect.selectedIndex].text.split('—')[0].trim();
    const tipoTexto = document.getElementById('tipoIluminacao').options[document.getElementById('tipoIluminacao').selectedIndex].text;

    if (!Number.isFinite(area) || area < 1 || !Number.isFinite(lumensMetro) || lumensMetro < 100 || !Number.isFinite(lux) || lux <= 0 || !Number.isFinite(fator) || fator <= 0) {
      resultado.innerHTML = `
        <span class="result-label">Atenção</span>
        <h3>Confira os dados preenchidos.</h3>
        <p>Informe uma área válida e os lumens por metro da fita LED.</p>
      `;
      return;
    }

    // Simulação matemática ilustrativa, não dimensionamento luminotécnico.
    const lumensBase = area * lux;
    const lumensAjustados = lumensBase * fator;
    const metrosFita = lumensAjustados / lumensMetro;
    if (![lumensBase, lumensAjustados, metrosFita].every(Number.isFinite)) {
      resultado.innerHTML = '<span class="result-label">Atenção</span><h3>Valores fora do intervalo permitido.</h3><p>Revise a área e o fluxo luminoso informado.</p>';
      return;
    }

    resultado.innerHTML = `
      <span class="result-label">Resultado estimado</span>
      <h3>${ambienteTexto}</h3>
      <p>Para uma área de <strong>${area}m²</strong>, considerando <strong>${lux} lux</strong> como referência e o tipo <strong>${tipoTexto}</strong>:</p>
      <div class="result-numbers">
        <div class="result-box">
          <span>Fluxo luminoso estimado</span>
          <strong>${Math.round(lumensAjustados).toLocaleString('pt-BR')} lm</strong>
        </div>
        <div class="result-box">
          <span>Equivalência teórica em fita LED</span>
          <strong>${metrosFita.toFixed(1).replace('.', ',')} m</strong>
        </div>
      </div>
      <p>Esta é apenas uma simulação matemática. A metragem equivalente de fita LED não indica quantos metros instalar. Um profissional deverá avaliar a distribuição da luz, as perdas, a aplicação e os requisitos de segurança.</p>
      <button type="button" data-demo-contact class="btn btn-primary glow full" style="margin-top:18px">Solicitar análise técnica (demonstração)</button>
    `;
  });
}


const openChecklistModal = document.getElementById('openChecklistModal');
const closeChecklistModal = document.getElementById('closeChecklistModal');
const checklistModal = document.getElementById('checklistModal');
const checklistForm = document.getElementById('checklistForm');
let previouslyFocusedElement = null;

function openModal() {
  if (!checklistModal) return;
  previouslyFocusedElement = document.activeElement;
  checklistModal.classList.add('active');
  document.getElementById('closeChecklistModal')?.focus();
  checklistModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  if (!checklistModal) return;
  checklistModal.classList.remove('active');
  checklistModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (checklistModal.contains(document.activeElement)) document.activeElement.blur();
  previouslyFocusedElement?.focus();
}

if (openChecklistModal) {
  openChecklistModal.addEventListener('click', openModal);
}

if (closeChecklistModal) {
  closeChecklistModal.addEventListener('click', closeModal);
}

if (checklistModal) {
  checklistModal.addEventListener('click', (event) => {
    if (event.target === checklistModal) closeModal();
  });
}

document.addEventListener('keydown', (event) => {
  if (!checklistModal?.classList.contains('active')) return;
  if (event.key === 'Escape') { closeModal(); return; }
  if (event.key !== 'Tab') return;
  const controls = [...checklistModal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled])')];
  if (!controls.length) return;
  const first = controls[0], last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

// Na prévia não há coleta nem envio de dados pessoais.

/* Links de WhatsApp desativados somente na prévia de portfólio.
 * O evento delegado também atende ao botão criado após o cálculo. */
const demoContactDialog = document.getElementById('demoContactDialog');
document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-demo-contact]');
  if (!trigger) return;
  event.preventDefault();
  if (demoContactDialog && typeof demoContactDialog.showModal === 'function') {
    demoContactDialog.showModal();
  }
});
document.getElementById('closeDemoContact')?.addEventListener('click', () => {
  demoContactDialog?.close();
});
demoContactDialog?.addEventListener('click', (event) => {
  if (event.target === demoContactDialog) demoContactDialog.close();
});
