const { useState } = React;

function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [fullName, setFullName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    // Handle Login
    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Mohon isi semua field!');
            return;
        }

        if (!email.includes('@')) {
            setError('Format email tidak valid!');
            return;
        }

        alert(`Selamat datang, ${email}!\n\nAnda berhasil login.`);
        setEmail('');
        setPassword('');
    };

    // Handle Signup
    const handleSignup = (e) => {
        e.preventDefault();
        setError('');

        if (!fullName || !email || !password || !confirmPassword) {
            setError('Mohon isi semua field!');
            return;
        }

        if (!email.includes('@')) {
            setError('Format email tidak valid!');
            return;
        }

        if (password !== confirmPassword) {
            setError('Password tidak cocok!');
            return;
        }

        if (password.length < 6) {
            setError('Password minimal 6 karakter!');
            return;
        }

        alert(`Akun atas nama ${fullName} berhasil dibuat!\n\nSilakan login dengan email: ${email}`);
        setFullName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setIsLogin(true);
    };

    return (
        <div className="container">
            <div className="login-box">
                <h1>{isLogin ? 'Login' : 'Daftar Baru'}</h1>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={isLogin ? handleLogin : handleSignup}>
                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="fullName">Nama Lengkap:</label>
                            <input
                                type="text"
                                id="fullName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Masukkan nama lengkap Anda"
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Masukkan email Anda"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Masukkan password Anda"
                        />
                    </div>

                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Konfirmasi Password:</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Konfirmasi password Anda"
                            />
                        </div>
                    )}

                    <div className="button-group">
                        <button type="submit" className="btn btn-login">
                            {isLogin ? 'Masuk' : 'Daftar'}
                        </button>
                        <button
                            type="button"
                            className="btn btn-signup"
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                                setEmail('');
                                setPassword('');
                                setFullName('');
                                setConfirmPassword('');
                            }}
                        >
                            {isLogin ? 'Daftar Baru' : 'Kembali ke Login'}
                        </button>
                    </div>
                </form>

                {isLogin && (
                    <div className="footer">
                        <p>Lupa password? <a href="#forgot-password">Klik di sini</a></p>
                    </div>
                )}
            </div>
        </div>
    );
}

// Render aplikasi
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<LoginForm />);
