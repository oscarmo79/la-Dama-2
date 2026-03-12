                             // logica de carga noticia dede json
const cargarNoticias = async () => {
    const container = document.getElementById('news-container');
    
    const DATA_SOURCE = 'data/noticias.json'; 

    try {
        const response = await fetch(DATA_SOURCE);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se encontró el archivo en /data/`);
        }

        const data = await response.json();
        
                                  // Limpieza de mensaje "Cargando..."
        container.innerHTML = '';

        data.articles.forEach(item => {
            const article = document.createElement('article');
            article.className = 'card';
            article.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <a href="${item.url}" class="btn-link">Leer más</a>
            `;
            container.appendChild(article);
        });

    } catch (error) {
        console.error("Error en la carga:", error);
        container.innerHTML = `<p style="color:red;">Error: Asegúrate de que el archivo esté en data/noticias.json</p>`;
    }
};

document.addEventListener('DOMContentLoaded', cargarNoticias);