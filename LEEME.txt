# XpoSTEM V3.1 — instalación
Conservar el mismo repositorio GitHub Pages y el Google Sites ya publicado:
https://sites.google.com/pucp.edu.pe/roberto-munoz-xpostem-2026/inicio

Opción recomendada: descargar XpoSTEM_V3_1_Actualizacion_Incremental.zip, descomprimir en una carpeta temporal y copiar TODO su contenido (incluidas subcarpetas) sobre la raíz del repositorio V3. Confirmar el reemplazo de los archivos existentes; no crear otra carpeta dentro del repositorio. No hay archivos que deban retirarse para instalar esta revisión. El ZIP incremental requiere la V3 original.

Opción alternativa: XpoSTEM_V3_1_GitHubPages.zip contiene la publicación completa. No subir el ZIP como archivo; subir su contenido. No subir el proyecto editable.

Confirmar un commit en main, esperar el despliegue habitual de GitHub Pages y comprobar el QR en incógnito. La URL de Google Sites no cambia.

Consulta local: descomprimir el paquete público; desde la carpeta que contiene index.html, ejecutar python3 -m http.server 8000 y abrir http://localhost:8000/ . También es posible abrir los HTML localmente en un navegador que permita los recursos locales.

Fuentes: ejecutar python3 tools/build.py y python3 tools/documents.py desde el proyecto editable (este último requiere WeasyPrint); python3 tools/check.py comprueba enlaces. Las ilustraciones vectoriales y el recorrido audiovisual ya están incluidos.

Alcance: se conservan las rutas de V3, las micrografías y los ocho ejemplos interactivos. Se incorporan un atlas seleccionable de cinco magnitudes, una animación analítica de dos fuentes en un plano, vistas parciales históricas de geometría 2D/3D, una captura amplia de kymoFLARE y un recorrido editorial de esa captura. No se incluyen geometrías completas dimensionales, curvas de combustión, configuraciones operativas ni una reproducción continua del ensayo energético. Las referencias de formación de gotas siguen sin confirmarse. Los PDF son material complementario.
