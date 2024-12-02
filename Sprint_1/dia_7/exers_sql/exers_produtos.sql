SELECT * FROM produtos WHERE descricao = '';

SELECT * FROM produtos WHERE categoria = 'games';

SELECT * FROM produtos WHERE preco = 0.0;

SELECT * FROM produtos WHERE preco > 100.0;

SELECT * FROM produtos WHERE preco > 1000.0 and preco < 2000.0;

SELECT * FROM produtos WHERE nome LIKE '%jogo%';