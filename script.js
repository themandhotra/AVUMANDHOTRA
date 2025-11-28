document.addEventListener('DOMContentLoaded',()=>{
  // reveal on scroll
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); obs.unobserve(e.target)} })
  },{threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  // portfolio modal behavior (simple)
  document.querySelectorAll('.port-item').forEach(item=>{
    item.addEventListener('click', ()=>{
      const title = item.dataset.title || 'Project';
      const desc = item.dataset.desc || '';
      alert(title + "\n\n" + desc);
    });
  });

  // simple form validation before submit
  const form = document.querySelector('form[name="contact"]');
  if(form){
    form.addEventListener('submit', (e)=>{
      const name = form.querySelector('[name=name]').value.trim();
      const email = form.querySelector('[name=email]').value.trim();
      const msg = form.querySelector('[name=message]').value.trim();
      if(!name || !email || !msg){ e.preventDefault(); alert('Please fill all fields before sending.'); return false;}
      // allow default submit to external service
    });
  }
});