const careContent = {
  ninos: {
    kicker: 'PARA NIÑAS Y NIÑOS',
    title: 'Su bienestar va primero.',
    description: 'A veces no notan que tienen sed o mucho calor. Ofréceles agua con frecuencia y obsérvalos, incluso cuando están jugando.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85',
    alt: 'Niño juega al aire libre en un día soleado',
    tips: ['Recuérdales tomar agua y hacer pausas a la sombra.', 'Elige ropa ligera, holgada y de colores claros.', 'Nunca los dejes solos dentro de un vehículo.'],
    noteTitle: 'Un detalle importante',
    note: 'En menores de 6 meses, consulta con un profesional de salud antes de ofrecer agua; prioriza la lactancia frecuente.'
  },
  adultos: {
    kicker: 'PARA ADOLESCENTES Y ADULTOS',
    title: 'Muévete con cabeza.',
    description: 'El trabajo, el deporte y los traslados bajo el sol aumentan el riesgo. Ajusta tu rutina a las horas de más calor y escucha a tu cuerpo.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85',
    alt: 'Persona adulta hace ejercicio al aire libre',
    tips: ['Evita el ejercicio intenso y las labores al sol en las horas de mayor calor.', 'Haz pausas en un lugar fresco y toma agua con regularidad.', 'Si trabajas al aire libre, acuerda descansos frecuentes y sombra.'],
    noteTitle: 'Si tienes una condición de salud',
    note: 'Consulta cómo el calor podría afectar tus medicamentos o enfermedades crónicas. No suspendas un tratamiento por tu cuenta.'
  },
  mayores: {
    kicker: 'PARA PERSONAS MAYORES',
    title: 'Acompañar también protege.',
    description: 'Con la edad puede disminuir la sensación de sed. Una llamada, una visita y agua ofrecida con frecuencia pueden ayudar mucho.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85',
    alt: 'Mujer mayor sonríe en un ambiente luminoso',
    tips: ['Ofrece agua varias veces durante el día, aunque no diga tener sed.', 'Mantén la vivienda ventilada y busca un espacio fresco.', 'Revisa que tenga a mano sus contactos y medicinas indicadas.'],
    noteTitle: 'Atención a cambios repentinos',
    note: 'Confusión, mareos, piel muy caliente o debilidad inusual requieren atención rápida, especialmente durante un día caluroso.'
  }
};

const tabs = [...document.querySelectorAll('.age-tab')];
const photo = document.getElementById('carePhoto');
const publishedCover = 'https://raw.githubusercontent.com/Fabyvalencia/calma-golpe-calor-peru/main/assets/familia-sombra.png';
function selectAge(age) {
  const item = careContent[age];
  tabs.forEach(tab => {
    const selected = tab.dataset.age === age;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  document.getElementById('careKicker').textContent = item.kicker;
  document.getElementById('careTitle').textContent = item.title;
  document.getElementById('careDescription').textContent = item.description;
  document.getElementById('careList').innerHTML = item.tips.map((tip, i) => `<li><span>0${i + 1}</span> ${tip}</li>`).join('');
  document.querySelector('.care-tip').innerHTML = `<span>✳</span><p><b>${item.noteTitle}</b><br>${item.note}</p>`;
  photo.alt = item.alt;
  photo.src = item.image;
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectAge(tab.dataset.age));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[next].focus();
    selectAge(tabs[next].dataset.age);
  });
});

const checks = [...document.querySelectorAll('.checklist input')];
const storageKey = 'calma-plan-verano-v1';
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  checks.forEach((input, index) => input.checked = saved.includes(index));
} catch { /* The checklist still works if local storage is unavailable. */ }
function updateProgress() {
  const count = checks.filter(input => input.checked).length;
  document.getElementById('progressLabel').textContent = `${count} de ${checks.length}`;
  document.getElementById('progressFill').style.width = `${count / checks.length * 100}%`;
  try { localStorage.setItem(storageKey, JSON.stringify(checks.flatMap((input, index) => input.checked ? [index] : []))); } catch { /* Saving is optional. */ }
}
checks.forEach(input => input.addEventListener('change', updateProgress));
updateProgress();

photo.addEventListener('error', () => {
  photo.src = publishedCover;
  photo.alt = 'Familia peruana descansando y tomando agua a la sombra';
}, { once: true });

const heroPhoto = document.querySelector('.hero-photo');
heroPhoto.addEventListener('error', () => {
  heroPhoto.src = publishedCover;
}, { once: true });
