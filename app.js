/* ============================================
   Payment Scheduler — App Logic
   ============================================ */

// App state — realistic data for the prototype
const state = {
  cardName: 'Visa Platinum',
  cardLast4: '4821',
  cardBalance: 4328.57,
  minimumPayment: 125.00,
  statementBalance: 1847.23,
  dueDate: '2026-04-15',
  selectedAmount: null,
  selectedAmountLabel: null,
  selectedDate: null,
  paymentScheduled: false,
  recurring: false,
};

// Screen navigation with fade transition
function showScreen(id) {
  const current = document.querySelector('.screen.active');
  const target = document.getElementById(id);
  if (!target || target === current) return;

  if (current) {
    current.style.opacity = '0';
    setTimeout(() => {
      current.classList.remove('active');
      current.style.opacity = '';
      target.classList.add('active');
      // Force reflow then fade in
      void target.offsetWidth;
      target.scrollTop = 0;
    }, 150);
  } else {
    target.classList.add('active');
    target.scrollTop = 0;
  }
}

// Format currency
function formatCurrency(amount) {
  return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Format date for display
function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// Review screen — populated during Exercise 2
function updateReview() {
  // TODO: read from state and populate review screen elements
}
