//INSERIR

const formIncluir = document.getElementById('form-incluir'); 
const formAlterar = document.getElementById('form-alterar');
const formExcluir = document.getElementById('form-excluir');
const formConsultar = document.getElementById('form-consultar');
const btnLimparConsulta = document.getElementById('btn-limpar-consulta');

const tabelaCorpo = document.querySelector('.caixa-tabela tbody'); 
const LOCAL_STORAGE_KEY = 'dadosTabelaCRUD';



function salvarDados() {
    const dados = [];
    const linhas = tabelaCorpo.querySelectorAll('tr');

    linhas.forEach(linha => {
        
        if (linha.cells.length > 1) { 
            dados.push({
                nome: linha.cells[0].textContent.trim(),
                idade: linha.cells[1].textContent.trim()
            });
        }
    });

    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dados));
}


function carregarDados() {
    const dadosSalvos = localStorage.getItem(LOCAL_STORAGE_KEY);

   
    if (dadosSalvos) {
        try {
            const dados = JSON.parse(dadosSalvos);
            
            
            tabelaCorpo.innerHTML = ''; 

            dados.forEach(dado => {
                const novaLinha = document.createElement('tr');
                
                const celulaNome = document.createElement('td');
                celulaNome.textContent = dado.nome;

                const celulaIdade = document.createElement('td');
                celulaIdade.textContent = dado.idade;
                
                novaLinha.appendChild(celulaNome);
                novaLinha.appendChild(celulaIdade);
                tabelaCorpo.appendChild(novaLinha);
            });
        } catch (e) {
            console.error("Erro ao carregar dados do localStorage:", e);
        }
    } else {
        
        salvarDados(); 
    }
}


document.addEventListener('DOMContentLoaded', carregarDados);


//INCLUIR


formIncluir.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome-incluir').value.trim(); 
    const idade = document.getElementById('idade-incluir').value.trim(); 

    if (nome === '' || idade === '') {
        alert('Por favor, preencha todos os campos!');
        return; 
    }

    const novaLinha = document.createElement('tr');
    
    const celulaNome = document.createElement('td');
    celulaNome.textContent = nome;

    const celulaIdade = document.createElement('td');
    celulaIdade.textContent = idade;

    novaLinha.appendChild(celulaNome);
    novaLinha.appendChild(celulaIdade);
    tabelaCorpo.appendChild(novaLinha);

    
    salvarDados(); 

    formIncluir.reset(); 
});



//ALTERAR

formAlterar.addEventListener('submit', function(event) {
    event.preventDefault();

    const nomeChave = document.getElementById('nome-chave').value.trim();
    const novoNome = document.getElementById('novo-nome').value.trim();
    const novaIdade = document.getElementById('nova-idade').value.trim();

    if (nomeChave === '' || (novoNome === '' && novaIdade === '')) {
        alert('Por favor, preencha o "Nome a Alterar" e pelo menos um dos novos campos.');
        return;
    }

    let encontrado = false;
    const linhas = tabelaCorpo.querySelectorAll('tr');

    linhas.forEach(linha => {
        const celulaNome = linha.cells[0]; 

        if (celulaNome && celulaNome.textContent.trim() === nomeChave) {
            encontrado = true;
            
            if (novoNome !== '') {
                celulaNome.textContent = novoNome; 
            }
            if (novaIdade !== '') {
                linha.cells[1].textContent = novaIdade; 
            }
            return; 
        }
    });

    if (encontrado) {
        
        salvarDados();
        alert(`Registro de '${nomeChave}' alterado com sucesso!`);
    } else {
        alert(`Erro: Nome '${nomeChave}' não encontrado na tabela.`);
    }

    formAlterar.reset();
});



// EXCLUIR


formExcluir.addEventListener('submit', function(event) {
    event.preventDefault();

    const nomeExcluir = document.getElementById('nome-excluir').value.trim();

    if (nomeExcluir === '') {
        alert('Por favor, digite o Nome que deseja excluir.');
        return;
    }

    let encontrado = false;
    const linhas = tabelaCorpo.querySelectorAll('tr'); 

    for (let i = 0; i < linhas.length; i++) {
        const linha = linhas[i];
        const celulaNome = linha.cells[0]; 

        if (celulaNome && celulaNome.textContent.trim() === nomeExcluir) {
            encontrado = true;
            linha.remove(); 
           
            salvarDados(); 
            break; 
        }
    }

    if (encontrado) {
        alert(`Registro de '${nomeExcluir}' excluído com sucesso!`);
    } else {
        alert(`Erro: Nome '${nomeExcluir}' não encontrado na tabela.`);
    }

    formExcluir.reset();
});



// CONSULTA 

function removerDestaques() {
    const linhasDestacadas = tabelaCorpo.querySelectorAll('.destaque');
    linhasDestacadas.forEach(linha => {
        linha.classList.remove('destaque');
    });
}

formConsultar.addEventListener('submit', function(event) {
    event.preventDefault();

    const nomeConsultar = document.getElementById('nome-consultar').value.trim();

    removerDestaques();

    if (nomeConsultar === '') {
        alert('Por favor, digite o Nome que deseja consultar.');
        return;
    }

    let encontrado = false;
    const linhas = tabelaCorpo.querySelectorAll('tr');

    linhas.forEach(linha => {
        const celulaNome = linha.cells[0]; 

        if (celulaNome && celulaNome.textContent.trim().toLowerCase() === nomeConsultar.toLowerCase()) {
            encontrado = true;
            linha.classList.add('destaque'); 
        }
    });

    if (encontrado) {
        alert(`Registro(s) para '${nomeConsultar}' encontrado(s) e destacado(s).`);
    } else {
        alert(`Nome '${nomeConsultar}' não encontrado na tabela.`);
    }
});

btnLimparConsulta.addEventListener('click', function() {
    removerDestaques();
    document.getElementById('nome-consultar').value = '';
});