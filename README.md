# Implementación de Modelos de Inteligencia Artificial para la Detección Temprana y Predicción de Riesgo de Diabetes
[Documentación](#documentación) · [Código del sistema](#código-del-sistema) · [Ejecución y pruebas](#ejecución-y-pruebas)

## Documentación
Prototipo universitario de clasificación binaria con regresión logística. [Base Pima](https://github.com/jbrownlee/Datasets/blob/master/pima-indians-diabetes.data.csv). Muestra de 768 mujeres pima de 21 años o más. Se conservan los 768 registros y se separan 537 para entrenamiento y 231 para prueba con estratificación y semilla 42. Una clase positiva indica una predicción del modelo para la etiqueta del dataset. El sistema tiene alcance académico.

## Código del sistema
- [entrenar.py](entrenar.py) reproduce la división, la imputación de cinco variables por mediana, la estandarización, la regresión ponderada y la exportación.
- [modelo.json](modelo.json) contiene los parámetros estimados, la evaluación y las referencias de prueba.
- [clasificar.js](clasificar.js) calcula la puntuación. [app.js](app.js) controla la navegación, las entradas y las pruebas. [index.html](index.html) contiene la interfaz.

## Ejecución y pruebas
Con Python instalado, abre una terminal en la carpeta de index.html y ejecuta `python -m http.server 8000`. Abre http://localhost:8000, elige Ejecución y pruebas y pulsa Ejecutar pruebas. También puedes cargar un ejemplo y clasificarlo. Las referencias A y B son 0,8000 y 0,0560 (redondeo a cuatro decimales). Para reentrenar, ejecuta `python -m pip install numpy scikit-learn==1.8.0` y después `python entrenar.py` con acceso a internet.

## Publicación en GitHub Pages
Crea un repositorio público propio, descomprime el ZIP y sube los archivos directamente a la raíz de main. Abre Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save. Cuando termine el despliegue, copia el enlace que muestra Pages y verifica la clasificación desde una ventana privada. Incluye en la entrega el enlace del repositorio y el enlace de Pages.
