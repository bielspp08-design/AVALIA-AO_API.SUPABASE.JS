const SUPABASE_URL = 'https://ktuhgwmlryhorkatgnvr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_zXbYlbLeFaKvgltSEboxZw_iBYnuDHW';
const URL = `${SUPABASE_URL}/rest/v1/produtos`;
const HEADERS = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json'
};

async function adicionarProduto(nome, categoria, quantidade, preco) {

    if (preco <= 0) {
      console.log("Preço inválido!");
      return;
    }
  
    const res = await fetch(URL, {
      method: 'POST',
      headers: { ...HEADERS, Prefer: 'return=representation' },
      body: JSON.stringify({ nome, categoria, quantidade, preco})
    });
  
    const data = await res.json();
    console.log("Produto criado:", data);
  }

  async function listarProdutos() {
    const res = await fetch(`${URL}?select=*`, {
      headers: HEADERS
    });
  
    const data = await res.json();
    console.log("Produtos:", data);
    return data;
  }

  async function atualizarQuantidade(id, novaQtd) {
    const res = await fetch(`${URL}?id=eq.${id}`, {
      method: 'PATCH',
      headers: { ...HEADERS, Prefer: 'return=representation' },
      body: JSON.stringify({ quantidade: novaQtd })
    });
  
    const data = await res.json();
    console.log("Atualizado:", data);
  }

  async function deletarProduto(id) {
    await fetch(`${URL}?id=eq.${id}`, {
      method: 'DELETE',
      headers: HEADERS
    });
  
    console.log("Produto deletado:", id);
  }

  async function estoqueBaixo() {
    const res = await fetch(`${URL}?quantidade=lt.5&select=*`, {
      headers: HEADERS
    });
  
    const data = await res.json();
    console.log("Estoque baixo:", data);
  }

  async function calcularPatrimonio() {
    const produtos = await listarProdutos();
  
    let total = 0;
  
    for (let i = 0; i < produtos.length; i++) {
      total += produtos[i].quantidade * produtos[i].preco;
    }
  
    console.log("Patrimônio total: R$", total);
  }

  async function teste() {

    await adicionarProduto("Teclado", "Eletrônicos", 10, 300);
    await adicionarProduto("Gabinete", "Eletrônicos", 3, 250);
  
    const produtos = await listarProdutos();
  
    const mouse = produtos.find(p => p.nome === "Mouse");
  
    if (mouse) {

      await atualizarQuantidade(mouse.id, mouse.quantidade - 1);
    }
  
    await estoqueBaixo();
    await calcularPatrimonio();
  }
  
  teste();

  async function buscarPorCategoria(categoria) {
    const res = await fetch(
      `${URL}?categoria=eq.${categoria}&order=preco.desc&select=*`,
      { headers: HEADERS }
    );
  
    const data = await res.json();
    console.log("Produtos filtrados:", data);
  }