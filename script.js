
document.addEventListener('DOMContentLoaded', function(){
  const profileBtn = document.getElementById('profileBtn');
  const menuBtn = document.getElementById('menuBtn');
  const profilePanel = document.getElementById('profilePanel');
  const menuPanel = document.getElementById('menuPanel');

  function closePanels(){ profilePanel.classList.remove('open'); menuPanel.classList.remove('open'); }

  profileBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    menuPanel.classList.remove('open');
    profilePanel.classList.toggle('open');
  });

  menuBtn.addEventListener('click', (e)=>{
    e.stopPropagation();
    profilePanel.classList.remove('open');
    menuPanel.classList.toggle('open');
  });

  document.addEventListener('click', ()=>{ closePanels(); });

  // allow expanding submenus
  document.querySelectorAll('.menu-vertical li.has-sub').forEach(li=>{
    li.addEventListener('click', (e)=>{
      e.stopPropagation();
      li.classList.toggle('open');
    });
  });

  // tabs logic
  document.querySelectorAll('.tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.target;
      document.querySelectorAll('.tab-panels .panel').forEach(p=>p.classList.remove('active'));
      const panel = document.getElementById(target);
      if(panel) panel.classList.add('active');
    });
  });

  // prevent panel clicks from closing
  document.querySelectorAll('.panel').forEach(p=>p.addEventListener('click', e=>e.stopPropagation()));

  // reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('visible'); });
  }, {threshold:0.12});
  document.querySelectorAll('.section').forEach(s=>{ s.classList.add('fade'); io.observe(s); });
});
