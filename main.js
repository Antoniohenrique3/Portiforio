const themeToggle = document.getElementById('luz');

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark-mode');
    themeToggle.checked = true;
  } else {
    document.documentElement.classList.remove('dark-mode');
    themeToggle.checked = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  applyTheme(savedTheme);
});

themeToggle.addEventListener('change', () => {
  if (themeToggle.checked) {
    document.documentElement.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
  }
});




const traducoes = {
  pt: {
    titulo: 'SOBRE MIM || SKILLS || PROJETOS',
    ini: '//INICIO',
    paragrafo: 'Olá! Eu sou o ANTONIO HENRIQUE',
    sobrem: 'SOBRE MIM',
    paragrafo1: 'Olá, meu nome é Antônio, tenho 16 anos e estudo no ensino médio técnico do COTEMIG, onde curso Desenvolvimento Web. Estou no segundo ano do ensino médio. Minha paixão é desenvolver websites e aplicativos iOS com interfaces modernas e de alta qualidade, com foco em performance, animações e responsividade. Tenho sólida experiência em HTML, CSS, JavaScript, MySQL, C#, Ubuntu e Windows. Quero aprender mais e me aprofundar nesses temas, além de aprender mais sobre outras linguagens de programação, softwares, hardwares e redes.',
    titulo1: 'CONTATOS',
    txt: 'TELEFONE',
    btn: 'ENTRAR',
    titulo2: 'NÍVEL BÁSICO DE CONHECIMENTO:',
    titulo3: 'PROJETOS',
    titulo4: 'CONTATOS',
    txt1: 'OU LIGUE PARA:',
    txt2: '© 2025 Antônio Henrique de Paula Reis. Todos os direitos reservados.',
    txt3: 'Entre Em Contato.'
  },
  en: {
    titulo: 'ABOUT ME || SKILLS || PROJECTS',
    ini: '//START',
    paragrafo: "Hello! I'm ANTONIO HENRIQUE",
    sobrem: 'ABOUT ME',
    paragrafo1: "Hello, I'm Antônio, I'm 16 years old and I'm in technical high school at COTEMIG, where I'm studying Web Development. I'm currently in my second year of high school. My passion is developing websites and iOS applications with modern and high-quality interfaces, focusing on performance, animations, and responsiveness. I have solid experience in HTML, CSS, JavaScript, MySQL, C#, Ubuntu, and Windows. I want to learn more and delve deeper into these topics, as well as learn more about other programming languages, software, hardware, and networks.",
    titulo1: 'CONTACTS',
    txt: 'TELEPHONE',
    btn: 'TO ENTER',
    titulo2: 'BASIC LEVEL OF KNOWLEDGE:',
    titulo3: 'PROJECTS',
    titulo4: 'CONTACTS',
    txt1: 'OR CALL:',
    txt2: '© 2025 Antônio Henrique de Paula Reis. All rights reserved.',
    txt3: 'Get in touch.'
  },
  es: {
    titulo: 'SOBRE MÍ || HABILIDADES || PROYECTOS',
    ini: '//INICIO',
    paragrafo: '¡Hola! Soy ANTONIO HENRIQUE',
    sobrem: 'SOBRE MÍ',
    paragrafo1: "Hola, soy Antonio, tengo 16 años y estudio en la escuela técnica COTEMIG donde curso Desarrollo Web. Estoy en el segundo año de secundaria. Mi pasión es desarrollar sitios web y aplicaciones iOS con interfaces modernas y de alta calidad, enfocándome en el rendimiento, animaciones y capacidad de respuesta. Tengo experiencia en HTML, CSS, JavaScript, MySQL, C#, Ubuntu y Windows. Quiero aprender más sobre estos temas y también sobre otros lenguajes de programación, software, hardware y redes.",
    titulo1: 'CONTACTOS',
    txt: 'TELÉFONO',
    btn: 'ENTRAR',
    titulo2: 'NIVEL BÁSICO DE CONOCIMIENTO:',
    titulo3: 'PROYECTOS',
    titulo4: 'CONTACTOS',
    txt1: 'O LLAME A:',
    txt2: '© 2025 Antônio Henrique de Paula Reis. Todos los derechos reservados.',
    txt3: 'Ponte en contacto.'
  },
  fr: {
    titulo: 'À PROPOS DE MOI || COMPÉTENCES || PROJETS',
    ini: '//DÉBUT',
    paragrafo: "Bonjour ! Je suis ANTONIO HENRIQUE",
    sobrem: 'À PROPOS DE MOI',
    paragrafo1: "Bonjour, je m'appelle Antonio, j'ai 16 ans et j'étudie au lycée technique COTEMIG où je suis un cours de Développement Web. Je suis en deuxième année du lycée. Ma passion est de développer des sites web et des applications iOS avec des interfaces modernes et de haute qualité, en mettant l'accent sur la performance, les animations et la réactivité. J'ai une solide expérience en HTML, CSS, JavaScript, MySQL, C#, Ubuntu et Windows. Je veux approfondir ces sujets et en apprendre davantage sur d'autres langages de programmation, logiciels, matériels et réseaux.",
    titulo1: 'CONTACTS',
    txt: 'TÉLÉPHONE',
    btn: 'ENTRER',
    titulo2: "NIVEAU DE CONNAISSANCE DE BASE :",
    titulo3: 'PROJETS',
    titulo4: 'CONTACTS',
    txt1: 'OU APPELEZ :',
    txt2: "© 2025 Antônio Henrique de Paula Reis. Tous droits réservés.",
    txt3: "Contactez-moi."
  }
};
function trocarIdioma(idioma) {
  const t = traducoes[idioma];
  if (!t) return;
  document.getElementById('titulo').textContent = t.titulo;
  document.getElementById('ini').textContent = t.ini;
  document.getElementById('paragrafo').textContent = t.paragrafo;
  document.getElementById('sobrem').textContent = t.sobrem;
  document.getElementById('paragrafo1').textContent = t.paragrafo1;
  document.getElementById('titulo1').textContent = t.titulo1;
  document.getElementById('txt').textContent = t.txt;
  document.getElementById('btn').textContent = t.btn;
  document.getElementById('titulo2').textContent = t.titulo2;
  document.getElementById('titulo3').textContent = t.titulo3;
  document.getElementById('titulo4').textContent = t.titulo4;
  document.getElementById('txt1').textContent = t.txt1;
  document.getElementById('txt2').textContent = t.txt2;
  document.getElementById('txt3').textContent = t.txt3;
}
const idiomaSelect = document.getElementById('idioma-select');
idiomaSelect.addEventListener('change', function() {
  trocarIdioma(this.value);
});
idiomaSelect.addEventListener('change', function() {
  localStorage.setItem('idioma', this.value);
  location.reload();
});

