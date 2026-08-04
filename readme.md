# 🧑‍💼 RH Smart - Sistema de Gestão de Recursos Humanos

## 📌 Sobre o Projeto

O **RH Smart** é um sistema web desenvolvido para auxiliar no gerenciamento de colaboradores, permitindo realizar cadastro de funcionários, visualização em tabela, acompanhamento de indicadores e integração com Google Sheets para armazenamento dos dados.

O projeto foi desenvolvido com foco em praticar conceitos de desenvolvimento **Front-End**, manipulação do DOM, JavaScript, validações de formulário e integração com APIs.

---

# 🚀 Funcionalidades

✅ Cadastro de colaboradores  
✅ Validação de campos obrigatórios  
✅ Exibição dos colaboradores em tabela dinâmica  
✅ Dashboard com indicadores:
- Total de colaboradores
- Quantidade de departamentos
- Média salarial

✅ Atualização automática de data e hora  
✅ Mensagens de confirmação ao usuário  
✅ Exclusão de colaboradores  
✅ Integração com Google Apps Script e Google Sheets  

---

# 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Fetch API
- Google Apps Script
- Google Sheets

---

# 🐛 Correções e Aprendizados Durante o Desenvolvimento

Durante a construção do sistema foram identificados alguns erros de integração entre o HTML e JavaScript. Esses problemas ajudaram no aprendizado sobre manipulação do DOM e boas práticas de desenvolvimento.

## 1. Erro no botão de cadastro

### Problema identificado:

O botão "Cadastrar Colaborador" apresentava erro porque o JavaScript tentava acessar elementos do HTML antes deles estarem completamente carregados.

Código inicial:

```javascript
const botao = document.getElementById("btnCadastrar");
botao.addEventListener("click", cadastrar);
```

Caso o elemento ainda não existisse no momento da execução, o retorno era:

```javascript
null
```

Gerando erro ao tentar adicionar o evento.

### Solução aplicada:

Foi utilizado o evento:

```javascript
DOMContentLoaded
```

para garantir que o HTML fosse carregado antes da execução do JavaScript.

```javascript
document.addEventListener("DOMContentLoaded", function(){

    const botao = document.getElementById("btnCadastrar");

    if(botao){
        botao.addEventListener("click", cadastrar);
    }

});
```

---

# 2. Erro de campos inexistentes no formulário

### Problema identificado:

O JavaScript buscava informações de campos que ainda não estavam presentes no HTML:

```javascript
document.getElementById("salario");

document.getElementById("admissao");
```

Como esses elementos não existiam, o retorno era:

```javascript
null
```

Quando o sistema tentava acessar:

```javascript
salario.value
```

ocorria um erro de referência.

---

### Solução aplicada:

Foi criada uma validação para verificar se o elemento existe antes de acessar seu valor:

```javascript
salario: salario ? salario.value : 0,

admissao: admissao ? admissao.value : "",
```

Dessa forma, o sistema consegue continuar funcionando mesmo sem esses campos preenchidos.

---

# ✅ Melhorias Implementadas

✔️ Tratamento de erros com `try/catch` através do fluxo do `fetch`  
✔️ Validação de campos obrigatórios  
✔️ Prevenção de erros causados por elementos inexistentes  
✔️ Organização das funções por responsabilidade  
✔️ Atualização dinâmica da interface sem recarregar a página  

---

# 📚 Principais Aprendizados

Durante o desenvolvimento deste projeto foram praticados conceitos importantes:

- Manipulação de elementos HTML utilizando JavaScript
- Eventos de clique
- Criação e manipulação de objetos
- Arrays e métodos como `forEach()`, `map()` e `push()`
- Atualização dinâmica de tabelas
- Integração Front-End com serviços externos
- Identificação e correção de bugs

---

# 🔮 Próximas Implementações

Algumas melhorias planejadas para futuras versões:

- ✏️ Edição de colaboradores
- 🔍 Pesquisa por nome ou departamento
- 📊 Gráficos de indicadores
- 🔐 Sistema de login
- 💾 Banco de dados próprio
- 📱 Melhor responsividade para dispositivos móveis

---

## 👩‍💻 Desenvolvido por

**Queila dos Santos**

Projeto desenvolvido para prática de desenvolvimento web e construção de portfólio na área de tecnologia.
