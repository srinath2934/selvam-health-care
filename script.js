document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const appointmentForm = document.getElementById('appointment-form');
  const bookingStatus = document.getElementById('booking-status');
  const procedureSelect = document.getElementById('procedure-select');
  const visitDateInput = document.getElementById('visit-date');

  // Set minimum date to today
  if (visitDateInput) {
    const today = new Date().toISOString().split('T')[0];
    visitDateInput.min = today;
    if (!visitDateInput.value) {
      visitDateInput.value = today;
    }
  }

  // Mobile navigation toggle
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Language switcher (English / Tamil)
  const translations = {
    en: {
      ctaBook: 'Book Appointment',
      heroTitle: 'Surgical Gastroenterology and Laparoscopic Care in Krishnagiri',
      heroLead:
        'Led by Dr. Kalai Selvan B.N. (CMC Vellore trained, 17+ years experience). Specialized care for laser piles, gallstones, hernias, and endoscopy—delivering Bangalore-grade surgical outcomes at transparent Krishnagiri prices.',
      ctaRequest: 'Request Appointment',
      ctaWhatsapp: 'Book via WhatsApp',
      treatmentsTitle: 'Core Treatments and Surgical Procedures',
    },
    ta: {
      ctaBook: 'முன்பதிவு செய்க',
      heroTitle: 'கிருஷ்ணகிரியில் நம்பகமான இரைப்பை, குடல் & லேப்ராஸ்கோபிக் அறுவை சிகிச்சை மருத்துவமனை',
      heroLead:
        'டாக்டர் கலை செல்வன் B.N. (CMC வேலூர் பயிற்சி பெற்றவர், 17+ ஆண்டு அனுபவம்). லேசர் மூலம் பைல்ஸ், பித்தப்பை கல், ஹெர்னியா மற்றும் எண்டோஸ்கோபி சிகிச்சைகளுக்கு பெங்களூர் தரத்திலான அறுவை சிகிச்சை — கிருஷ்ணகிரியிலேயே நியாயமான கட்டணத்தில்.',
      ctaRequest: 'நேரம் முன்பதிவு செய்க',
      ctaWhatsapp: 'வாட்ஸ்அப் மூலம் முன்பதிவு',
      treatmentsTitle: 'முக்கிய சிகிச்சைகள் மற்றும் அறுவை சிகிச்சைகள்',
    },
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      const dict = translations[lang];
      if (!dict) return;

      document.querySelectorAll('.lang-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-lang') === lang);
      });

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
          el.textContent = dict[key];
        }
      });
    });
  });

  // Live symptom / procedure search filter
  const procedureSearch = document.getElementById('procedure-search');
  const procedureRows = document.querySelectorAll('.procedure-row');
  if (procedureSearch && procedureRows.length > 0) {
    procedureSearch.addEventListener('input', () => {
      const query = procedureSearch.value.trim().toLowerCase();
      procedureRows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        row.style.display = !query || text.includes(query) ? '' : 'none';
      });
    });
  }

  // Pre-select procedure when clicking from the Treatments list
  document.querySelectorAll('[data-procedure]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const chosen = trigger.getAttribute('data-procedure');
      if (procedureSelect && chosen) {
        procedureSelect.value = chosen;
      }
    });
  });

  // Appointment request -> WhatsApp confirmation link
  if (appointmentForm && bookingStatus) {
    appointmentForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('patient-name').value.trim();
      const phone = document.getElementById('patient-phone').value.trim();
      const language = document.getElementById('preferred-lang').value;
      const date = visitDateInput.value;
      const slot = document.getElementById('visit-slot').value;
      const procedure = procedureSelect.value;

      if (!name || !phone || !date) {
        bookingStatus.hidden = false;
        bookingStatus.className = 'booking-status error';
        bookingStatus.textContent =
          'Please enter the patient name, mobile number, and preferred date.';
        return;
      }

      const message = [
        'Hello Selvam Health Care,',
        `I would like to book an appointment with Dr. Kalai Selvan.`,
        `Patient Name: ${name}`,
        `Mobile: ${phone}`,
        `Preferred Language: ${language}`,
        `Preferred Date: ${date}`,
        `Session: ${slot}`,
        `Concern / Procedure: ${procedure}`,
      ].join('\n');

      const waUrl = `https://wa.me/919791615225?text=${encodeURIComponent(message)}`;

      bookingStatus.hidden = false;
      bookingStatus.className = 'booking-status';
      bookingStatus.innerHTML = `
        <strong>Appointment request ready for ${escapeHtml(name)}.</strong><br />
        Preferred: ${escapeHtml(date)} (${escapeHtml(slot)}) — ${escapeHtml(procedure)}.<br />
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:0.5rem;font-weight:700;">
          Open WhatsApp to send this booking request
        </a>
      `;
    });
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});
