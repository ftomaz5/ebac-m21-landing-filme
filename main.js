// Abas de personagens
const botoes = document.querySelectorAll('.tabs__button');

botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
        botoes.forEach(function (b) {
            b.classList.remove('tabs__button--active');
        });
        document.querySelectorAll('.tabs__content').forEach(function (aba) {
            aba.classList.remove('tabs__content--active');
        });

        botao.classList.add('tabs__button--active');
        document.getElementById(botao.dataset.tab).classList.add('tabs__content--active');
    });
});

// FAQ: abre e fecha as respostas
document.querySelectorAll('.faq__question').forEach(function (pergunta) {
    pergunta.addEventListener('click', function () {
        pergunta.parentElement.classList.toggle('faq__item--open');
    });
});
