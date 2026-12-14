# Eco-speed

Página conceitual responsiva para a linha de motos elétricas Eco-speed.

## Abrir

Abra `index.html` em um navegador. Também pode servir esta pasta com `python -m http.server 8000` e acessar `http://localhost:8000`.

## Visualizador 360°

A página usa os três arquivos GLB otimizados da pasta e o componente `<model-viewer>` da CDN oficial do Google. Arraste ou toque na moto para girar; o ângulo também acompanha a rolagem. O visualizador e o modelo 3D são carregados após o primeiro conteúdo, com um quadro estático prioritário enquanto o modelo é preparado. Os modelos adicionais são carregados sob demanda.

Os arquivos GLB usam malha Draco e texturas WebP para reduzir a transferência sem substituir as motos nem a apresentação 3D. A pasta `cloudflare-deploy` está pronta para publicação no Cloudflare Pages e inclui regras de cache em `_headers`.
## Dados ilustrativos

As autonomias de 80 km (City Pro), 65 km (Mini Urban) e 95 km (Sport E1) são estimativas conceituais criadas para esta demonstração, não especificações comerciais verificadas. Substitua esses números pelos dados homologados antes de usar o site para venda. O formulário é demonstrativo e não envia nem armazena dados.