document.addEventListener('DOMContentLoaded', function() {
  const idiomaSalvo = localStorage.getItem('idioma') || 'pt';
  idiomaSelect.value = idiomaSalvo;
  trocarIdioma(idiomaSalvo);
});



document.addEventListener('DOMContentLoaded', function() { 
  const mtee1 = document.getElementById('mtee1');
  const meuBotao = document.getElementById('meuBotao');
  const minhaDiv2 = document.getElementById('minhaDiv2');
  const minhaModulaçao = document.getElementById('minhaModulaçao');
  const mBotao1 = document.getElementById('mBotao1');

  meuBotao.addEventListener('click', function() {
   
    mtee1.style.display = 'none';
  });
   meuBotao.addEventListener('click', function() {
      meuBotao.style.display = 'none'; 
    });
  meuBotao.addEventListener('click', function() {
      minhaDiv2.classList.toggle('div2-expandida'); 
    });
  meuBotao.addEventListener('click', function() {
      minhaModulaçao.style.display = 'flex'; 
    });
  meuBotao.addEventListener('click', function() {
      mBotao1.classList.toggle('crc2'); 
    });
});

document.addEventListener('DOMContentLoaded', function() { 
const minhaDiv3 = document.getElementById('minhaDiv3');
const mteste = document.getElementById('mteste');
const minhaModulaçao2 = document.getElementById('minhaModulaçao2');
const mBotao1 = document.getElementById('mBotao1');

mBotao1.addEventListener('click', function() {
   
    mteste.style.display = 'none';
  });
 mBotao1.addEventListener('click', function() {
      minhaDiv3.classList.toggle('div3-expandida'); 
    });
  mBotao1.addEventListener('click', function() {
   
    mBotao1.style.display = 'none';
  });
mBotao1.addEventListener('click', function() {
      minhaModulaçao2.style.display = 'flex'; 
    });
  });

document.addEventListener('DOMContentLoaded', function() { 
const minhaDiv4 = document.getElementById('minhaDiv4');
const mteste2 = document.getElementById('mteste2');
const minhaModulaçao3 = document.getElementById('minhaModulaçao3');
const mBotao2 = document.getElementById('mBotao2');
mBotao2.addEventListener('click', function() {
   
    mteste2.style.display = 'none';
  });
 mBotao2.addEventListener('click', function() {
      minhaDiv4.classList.toggle('div4-expandida'); 
    });
  mBotao2.addEventListener('click', function() {
   
    mBotao2.style.display = 'none';
  });
  mBotao2.addEventListener('click', function() {
      minhaModulaçao3.style.display = 'flex'; 
    });
 });

const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modal = document.getElementById('meuModal');

openModalBtn.addEventListener('click', () => {
    modal.showModal();
});

closeModalBtn.addEventListener('click', () => {
    modal.close();
});

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.close();
    }
});
const cursor = document.getElementById('custom-cursor');
document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
});
document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
});
document.addEventListener('click', function(e) {
  const ripple = document.createElement('div');
  ripple.className = 'ripple-effect';
  
  const size = 80;
  ripple.style.width = ripple.style.height = size + 'px';
  
  ripple.style.left = (e.clientX - size/2) + 'px';
  ripple.style.top = (e.clientY - size/2) + 'px';
  
  document.body.appendChild(ripple);
  
  ripple.addEventListener('animationend', () => {
    ripple.remove();
  });
});

