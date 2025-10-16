document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('password-input');
    const passwordActionButton = document.getElementById('password-action-button');
    const passwordScreen = document.getElementById('password-screen');
    const documentScreen = document.getElementById('document-screen');
    const passwordMessage = document.getElementById('password-message');
    const errorText = document.getElementById('error-text');

    const STORAGE_KEY = 'm-dokument-password'; // Klucz do przechowywania hasła

    // Sprawdza, czy hasło jest już ustawione
    let storedPassword = localStorage.getItem(STORAGE_KEY);

    const updateScreen = () => {
        storedPassword = localStorage.getItem(STORAGE_KEY);
        
        if (storedPassword) {
            // Hasło USTAWIONE
            passwordMessage.textContent = 'Wpisz swoje hasło, aby odblokować dokument.';
            passwordActionButton.textContent = 'Odblokuj';
        } else {
            // Hasło NIE JEST ustawione (pierwsze uruchomienie)
            passwordMessage.textContent = 'Ustaw hasło dostępu do dokumentu.';
            passwordActionButton.textContent = 'Utwórz hasło';
        }
    };

    const login = () => {
        const input = passwordInput.value.trim();
        errorText.textContent = ''; // Czyści błąd
        
        if (storedPassword) {
            // PRÓBA LOGOWANIA
            if (input === storedPassword) {
                // Sukces
                passwordScreen.classList.add('hidden');
                documentScreen.classList.remove('hidden');
                passwordInput.value = ''; // Czyści input
            } else {
                // Błąd
                errorText.textContent = 'Nieprawidłowe hasło.';
            }
        } else {
            // USTAWIENIE NOWEGO HASŁA
            if (input.length >= 4) { // Ustaw minimalną długość hasła
                localStorage.setItem(STORAGE_KEY, input);
                passwordScreen.classList.add('hidden');
                documentScreen.classList.remove('hidden');
                passwordInput.value = '';
            } else {
                errorText.textContent = 'Hasło musi mieć co najmniej 4 znaki.';
            }
        }
    };

    const logout = () => {
        documentScreen.classList.add('hidden');
        passwordScreen.classList.remove('hidden');
        updateScreen(); // Odświeża ekran po wylogowaniu
    };

    // Obsługa kliknięcia głównego przycisku
    passwordActionButton.addEventListener('click', login);
    
    // Obsługa Entera w polu hasła
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            login();
        }
    });

    // Wystawia funkcję logout do użycia w HTML (do przycisku "Wróć")
    window.logout = logout; 

    // Inicjalizacja ekranu
    updateScreen();

    // Jeśli hasło nie jest ustawione, pokazujemy ekran ustawiania.
    if (!storedPassword) {
        documentScreen.classList.add('hidden');
        passwordScreen.classList.remove('hidden');
    }
});