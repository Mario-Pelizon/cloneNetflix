# Netflix — estudo de interface

**Projeto de estudo de desenvolvimento web · HTML, CSS, JavaScript, jQuery e Slick**

Página inspirada na interface da Netflix, com destaque em vídeo, vitrines em carrossel e efeitos de hover.

## Origem e finalidade

**Primeira versão registrada no Git: 18 de dezembro de 2022.** Essa é a data do primeiro commit preservado; o início do desenvolvimento pode ter sido anterior.

Este projeto foi realizado como **aprendizado e teste para desenvolvimentos futuros de projetos e técnicas usados no Masterteacher**, conforme o contexto informado pelo autor. É um exercício independente: não é apresentado como produto oficial, implementação de produção ou comprovação de vínculo com as marcas reproduzidas.

## O que observar no código

- Composição de cabeçalho, destaque e vitrines.
- Configuração de carrossel com jQuery/Slick e ajustes por largura.
- Estilos e transições com CSS.

## Executar

Clone o repositório e sirva a pasta clone_netflix/ por HTTP. Uma opção, com Python 3 instalado:

```sh
git clone https://github.com/Mario-Pelizon/cloneNetflix.git
cd cloneNetflix/clone_netflix
python -m http.server 8000 --bind 127.0.0.1
```

Abra http://127.0.0.1:8000/index.html. Não existe etapa de build ou instalação de pacotes. Recursos externos exigem conexão.

## Estrutura

A entrada está em [clone_netflix/index.html](clone_netflix/index.html). images/ contém imagens e vídeo demonstrativos; jquery.js e slick.min.js são bibliotecas locais. As pastas e os nomes originais foram preservados para manter os links e o histórico.

## Escopo e limitações

Não há streaming, autenticação, catálogo remoto, busca funcional ou lista persistente. Os links de navegação são demonstrativos.

O projeto é apresentado como estudo de interface. O código original não tinha suíte de testes ou configuração de build. A manutenção posterior foi verificada em navegador, conforme o relatório. Veja [docs/VERIFICACAO.md](docs/VERIFICACAO.md).

## Manutenção posterior

Os ajustes de manutenção foram feitos em dezembro de 2026, sem alterar a data histórica do exercício. Foram corrigidos o dimensionamento das vitrines e do vídeo, navegação por âncoras e apresentação móvel, com controles do carrossel, pausa do destaque e aviso para ações demonstrativas. Quatro cenas fictícias de exemplo foram acrescentadas às imagens originais.

As imagens locais de demonstração e são usadas como uma folha de quatro quadros via CSS; não representam obras licenciadas de um catálogo real.

## Direitos e dependências

Não foi localizada licença explícita do código autoral. Não foi aplicada uma licença ampla sobre material de terceiros. Netflix, séries, imagens e vídeo conservam os direitos dos respectivos titulares; não há afiliação declarada. Antes de reutilizar comercialmente ou hospedar uma demonstração pública, confirme os direitos de cada recurso. Consulte [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

[Voltar ao portfólio](https://github.com/Mario-Pelizon)
