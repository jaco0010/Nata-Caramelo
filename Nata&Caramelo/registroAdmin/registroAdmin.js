document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('adminForm');
	const message = document.getElementById('message');
	const cancelBtn = document.getElementById('cancelBtn');

	function showMessage(text, type = 'success') {
		message.textContent = text;
		message.className = 'form-message ' + (type === 'error' ? 'error' : 'success');
	}

	function clearMessage() {
		message.textContent = '';
		message.className = 'form-message';
	}

	cancelBtn.addEventListener('click', () => {
		form.reset();
		clearMessage();
	});

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		clearMessage();

		const name = form.name.value.trim();
		const email = form.email.value.trim().toLowerCase();
		const phone = form.phone.value.trim();
		const role = form.role.value;
		const password = form.password.value;
		const confirmPassword = form.confirmPassword.value;

		if (!name || !email || !password || !confirmPassword) {
			showMessage('Por favor completa los campos requeridos.', 'error');
			return;
		}

		if (password.length < 6) {
			showMessage('La contraseña debe tener al menos 6 caracteres.', 'error');
			return;
		}

		if (password !== confirmPassword) {
			showMessage('Las contraseñas no coinciden.', 'error');
			return;
		}

		
		try {
			const key = 'natacaramelo_admins';
			const existing = JSON.parse(localStorage.getItem(key) || '[]');

			
			if (existing.some(a => a.email === email)) {
				showMessage('Ya existe un administrador con ese correo.', 'error');
				return;
			}

			const admin = {
				id: Date.now(),
				name,
				email,
				phone,
				role,
				password 
			};

			existing.push(admin);
			localStorage.setItem(key, JSON.stringify(existing));

			showMessage('Administrador registrado correctamente. Redirigiendo...', 'success');
			form.reset();

			setTimeout(() => {
				
				try { window.location.href = '../admin/admin.html'; } catch (err) { /* noop */ }
			}, 1200);

		} catch (err) {
			console.error(err);
			showMessage('Error guardando el administrador.', 'error');
		}
	});
});
