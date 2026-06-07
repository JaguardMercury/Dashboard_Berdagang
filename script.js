// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Validasi sederhana
    if (email && password) {
        console.log('Login attempt:', { email, password });
        alert(`Selamat datang, ${email}!\n\nAnda berhasil login.`);
        
        // Kosongkan form
        this.reset();
    } else {
        alert('Mohon isi semua field!');
    }
});

// Fungsi untuk navigasi ke halaman daftar
function goToSignup() {
    alert('Anda akan diarahkan ke halaman daftar baru.');
    // Uncomment baris di bawah jika sudah membuat halaman signup
    // window.location.href = 'signup.html';
}
