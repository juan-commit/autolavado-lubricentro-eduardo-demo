        // Toast Notification
        function showToast(message, type = 'success') {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            const borderStyle = type === 'success' ? 'border-emerald-500/40 text-emerald-300' : 'border-amber-500/40 text-amber-300';
            toast.className = `bg-obsidian/95 backdrop-blur-xl border ${borderStyle} px-4 py-3.5 rounded-2xl shadow-2xl text-sm font-medium flex items-center justify-between gap-3 pointer-events-auto transition-all duration-300 transform translate-y-2 opacity-0`;
            toast.textContent = message;
            container.appendChild(toast);
            requestAnimationFrame(() => toast.classList.remove('translate-y-2', 'opacity-0'));
            setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-2');
                setTimeout(() => toast.remove(), 300);
            }, 4000);
        }

        function selectServiceAndScroll(serviceName) {
            document.getElementById('servicio').value = serviceName;
            
            showToast(`Servicio "${serviceName}" seleccionado.`);
        }

        function renderBookings() {
            const list = document.getElementById('user-bookings-list');
            const rows = demoReservations();
            document.getElementById('booking-count-badge').textContent = String(rows.length);
            list.replaceChildren(...rows.map(row => {
                const item = document.createElement('p');
                item.className = 'rounded-xl border border-white/10 bg-charcoal p-4 text-sm text-zinc-200';
                item.textContent = [options[row.service], row.date, row.time, row.plate, row.status].join(' · ');
                return item;
            }));
            document.getElementById('user-bookings-wrapper').classList.toggle('hidden', !rows.length);
        }

        document.getElementById('fill-demo-btn').addEventListener('click', () => {
            document.getElementById('nombre').value = 'Ana Demo';
            document.getElementById('placa').value = 'DEMO-001';
            document.getElementById('whatsapp').value = '+505 8000 0000';
            document.getElementById('servicio').value = 'Lavado premium';
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            document.getElementById('fecha').value = tomorrow.toISOString().split('T')[0];
            document.getElementById('hora').value = '10:30';
            showToast('Datos de ejemplo completados.');
        });

        document.getElementById('booking-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const placa = document.getElementById('placa').value.trim().toUpperCase();
            const whatsapp = document.getElementById('whatsapp').value.trim();
            const servicio = document.getElementById('servicio').value;
            const fecha = document.getElementById('fecha').value;
            const hora = document.getElementById('hora').value;

            if (!nombre || !placa || !servicio || !fecha || !hora) {
                showToast('Por favor completá todos los campos obligatorios.', 'warning');
                return;
            }

            const service = Object.keys(options).find(id => options[id] === servicio);
            const plate = normalizePlate(placa);
            const phone = whatsappNumber(whatsapp);
            if (!service || !/^[A-Z0-9]{4,12}$/.test(plate) || (whatsapp && !phone)) {
                showToast('Revisá el servicio, la placa ficticia y el número de WhatsApp.', 'warning');
                return;
            }
            try {
                addDemoReservation({id: crypto.randomUUID(), name: nombre, plate, phone, service, date: fecha, time: hora});
            } catch {
                showToast('No se pudo guardar la reserva en este navegador.', 'warning');
                return;
            }
            renderBookings();
            e.target.reset();
            showToast('¡Reserva guardada exitosamente en este navegador!');
        });

        window.addEventListener('DOMContentLoaded', () => {
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('fecha').setAttribute('min', today);

            renderBookings();
        });

document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => selectServiceAndScroll(link.dataset.service)));
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = filter !== 'todos' && card.dataset.category !== filter;
  });
}));
const hero = document.querySelector('.hero');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const slides = [...hero.querySelectorAll('.hero-images img')];
let slide = 0;
let timer;
function syncCarousel() {
  clearInterval(timer);
  if (motion.matches || document.hidden || hero.matches(':hover, :focus-within')) return;
  timer = setInterval(() => {
    slides[slide].classList.remove('active');
    slide = (slide + 1) % slides.length;
    slides[slide].classList.add('active');
  }, 5000);
}
hero.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'touch') syncCarousel();
});
hero.addEventListener('pointerleave', syncCarousel);
hero.addEventListener('focusin', syncCarousel);
hero.addEventListener('focusout', () => requestAnimationFrame(syncCarousel));
document.addEventListener('visibilitychange', syncCarousel);
motion.addEventListener('change', syncCarousel);
syncCarousel();

if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (!motion.matches) target.animate(
        [{opacity: .65, transform: 'translateY(12px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 490, easing: 'cubic-bezier(.22,.7,.23,1)'}
      );
    });
  }, {threshold: .15});
  document.querySelectorAll('main h2').forEach(heading => observer.observe(heading));
}
