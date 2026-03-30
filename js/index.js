document.addEventListener('DOMContentLoaded', () => {
		// Light/Dark mode toggle
		const themeButton = document.getElementById('toggle-theme');
		const themeIcon = document.getElementById('theme-icon');
		const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		let theme = localStorage.getItem('theme');

		function setTheme(mode) {
			if (mode === 'light') {
				document.body.classList.add('light-mode');
				themeIcon.textContent = '☀️';
			} else {
				document.body.classList.remove('light-mode');
				themeIcon.textContent = '🌙';
			}
		}

		if (!theme) {
			theme = prefersDark ? 'dark' : 'light';
		}
		setTheme(theme);

		if (themeButton) {
			themeButton.addEventListener('click', () => {
				theme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
				setTheme(theme);
				localStorage.setItem('theme', theme);
			});
		}
	const perfilLinks = document.querySelectorAll('.perfil');

	perfilLinks.forEach(link => {
		link.addEventListener('click', (event) => {
			// Encontrar o elemento de nome e a imagem dentro do perfil clicado
			const item = link.closest('.item-perfil');
			if (!item) return;

			const nomeEl = item.querySelector('.nome-perfil');
			const imgEl = item.querySelector('img');

			const nome = nomeEl ? nomeEl.textContent.trim() : '';
			let imgSrc = imgEl ? imgEl.getAttribute('src') : '';

			// Ajusta caminho relativo para que funcione a partir de catalogo/catalogo.html
			// Se for um caminho relativo como "assets/1.webp", prefixa "../" para apontar ao root
			if (imgSrc && !imgSrc.startsWith('http') && !imgSrc.startsWith('/') && !imgSrc.startsWith('..')) {
				imgSrc = '../' + imgSrc;
			}

			try {
				localStorage.setItem('perfilAtivoNome', nome);
				localStorage.setItem('perfilAtivoImagem', imgSrc);
			} catch (e) {
				// Silenciar erros de localStorage (ex: modo privado)
				console.warn('Não foi possível salvar o perfil ativo no localStorage', e);
			}

			// Deixar o link navegar normalmente para catalogo.html
		});
	});
});
