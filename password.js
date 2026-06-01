function validatePassword(password) {
    const errors = [];

    if (password.length < 8) {
        errors.push('Debe tener al menos 8 caracteres');
    }

    if (!/[A-Z]/.test(password)) {
        errors.push('Debe contener al menos una mayúscula');
    }

    if (!/[0-9]/.test(password)) {
        errors.push('Debe contener al menos un número');
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

module.exports = { validatePassword };
