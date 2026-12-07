const birthdate = document.getElementById('birthdate');
const age = document.getElementById('age');

birthdate.addEventListener('change', () => {
  if (!birthdate.value) return;
  const born = new Date(birthdate.value + 'T00:00:00');
  const today = new Date();
  let years = today.getFullYear() - born.getFullYear();
  const beforeBirthday = today.getMonth() < born.getMonth() ||
    (today.getMonth() === born.getMonth() && today.getDate() < born.getDate());
  if (beforeBirthday) years--;
  age.value = years >= 0 ? years : '';
});

document.getElementById('print-button').addEventListener('click', () => window.print());
