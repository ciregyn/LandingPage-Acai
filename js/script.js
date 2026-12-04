// ===== BOTÃO VOLTAR AO TOPO =====
const btnTopo = document.getElementById('btnTopo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTopo.classList.add('mostrar');
    } else {
        btnTopo.classList.remove('mostrar');
    }
});

btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== DESTACAR LINK DO MENU CONFORME A SEÇÃO VISÍVEL =====
const secoes = document.querySelectorAll('main section[id]');
const linksMenu = document.querySelectorAll('.nav-link');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            const idSecao = entrada.target.getAttribute('id');

            linksMenu.forEach((link) => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${idSecao}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.5 });

secoes.forEach((secao) => observador.observe(secao));