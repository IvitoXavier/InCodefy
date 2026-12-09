const senha = document.getElementById('senha');
const olho = document.getElementById('olhoSenha');

olho.addEventListener('click', function() {

    if (senha.type === 'password') {
        senha.type = 'text';
        olho.classList.remove('bi-eye');
        olho.classList.add('bi-eye-slash');
    } else {
        senha.type = 'password';
        olho.classList.remove('bi-eye-slash');
        olho.classList.add('bi-eye');
    }

});