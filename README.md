## Exercício: Verificador de Maioridade (Idade para Habilitação)

Este exercício foi feito durante o aprendizado de **lógica de programação com JavaScript**.  
O programa solicita o **nome** e a **idade** do usuário e, com base na idade informada, exibe uma mensagem dizendo se a pessoa pode ou não se habilitar.

### O que foi usado no `app.js`

- **Entrada de dados**
  - `prompt()` para solicitar:
    - nome do usuário
    - idade do usuário

- **Conversão de tipo**
  - `parseInt()` (ou `Number()`) para transformar a idade recebida como texto em número

- **Condicionais**
  - `if / else` para validar a idade:
    - se `idade >= 18`: exibe que pode se habilitar
    - senão: exibe que é menor de idade

- **Saída de dados**
  - `alert()` para mostrar a mensagem final ao usuário

- **Template strings (opcional)**
  - Uso de crase \`...\` para montar mensagens com variáveis (ex: nome e idade)

### Como executar

Abra o arquivo `index.html` no navegador e siga as mensagens exibidas via `prompt/alert`.
