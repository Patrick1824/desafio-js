// A classe está correta. Por convenção, nomes de classes começam com letra maiúscula.
class Contato {
        constructor(nome, sobrenome, email, cpf, telefone, tipoContato) {
            this.nome = nome;
            this.sobrenome = sobrenome;
            this.email = email;
            this.cpf = cpf;
            this.telefone = telefone;
            this.tipoContato = tipoContato;
        }
    }
    
    // A função precisa receber o 'event' para impedir o recarregamento da página.
    function Post(event) {
        // 1. Impede o comportamento padrão do formulário.
        event.preventDefault(); 
        
        // Pega o formulário que disparou o evento.
        const form = event.target;
    
        // A criação do objeto 'data' está correta.
       let data = new Contato(
            form.elements.namedItem("nome").value,
            form.elements.namedItem("sobrenome").value, 
            form.elements.namedItem("email").value, 
            form.elements.namedItem("cpf").value, 
            form.elements.namedItem("telefone").value, 
            form.elements.namedItem("contato").value
         );
    
        // 2. A lógica de log, alerta e reset foi movida para DENTRO da função.
        console.log("Dados capturados:", data);

        alert('Obrigado, ' + data.nome + '! Seus dados foram encaminhados com sucesso.');
        
        form.reset();
    }
    
    // O código para os efeitos visuais deve estar todo dentro do window.onload.
    window.onload = function() {
        const btnEnviar = document.getElementById('btn-enviar');
    
        // Listener para o mouse entrando no botão (estava correto).
        btnEnviar.addEventListener('mouseover', function() {
            btnEnviar.style.transform = 'scale(1.05)';
            btnEnviar.style.backgroundColor = '#00194E';
            btnEnviar.style.cursor = 'pointer';
         });
    
        // 3. O listener para o mouse saindo foi movido para DENTRO e o nome da variável foi corrigido.
        btnEnviar.addEventListener('mouseout', function() {
            btnEnviar.style.transform = 'scale(1)';
            btnEnviar.style.backgroundColor = '';
        });
    };