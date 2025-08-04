document.addEventListener('DOMContentLoaded', function() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordField = document.getElementById('password');

    togglePassword.addEventListener('click', function() {
        const isPassHidden = passwordField.type === 'password';
        passwordField.type = isPassHidden ? 'text' : 'password';

        this.classList.toggle("active", isPassHidden);
    });
});

// Aquí puedes agregar cualquier comportamiento dinámico si es necesario
// Ejemplo: Cambiar las iniciales con el nombre del usuario al iniciar sesión
document.addEventListener('DOMContentLoaded', () => {
    // Cambiar las iniciales del usuario (esto depende de tu lógica backend)
    const userInitials = 'DN'; // Suponiendo que 'DN' son las iniciales del usuario
    document.getElementById('user-initials').textContent = userInitials;
});