# Guía de Ejecución de Pruebas (Examples)

Este documento detalla cómo ejecutar cada uno de los scripts de prueba del proyecto, sus prerrequisitos y qué resultados esperar.

> [!IMPORTANT]
> Asegúrate de haber instalado las dependencias antes de empezar:
> ```bash
> npm install
> ```

## 1. Generación desde HTML (Flujo Recomendado)

Este flujo simula la creación de una plantilla PDF a partir de HTML y su posterior conversión a un formulario rellenable.

### Paso 1: Generar PDF Base y Coordenadas
Genera el visual del PDF (`input.pdf`) y extrae la posición de los inputs HTML a un JSON.

* **Script:** `htmlToPDF.js`
* **Comando:**
  ```bash
  node htmlToPDF.js
  ```
* **Inputs requeridos:** 
  - [template.html](file:///Users/aalcazar/Brooktec/brooktec-projects/pdf-tests/template.html) (La plantilla HTML visual)
* **Outputs generados:**
  - `input.pdf`: El PDF visual (sin campos interactivos aún).
  - `coordinates.json`: Archivo con las coordenadas X/Y de cada input detectado.
* **Consola esperada:** `PDF and coordinates.json generated successfully.`

> [!NOTE]
> Existe una versión alternativa llamada `middlewareTweaked.js` que aplica factores de corrección manuales a las coordenadas Y. Se usa igual: `node middlewareTweaked.js`.

### Paso 2: Convertir en Formulario Interactivo
Toma el PDF visual y le "pega" campos de formulario reales usando las coordenadas extraídas.

* **Script:** `htmlMiddleware.js`
* **Comando:**
  ```bash
  node htmlMiddleware.js
  ```
* **Inputs requeridos:** 
  - `input.pdf` (Generado en el paso anterior)
  - `coordinates.json` (Generado en el paso anterior)
* **Outputs generados:**
  - `output.pdf`: El PDF final con campos de formulario editables superpuestos.
* **Consola esperada:** `PDF successfully updated and saved as output.pdf`

---

## 2. Relleno de Datos en PDF Existente

Prueba la capacidad de abrir un PDF que ya tiene formulario y rellenarlo con datos (lógica del endpoint `POST /api/pdf/fill`).

* **Script:** `fillPDF.js`
* **Comando:**
  ```bash
  node fillPDF.js
  ```
* **Inputs requeridos:** 
  - `input.pdf` (Debe existir y tener los campos `input_1`, `input_2`, etc. Puedes usar el generado en la sección anterior).
* **Outputs generados:**
  - `output.pdf`: El PDF con los datos rellenos ("Hello" en los campos de texto).
* **Consola esperada:** `PDF fields filled successfully!`

---

## 3. Introspección y Edición Aleatoria

Escanea un PDF para descubrir sus campos (nombres internos y tipos) y genera una copia con datos aleatorios. Útil para debuggear plantillas nuevas.

* **Script:** `listPDFFields.js`
* **Comando:**
  ```bash
  node listPDFFields.js
  ```
* **Inputs requeridos:** 
  - `editableOutput.pdf` (Debe existir en la raíz como fixture).
* **Outputs generados:**
  - `editableOutput2.pdf`: Copia del original con valores aleatorios en sus campos.
* **Consola esperada:** 
  - Una lista detallada de campos (e.g. `- Name: input_1, Type: PDFTextField...`).
  - `PDF saved with random edits to: editableOutput2.pdf`

---

## 4. Generación Programática (JSON a PDF)

Genera un PDF maquetando el contenido enteramente desde un JSON, sin usar HTML ni plantillas previas.

* **Script:** `mix.js`
* **Comando:**
  ```bash
  node mix.js
  ```
* **Inputs requeridos:** 
  - `mypdf.json` (Definición de la estructura del documento).
* **Outputs generados:**
  - `output.pdf`: PDF generado dinámicamente.
* **Consola esperada:** `PDF created: output.pdf`

---

## 5. Generación Básica (Hello World)

Prueba minimalista de creación de un PDF con campos.

* **Script:** `pdflib.js`
* **Comando:**
  ```bash
  node pdflib.js
  ```
* **Inputs requeridos:** Ninguno.
* **Outputs generados:**
  - `form_with_labels.pdf`
* **Consola esperada:** `PDF with labeled form fields created.`
