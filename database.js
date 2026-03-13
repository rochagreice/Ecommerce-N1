// Passo 1: Importar o motor do banco (sqlite3) e o tradutor (open)

const sqlite3 = require("sqlite3"); // Motor
const { open } = require("sqlite"); // Cerebro

// Passo 2: Criar a função assíncrona para gerenciar o banco.

const criarBanco = async () => {
  // Passo 3: Abrir (ou criar) o arquivo do banco de dados.

  // O await (esperar) diz para o node esperar o banco abrir antes de continuar.

  const db = await open({
    filename: "./database.db", //Nome do arquivo que será criado
    driver: sqlite3.Database, // O motor que vai realizar as operações.
  });

  // Passo 4: Criar a tabela de produtos

  await db.exec(`
     CREATE TABLE IF NOT EXISTS produtos (
       id INTEGER PRIMARY KEY AUTOINCREMENT, --RG único e automático
       nome TEXT,                            --Texto para o nome
       categoria TEXT,                       --Texto para a categoria
       quantidade INTEGER,                   --Número inteiros
       preco REAL                            --Números decimais (centavos)
       
       )
        `);
  console.log("Tabela criada com sucesso!");

  //Passo 5: Inserir dados na nossa tabela (linha) - C - Create - INSERT
  // db.exec executar comandos estruturas
  await db.exec(`
    INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES
    ('Smarphone Sansung G24', 'Eletrônicos', 50, 2500.00),
    ('Notebook Dell Inspiron', 'Informática', 15, 4200.50),
    ('Cadeira Gamer RGB', 'Móveis', 10, 1200.00)

    `);

  console.log("Tabela criada estoque abastecido");

  //Passo 6: Buscar todos os produtos (R -READ)
  // db.all mostre tudo
  const inventario = await db.all("SELECT * FROM produtos"); //all (Tudo)
  console.log(inventario);

  // Passo 7:

  const produtoEspecifico = await db.all(`
    SELECT preco FROM produtos WHERE id = 2
  `);

  console.log(produtoEspecifico);

  //Atualizar informações ( U - Update)

  await db.run(`
  UPDATE produtos   --Atualize a tabela produtos
  SET preco = 4500.00  --Definindo que o notebook vai ser 4500.00
  WHERE id = 2  --CUIDADOOO!!! Sem o WHERE vai atualizar TODOS os Preços
  `);
  console.log("Preço do notebook atualizado com sucesso!");

  //Consultando novamente se a alteração realmente aconteceu.

  const produtoAtualizado = await db.get(`
  SELECT * FROM produtos WHERE id = 2
  `);
  console.table(produtoAtualizado);

  //Atualizando múltiplos campos.

  await db.run(`
    UPDATE produtos 
    SET preco = 5100.23,
    quantidade = 30
    WHERE id = 2



    `);

  //Remover um produto (D - Deletar)

  await db.run(`
      DELETE FROM produtos
      WHERE id = 3
      `);

  await db.exec(`
    INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES
    ("mouse", "Informática", 10, 40.00)
    `);
};
criarBanco();