document.getElementById('nome').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^A-Za-zÀ-ÿ\s\-]/g, '');
});

document.getElementById('email').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^a-zA-Z0-9@._\-]/g, '');
});

document.getElementById('telefone').addEventListener('input', function(e) {
    let v = this.value.replace(/\D/g, '').slice(0, 11);
    if (v.length <= 10) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else {
        v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    }
    this.value = v.trim().replace(/[-\s]+$/, '');
});

function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarTelefone(telefone) {
    return /^\(\d{2}\)\s?\d{4,5}-\d{4}$/.test(telefone);
}

document.getElementById('env').addEventListener('click', function() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    let erros = [];
    if (nome.length < 2) erros.push("Nome inválido.");
    if (!validarEmail(email)) erros.push("Email inválido.");
    if (!validarTelefone(telefone)) erros.push("Telefone inválido.");
    if (mensagem.length < 5) erros.push("Mensagem muito curta.");

    if (erros.length > 0) {
        alert("Erro ao enviar:\n" + erros.join('\n'));
        return;
    }

    alert("Mensagem enviada com sucesso!");
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('telefone').value = '';
    document.getElementById('mensagem').value = '';
});
document.getElementById('env').addEventListener('click', function() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    let erros = [];
    if (nome.length < 2) erros.push("Nome inválido.");
    if (!validarEmail(email)) erros.push("Email inválido.");
    if (!validarTelefone(telefone)) erros.push("Telefone inválido.");
    if (mensagem.length < 5) erros.push("Mensagem muito curta.");

    const feedback = document.getElementById('form-feedback');
    if (erros.length > 0) {
        feedback.textContent = erros.join(' ');
        feedback.className = 'erro';
        return;
    }
    feedback.textContent = "Mensagem enviada com sucesso!";
    feedback.className = 'sucesso';
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('telefone').value = '';
    document.getElementById('mensagem').value = '';
});

document.addEventListener('DOMContentLoaded', function() {
    const imgSkills = document.querySelector('.imti2');
    const modalSkills = document.getElementById('modalSkills');
    const closeSkillsModal = document.getElementById('closeSkillsModal');

    if(imgSkills && modalSkills && closeSkillsModal) {
        imgSkills.style.cursor = 'pointer';
        imgSkills.addEventListener('click', () => {
            modalSkills.showModal();
        });
        closeSkillsModal.addEventListener('click', () => {
            modalSkills.close();
        });
        modalSkills.addEventListener('click', (e) => {
            if(e.target === modalSkills) modalSkills.close();
        });
    }
});

document.querySelectorAll('.pasta-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.classList.add('abaixada');
    });
    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('folha-aberta')) {
            card.classList.remove('abaixada');
        }
    });
    card.addEventListener('click', function(e){
        document.querySelectorAll('.pasta-card').forEach(c=>{
            if(c!==card){
                c.classList.remove('folha-aberta');
                c.classList.remove('abaixada');
            }
        });
        card.classList.toggle('folha-aberta');
        if(card.classList.contains('folha-aberta')){
            card.classList.add('abaixada');
        } else {
            card.classList.remove('abaixada');
        }
        e.stopPropagation();
    });
});
document.addEventListener('click', function(){
    document.querySelectorAll('.pasta-card').forEach(card=>{
        card.classList.remove('folha-aberta');
        card.classList.remove('abaixada');
    });
});

function typeAndDelete(element, text, typeSpeed = 55, deleteSpeed = 35, pause = 1200) {
  let i = 0;
  let typing = true;

  function type() {
    element.classList.add('typing');
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, typeSpeed);
    } else {
      setTimeout(erase, pause);
    }
  }

  function erase() {
    if (i > 0) {
      element.textContent = text.substring(0, i - 1);
      i--;
      setTimeout(erase, deleteSpeed);
    } else {
      setTimeout(type, pause / 2);
    }
  }

  type();
}

document.addEventListener('DOMContentLoaded', function() {
  const el = document.getElementById('paragrafo');
  if (el) {
    const texto = el.textContent.trim();
    el.textContent = '';
    typeAndDelete(el, texto);
  }
});

document.addEventListener('DOMContentLoaded', function() {
    const textos = [
        "Full-Stack",         
        "Back-End",
        "Front-End",
        "Banco de dados"
    ];

    const bacElement = document.querySelector('.bac');
    if (!bacElement) return;

    let idx = 0;

    function trocarTexto() {
        bacElement.textContent = textos[idx];
        idx = (idx + 1) % textos.length;
        setTimeout(trocarTexto, 2000); 
    }

    bacElement.textContent = textos[0];

    setTimeout(trocarTexto, 2000);
});
function trocarTextoAnimado() {
    bacElement.classList.add('fade');
    setTimeout(() => {
        bacElement.textContent = textos[idx];
        bacElement.classList.remove('fade');
        idx = (idx + 1) % textos.length;
    }, 500); 

    setTimeout(trocarTextoAnimado, 2000); 
}

bacElement.textContent = textos[0];
setTimeout(trocarTextoAnimado, 2000);

