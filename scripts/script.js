
const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/';
const I = { js: ['JavaScript', 'javascript'], node: ['Node.js', 'nodejs'], express: ['Express', 'express'], react: ['React Native', 'react'], java: ['Java', 'java'], php: ['PHP', 'php'], laravel: ['Laravel', 'laravel'], mysql: ['MySQL', 'mysql'], supabase: ['Supabase', 'supabase'], html: ['HTML5', 'html5'], css: ['CSS3', 'css3'] };
const icone = k => `<li><img src="${D}${I[k][1]}/${I[k][1]}-original.svg" alt="${I[k][0]}" title="${I[k][0]}"></li>`;
const web = ['html', 'css', 'js', 'php', 'mysql'];

// nome, descrição, tecnologias, link, captura de ecrã (opcional)
const P = [
    ['Conversor de Moeda', 'Conversor de moedas disponível na web e em APK para Android.', ['react', 'js'], 'https://cmoeda.vercel.app', './imagens/projetos/conversor.png'],
    ['AgroLink', 'Gestão e divulgação de fazendas, produtos e actividades agrícolas.', web, 'https://agrolink.rf.gd', './imagens/projetos/agrolink.jpg'],
    ['BM Segurança', 'Plataforma para uma empresa de segurança e vigilância.', web, 'https://bmseguranca.vercel.app/', './imagens/projetos/bmseguranca.png'],
];
const mostrar = f => lista.innerHTML = P.filter(p => !f || p[2].includes(f)).map(([n, d, t, u, ft]) => `<article class="proj"><div class="foto"><span>Foto: ${ft}</span><img src="${ft}" alt="Ecrã do ${n}" onerror="this.remove()"></div><div class="texto"><h3>${n}</h3><p>${d}</p><ul class="icones">${t.map(icone).join('')}</ul>${u != '#' ? `<p><a href="${u}">Visitar projecto</a></p>` : ''}</div></article>`).join('');
mostrar();

// Filtro: só mostra tecnologias usadas em algum projecto
let ativo = '';

Object.keys(I).filter(k => P.some(p => p[2].includes(k))).forEach(k => {
    const b = document.createElement('button');
    b.innerHTML = `<img src="${D}${I[k][1]}/${I[k][1]}-original.svg" alt="${I[k][0]}">`;
    b.title = 'Ver projectos com ' + I[k][0];
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => { ativo = ativo === k ? '' : k;[...filtros.children].forEach(x => x.setAttribute('aria-pressed', x === b && !!ativo)); mostrar(ativo) };
    filtros.append(b);
});
stack.innerHTML = Object.keys(I).map(icone).join('');