TRABALHO PRÁTICO - CADASTRO DE ALUNO DE ACADEMIA
JavaScript + Node.js + SQL Server Express

REQUISITOS
- Windows
- SQL Server Express instalado e serviço SQLEXPRESS em execução
- SQL Server Management Studio (SSMS)
- Node.js instalado

1) CRIAR O BANCO
- Abra o SQL Server Management Studio.
- Conecte-se à instância .\\SQLEXPRESS (ou localhost\\SQLEXPRESS).
- Abra o arquivo database.sql.
- Clique em Executar (Execute).
- O script cria o banco AcademiaDB, a tabela dbo.Alunos e o login academia_user.

IMPORTANTE SOBRE A AUTENTICAÇÃO
O programa usa autenticação do SQL Server (usuário e senha), não autenticação integrada do Windows.
Se a instância estiver configurada somente para autenticação do Windows:
- No SSMS, clique com o botão direito no servidor > Properties > Security.
- Marque "SQL Server and Windows Authentication mode".
- Confirme e reinicie o serviço SQL Server (SQLEXPRESS).
A senha inicial criada pelo script é TroqueEstaSenha123!
Para um trabalho local, ela serve como exemplo. Não use essa senha em um sistema real.

2) PREPARAR O PROGRAMA
- Extraia a pasta academia_js_sqlserver para um local do computador.
- Dentro da pasta, faça uma cópia de .env.example e renomeie a cópia para .env.
- Abra o arquivo .env no Bloco de Notas.
- Confira DB_SERVER=localhost\\SQLEXPRESS.
- Confira DB_USER=academia_user e DB_PASSWORD=TroqueEstaSenha123!
- Se sua instância tiver outro nome, ajuste DB_SERVER.

3) INSTALAR AS DEPENDÊNCIAS
- Abra o Prompt de Comando (CMD).
- Entre na pasta do projeto. Exemplo:
  cd C:\\Users\\SEU_USUARIO\\Desktop\\academia_js_sqlserver
- Digite:
  npm install

4) EXECUTAR
- Ainda no CMD, digite:
  npm start
- Quando aparecer "Sistema Academia em funcionamento", abra o navegador.
- Acesse:
  http://localhost:3000

5) TESTAR
- Preencha os campos e clique em Incluir.
- Clique em Apresenta Dados para ver os dados da tela em JSON.
- Clique em Limpar para apagar os campos.
- Clique em Consultar banco de dados para ver os registros gravados.
- Sair tenta fechar a aba; se o navegador impedir, feche a aba manualmente.

6) CONFERIR NO SQL SERVER
No SSMS, selecione o banco AcademiaDB e execute:
  SELECT * FROM dbo.Alunos;

OBSERVAÇÕES
- O enunciado pede os campos Nome, Idade, Peso, Altura e Objetivo.
- O enunciado pede os botões Incluir, Limpar, Apresenta Dados e Sair.
- A inclusão foi feita sem validação de consistência dos dados, conforme o texto do enunciado.
- O botão Apresenta Dados mostra os dados digitados na tela em JSON.
- Foi acrescentado um botão de consulta para facilitar a conferência do banco; ele não substitui nenhum dos quatro botões pedidos.
- No JavaScript não existe JOptionPane. A janela modal do navegador cumpre função semelhante para apresentar o JSON.
- Os arquivos index.html, script.js e style.css devem estar dentro de uma pasta chamada public