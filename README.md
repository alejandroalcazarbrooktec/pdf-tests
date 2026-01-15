# PDF Tests - Proyecto de Generación de Documentos

Este repositorio contiene las **Pruebas de Concepto (POC)** y la lógica base para el proyecto de generación y rellenado de PDFs. El objetivo es validar el stack tecnológico (`pdf-lib`, `puppeteer`) propuesto en el documento de análisis funcional.

> [!TIP]
> 🚀 **Guía de Ejecución Rápida**: 
> Consulta el fichero **[Guía de Ejemplos (examples.md)](examples.md)** para ver la lista de comandos disponibles, cómo ejecutar cada prueba y los resultados esperados.

## 📦 Instalación

Antes de explorar los scripts, asegúrate de instalar las dependencias del proyecto:

```bash
npm install
```

> [!NOTE]
> El servidor HTTP descrito en el análisis (`POST /api/pdf/fill`) **no está implementado** todavía (el archivo `index.js` está vacío). Los scripts actuales son herramientas independientes de línea de comandos.

---

## 📂 Archivos Clave del Proyecto

A continuación se detallan los ficheros que implementan la lógica core descrita en la documentación funcional:

### 1. Relleno de Documentos (Core)
Scripts para la manipulación de PDFs existentes ("Relleno programático").

- **[fillPDF.js](file:///Users/aalcazar/Brooktec/brooktec-projects/pdf-tests/fillPDF.js)**: 
  - **Función**: Carga un PDF plantilla (`input.pdf`) y rellena campos de texto.
  - **Uso**: Implementación referencia para el futuro endpoint `/api/pdf/fill`.

- **[listPDFFields.js](file:///Users/aalcazar/Brooktec/brooktec-projects/pdf-tests/listPDFFields.js)**:
  - **Función**: Introspección de PDFs. Lista nombres y tipos de campos de cualquier formulario PDF.
  - **Uso**: Herramienta indispensable para identificar las "keys" de nuevas plantillas PDF proporcionadas por diseño.

### 2. Generación de Plantillas (Estrategias Alternativas)
POCs para la creación de los PDFs base (formularios vacíos).

- **[htmlToPDF.js](file:///Users/aalcazar/Brooktec/brooktec-projects/pdf-tests/htmlToPDF.js)**:
  - **Función**: Renderiza HTML a PDF con `puppeteer` y extrae un mapa de coordenadas (`coordinates.json`) de los inputs.
  
- **[htmlMiddleware.js](file:///Users/aalcazar/Brooktec/brooktec-projects/pdf-tests/htmlMiddleware.js)**:
  - **Función**: Usa las coordenadas del paso anterior para superponer campos de formulario reales de `pdf-lib` sobre el PDF visual.

- **[mix.js](file:///Users/aalcazar/Brooktec/brooktec-projects/pdf-tests/mix.js)**:
  - **Función**: Generación de PDF 100% programática desde una definición JSON (`mypdf.json`).

### 3. Utilidades
- **[pdflib.js](file:///Users/aalcazar/Brooktec/brooktec-projects/pdf-tests/pdflib.js)**: Script minimalista de creación de PDF desde cero.
- **`input.pdf`, `form.pdf`, etc.**: Archivos de prueba y fixtures.

---

## 📝 Resumen para la Transferencia

Para continuar con el desarrollo del Microservicio Backend:

1.  **Reutilizar `fillPDF.js`**: Extraer su lógica para crear los controladores de Express.
2.  **Integrar Herramientas**: Usar `listPDFFields.js` como script de utilidad en el pipeline de CI/CD o administración para validar plantillas.
3.  **Definir Estrategia de Plantillas**: Elegir entre plantillas estáticas (Adobe Acrobat) o dinámicas (`htmlToPDF`), basándose en los resultados de estas pruebas.
