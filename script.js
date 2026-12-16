document.addEventListener('DOMContentLoaded',()=>{
    const paciente = document.querySelector('.op_paciente');
    const psicologo = document.querySelector('.op_psicologo');
    const fundo = document.querySelector('.seletor_fundo');

    console.log(paciente);
    console.log(psicologo);
    console.log(fundo);

    paciente.addEventListener('click',()=>{
        fundo.style.transform = 'translateX(0)';
    });

    psicologo.addEventListener('click',()=>{
        fundo.style.transform = 'translateX(100%)';
    });

    const senha = document.querySelector('#senha');
    const olho = document.querySelector('.mostrar_senha');

    olho.addEventListener('click',()=>{
        if(senha.type==='password') {
            senha.type = 'text';
            olho.innerHTML = '<i class="bi bi-eye-slash"></i>';
        } else {
            senha.type = 'password';
            olho.innerHTML = '<i class="bi bi-eye"></i>';
        }
    });
});


