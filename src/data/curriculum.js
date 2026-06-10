// =====================================================================
// CURRICULUM DATA
// YouTube ID = parte después de v= en la URL: youtube.com/watch?v=ID
// Para PDFs: colocar archivo en /public/pdfs/ y activar hasPdf: true
// =====================================================================

export const subjects = [
  {
    id: 'algebra',
    name: 'Álgebra y Geometría Analítica',
    shortName: 'AGA',
    icon: '📐',
    color: '#0891b2',
    units: [

      // ── UNIDAD 1 ─────────────────────────────────────────────────────
      {
        id: 'aga-u01',
        name: 'Unidad 1 y 8: Vectores Libres en R² y R³',
        lessons: [
          { id: 'aga-u01-pdf1', type: 'pdf', title: 'Práctico – Vectores libres en R² y R³', pdfPath: '/pdfs/algebra/001_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u01-pdf2', type: 'pdf', title: 'Teórico – Vectores libres en R² y R³', pdfPath: '/pdfs/algebra/001_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u01-v01', type: 'video', title: 'Vectores – Introducción, módulo, punto inicial y final', youtubeId: '4ffkcJRgWvY', duration: '' },
          { id: 'aga-u01-v02', type: 'video', title: 'Suma y resta de vectores', youtubeId: '_tt_8KaFbAY', duration: '' },
          { id: 'aga-u01-v03', type: 'video', title: 'Vector unitario', youtubeId: 'i0cokgNDHzA', duration: '' },
          { id: 'aga-u01-v04', type: 'video', title: 'Versores i j k', youtubeId: '3o-RwdFtPRU', duration: '' },
          { id: 'aga-u01-v05', type: 'video', title: 'Multiplicación por un escalar', youtubeId: 'S2lyJgh2JDY', duration: '' },
          { id: 'aga-u01-v06', type: 'video', title: 'Vectores – Ejercicios 1 2 3', youtubeId: 'r3nwujEGhRw', duration: '' },
          { id: 'aga-u01-v07', type: 'video', title: 'Vectores – Ejercicio 4', youtubeId: 'YeRxAtYuv34', duration: '' },
          { id: 'aga-u01-v08', type: 'video', title: 'Producto escalar (punto)', youtubeId: 'MWzMmlbo38s', duration: '' },
          { id: 'aga-u01-v09', type: 'video', title: 'Vectores – Ejercicios 5 6', youtubeId: 'mzvXgoBhVUw', duration: '' },
          { id: 'aga-u01-v10', type: 'video', title: 'Producto vectorial (cruz)', youtubeId: 'Nez6l7ZGQMo', duration: '' },
          { id: 'aga-u01-v11', type: 'video', title: 'Vectores – Ejercicios 7 8 9 10', youtubeId: 'DQWHXhflpDA', duration: '' },
          { id: 'aga-u01-v12', type: 'video', title: 'Producto mixto', youtubeId: 'rOj7KVypj2c', duration: '' },
          { id: 'aga-u01-v13', type: 'video', title: 'Valoración y reseña', youtubeId: 'svzpPkvOrqI', duration: '' },
          { id: 'aga-u01-v14', type: 'video', title: 'Vectores – Ejercicios 11 12', youtubeId: 'G6rVsDV4vns', duration: '' },
          { id: 'aga-u01-v15', type: 'video', title: 'Vectores paralelos o perpendiculares', youtubeId: 'z0YulT44FJk', duration: '' },
          { id: 'aga-u01-v16', type: 'video', title: 'Vectores – Ejercicios 13 14', youtubeId: 'h7eaCItb_Fk', duration: '' },
          { id: 'aga-u01-v17', type: 'video', title: 'Proyección ortogonal', youtubeId: 'qX3wTCa4zec', duration: '' },
          { id: 'aga-u01-v18', type: 'video', title: 'Vectores – Ejercicio 15', youtubeId: 'IipNUfYZO5s', duration: '' },
          { id: 'aga-u01-v19', type: 'video', title: 'Combinación lineal', youtubeId: '2EdaRbSHT3o', duration: '' },
          { id: 'aga-u01-v20', type: 'video', title: 'Vectores – Ejercicios 16 17 18', youtubeId: 'wwFy5aQPghg', duration: '' },
        ]
      },

      // ── UNIDAD 2 ─────────────────────────────────────────────────────
      {
        id: 'aga-u02',
        name: 'Unidad 2: Matrices',
        lessons: [
          { id: 'aga-u02-pdf1', type: 'pdf', title: 'Práctico – Matrices', pdfPath: '/pdfs/algebra/022_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u02-pdf2', type: 'pdf', title: 'Teórico – Matrices', pdfPath: '/pdfs/algebra/022_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u02-v01', type: 'video', title: 'Matrices – Introducción', youtubeId: 'rhnAnytz50g', duration: '' },
          { id: 'aga-u02-v02', type: 'video', title: 'Matrices importantes', youtubeId: 'r_d_pn3ZmcM', duration: '' },
          { id: 'aga-u02-v03', type: 'video', title: 'Suma, resta y multiplicación por un escalar', youtubeId: 'KlyHDeG6Wnw', duration: '' },
          { id: 'aga-u02-v04', type: 'video', title: 'Ejercicio 1 a b', youtubeId: 'hA8-EZWOFk8', duration: '' },
          { id: 'aga-u02-v05', type: 'video', title: 'Ejercicio 2', youtubeId: 'nL9z27vaiow', duration: '' },
          { id: 'aga-u02-v06', type: 'video', title: 'Multiplicación de matrices', youtubeId: 'oupE5kZOwpg', duration: '' },
          { id: 'aga-u02-v07', type: 'video', title: 'Ejercicio 3 a b c', youtubeId: 'Z07uUKXNnvo', duration: '' },
          { id: 'aga-u02-v08', type: 'video', title: 'Matriz escalonada y matriz reducida por filas', youtubeId: '2D0zyAIaimU', duration: '' },
          { id: 'aga-u02-v09', type: 'video', title: 'Operaciones elementales (parte 1)', youtubeId: '20iPNtCCjgQ', duration: '' },
          { id: 'aga-u02-v10', type: 'video', title: 'Operaciones elementales (parte 2)', youtubeId: 'u7YtgplSMlc', duration: '' },
          { id: 'aga-u02-v11', type: 'video', title: 'Valoración y reseña', youtubeId: 'Rp5ZkRnLaRg', duration: '' },
          { id: 'aga-u02-v12', type: 'video', title: 'Pivotar sin 1', youtubeId: 'DVvFXz3C3M0', duration: '' },
          { id: 'aga-u02-v13', type: 'video', title: 'Matrices elementales', youtubeId: 'qKSTnDky1n8', duration: '' },
          { id: 'aga-u02-v14', type: 'video', title: 'Matriz inversa (método de reducción)', youtubeId: 'eW-xZN3jrMc', duration: '' },
          { id: 'aga-u02-v15', type: 'video', title: 'Ejercicio 4 a (parte 1)', youtubeId: '2o4wLmD7lH8', duration: '' },
          { id: 'aga-u02-v16', type: 'video', title: 'Ejercicio 4 a (parte 2)', youtubeId: 's70sW1yEetQ', duration: '' },
          { id: 'aga-u02-v17', type: 'video', title: 'Ejercicio 4 b c', youtubeId: 'IQe_fO01gXg', duration: '' },
          { id: 'aga-u02-v18', type: 'video', title: 'Ejercicio 5 a', youtubeId: 'VT4fRXQbwWk', duration: '' },
          { id: 'aga-u02-v19', type: 'video', title: 'Ejercicio 5 b', youtubeId: 'ivClO_E4Fu8', duration: '' },
        ]
      },

      // ── UNIDAD 3 ─────────────────────────────────────────────────────
      {
        id: 'aga-u03',
        name: 'Unidad 3: Determinantes',
        lessons: [
          { id: 'aga-u03-pdf1', type: 'pdf', title: 'Práctico – Determinantes', pdfPath: '/pdfs/algebra/042_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u03-pdf2', type: 'pdf', title: 'Teórico – Determinantes', pdfPath: '/pdfs/algebra/042_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u03-v01', type: 'video', title: 'Determinantes – Introducción', youtubeId: 'nwrgFPkQqVI', duration: '' },
          { id: 'aga-u03-v02', type: 'video', title: 'Propiedades de los determinantes (parte 1)', youtubeId: 'AxTiRC-8CcQ', duration: '' },
          { id: 'aga-u03-v03', type: 'video', title: 'Propiedades de los determinantes (parte 2)', youtubeId: 'cYBKnW2159I', duration: '' },
          { id: 'aga-u03-v04', type: 'video', title: 'Ejercicios 1 2', youtubeId: 'Zlj7oROOCXA', duration: '' },
          { id: 'aga-u03-v05', type: 'video', title: 'Ejercicio 3 a – Método de cofactores', youtubeId: 'FWEjhygPqys', duration: '' },
          { id: 'aga-u03-v06', type: 'video', title: 'Ejercicio 3 a – Método de Chío', youtubeId: 'WhZQhsy1rXU', duration: '' },
          { id: 'aga-u03-v07', type: 'video', title: 'Ejercicio 3 a – Método de triangulación', youtubeId: 'hLy2eVU7-Cc', duration: '' },
          { id: 'aga-u03-v08', type: 'video', title: 'Matriz inversa por método de cofactores', youtubeId: 'CwzZYUXFi6U', duration: '' },
          { id: 'aga-u03-v09', type: 'video', title: 'Ejercicio 4 a b', youtubeId: '_B5wWdEn_HI', duration: '' },
          { id: 'aga-u03-v10', type: 'video', title: 'Ecuaciones matriciales', youtubeId: 'ZjqbEDf_2f8', duration: '' },
          { id: 'aga-u03-v11', type: 'video', title: 'Ejercicio 5 a b', youtubeId: 'XMhVHw3EfYE', duration: '' },
          { id: 'aga-u03-v12', type: 'video', title: 'Ejercicio 5 c d e', youtubeId: 'Lk-HtphmVGY', duration: '' },
        ]
      },

      // ── UNIDAD 4 ─────────────────────────────────────────────────────
      {
        id: 'aga-u04',
        name: 'Unidad 4: Sistemas de Ecuaciones Lineales',
        lessons: [
          { id: 'aga-u04-pdf1', type: 'pdf', title: 'Práctico – Sistemas de ecuaciones lineales', pdfPath: '/pdfs/algebra/055_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u04-pdf2', type: 'pdf', title: 'Teórico – Sistemas de ecuaciones lineales', pdfPath: '/pdfs/algebra/055_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u04-v01', type: 'video', title: 'Sistemas de ecuaciones lineales – Introducción', youtubeId: 'p4VZ-QdKRgA', duration: '' },
          { id: 'aga-u04-v02', type: 'video', title: 'Sistemas homogéneos y no homogéneos – Matriz principal y ampliada', youtubeId: 'WYds1sdjlDQ', duration: '' },
          { id: 'aga-u04-v03', type: 'video', title: 'Tipos de soluciones', youtubeId: 'flwX48lJcWo', duration: '' },
          { id: 'aga-u04-v04', type: 'video', title: 'Métodos de resolución', youtubeId: 'CMNTgoR3TQA', duration: '' },
          { id: 'aga-u04-v05', type: 'video', title: 'Teorema de Rouché-Frobenius (Sistemas no homogéneos)', youtubeId: 'S6j4jyugoW4', duration: '' },
          { id: 'aga-u04-v06', type: 'video', title: 'Teorema de Rouché-Frobenius (Sistemas homogéneos)', youtubeId: 'peq-lsuSgSM', duration: '' },
          { id: 'aga-u04-v07', type: 'video', title: 'Ejercicio 1 a (Gauss)', youtubeId: 'RIefqFsQQTs', duration: '' },
          { id: 'aga-u04-v08', type: 'video', title: 'Ejercicio 1 a (Gauss-Jordan)', youtubeId: 'UDz4vV55rHA', duration: '' },
          { id: 'aga-u04-v09', type: 'video', title: 'Ejercicio 1 a (Cramer)', youtubeId: 'DbjiR1P4WXY', duration: '' },
          { id: 'aga-u04-v10', type: 'video', title: 'Ejercicio 1 a (Matricial)', youtubeId: 'e6Tv8ZTwBJ0', duration: '' },
          { id: 'aga-u04-v11', type: 'video', title: 'Ejercicio 1 b (Gauss y Gauss-Jordan)', youtubeId: '5tgp_bjtdQs', duration: '' },
          { id: 'aga-u04-v12', type: 'video', title: 'Ejercicio 1 c (Gauss)', youtubeId: 'M8b1AG4fG4U', duration: '' },
          { id: 'aga-u04-v13', type: 'video', title: 'Ejercicio 1 c (Gauss-Jordan)', youtubeId: 'rAHwnvzMoXw', duration: '' },
          { id: 'aga-u04-v14', type: 'video', title: 'Ejercicio 1 d (Gauss y Cramer)', youtubeId: '9ny5rvrVNO8', duration: '' },
          { id: 'aga-u04-v15', type: 'video', title: 'Ejercicio 1 e (Gauss y Gauss-Jordan)', youtubeId: 'yp1P3wvPnoc', duration: '' },
          { id: 'aga-u04-v16', type: 'video', title: 'Reducción en matrices cuadradas (diferentes posibilidades)', youtubeId: '03SrzNeff1M', duration: '' },
          { id: 'aga-u04-v17', type: 'video', title: 'Reducción en matrices rectangulares (diferentes posibilidades)', youtubeId: '3d9ZuLFdelA', duration: '' },
          { id: 'aga-u04-v18', type: 'video', title: 'Ejercicio 2 a b c d', youtubeId: 'AuvW_XgEBcI', duration: '' },
          { id: 'aga-u04-v19', type: 'video', title: 'Ejercicio 2 e f g', youtubeId: 'fMqE8sbvqkw', duration: '' },
          { id: 'aga-u04-v20', type: 'video', title: 'Ejercicio 2 h i', youtubeId: 'BcKDHqLwMhE', duration: '' },
          { id: 'aga-u04-v21', type: 'video', title: 'Ejercicio 3 a', youtubeId: 'Thmf6aYd_aE', duration: '' },
          { id: 'aga-u04-v22', type: 'video', title: 'Ejercicio 3 b', youtubeId: 'Xgx6_Z1Anss', duration: '' },
          { id: 'aga-u04-v23', type: 'video', title: 'Ejercicio 3 c', youtubeId: 'D_UdCbPrCnw', duration: '' },
          { id: 'aga-u04-v24', type: 'video', title: 'Ejercicio 3 d', youtubeId: '1ggEr6CsOhg', duration: '' },
        ]
      },

      // ── UNIDAD 5 ─────────────────────────────────────────────────────
      {
        id: 'aga-u05',
        name: 'Unidad 5: Espacios Vectoriales',
        lessons: [
          { id: 'aga-u05-pdf1', type: 'pdf', title: 'Práctico – Espacios vectoriales', pdfPath: '/pdfs/algebra/080_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u05-pdf2', type: 'pdf', title: 'Teórico – Espacios vectoriales', pdfPath: '/pdfs/algebra/080_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u05-v01', type: 'video', title: 'Espacios y subespacios vectoriales', youtubeId: 'LhB291LhKMg', duration: '' },
          { id: 'aga-u05-v02', type: 'video', title: 'Ejercicio 1 a', youtubeId: 'QhjlgyMqbbI', duration: '' },
          { id: 'aga-u05-v03', type: 'video', title: 'Ejercicio 1 b c', youtubeId: 'LgqOHKzJjTc', duration: '' },
          { id: 'aga-u05-v04', type: 'video', title: 'Ejercicio 1 d e', youtubeId: '6SxXQHksvYY', duration: '' },
          { id: 'aga-u05-v05', type: 'video', title: 'Ejercicio 1 f g', youtubeId: 'dG1J60oPQf8', duration: '' },
          { id: 'aga-u05-v06', type: 'video', title: 'Combinación lineal (parte 1)', youtubeId: '5uta6ypNbtY', duration: '' },
          { id: 'aga-u05-v07', type: 'video', title: 'Combinación lineal (parte 2)', youtubeId: 'iaNqoPPuBxc', duration: '' },
          { id: 'aga-u05-v08', type: 'video', title: 'Ejercicio 2 a', youtubeId: 'E4nCyLW2J90', duration: '' },
          { id: 'aga-u05-v09', type: 'video', title: 'Ejercicio 2 b c', youtubeId: 'pd8BSPVH5mQ', duration: '' },
          { id: 'aga-u05-v10', type: 'video', title: 'Ejercicios 3 4', youtubeId: 'SffDAEFOuMY', duration: '' },
          { id: 'aga-u05-v11', type: 'video', title: 'Ejercicios 5 6', youtubeId: 'OTPkXfkSd-I', duration: '' },
          { id: 'aga-u05-v12', type: 'video', title: 'Base y dimensión', youtubeId: 'K62Y-V1wOoQ', duration: '' },
          { id: 'aga-u05-v13', type: 'video', title: 'Ejercicio 7', youtubeId: '8aXCFC8tL_k', duration: '' },
          { id: 'aga-u05-v14', type: 'video', title: 'Espacio renglón y espacio columna', youtubeId: 'dniERKwb_O8', duration: '' },
          { id: 'aga-u05-v15', type: 'video', title: 'Ejercicio 8', youtubeId: 'YzW-9rsKxIs', duration: '' },
          { id: 'aga-u05-v16', type: 'video', title: 'Cambio de base', youtubeId: '08n-MZ0vmt8', duration: '' },
          { id: 'aga-u05-v17', type: 'video', title: 'Ejercicio 9 a b', youtubeId: 'ETIwJxwFvGc', duration: '' },
          { id: 'aga-u05-v18', type: 'video', title: 'Ejercicio 9 c d', youtubeId: '6_3ntaq08DE', duration: '' },
        ]
      },

      // ── UNIDAD 6 ─────────────────────────────────────────────────────
      {
        id: 'aga-u06',
        name: 'Unidad 6: Transformaciones Lineales',
        lessons: [
          { id: 'aga-u06-pdf1', type: 'pdf', title: 'Práctico – Transformaciones lineales', pdfPath: '/pdfs/algebra/099_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u06-pdf2', type: 'pdf', title: 'Teórico – Transformaciones lineales', pdfPath: '/pdfs/algebra/099_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u06-v01', type: 'video', title: 'Transformación lineal – Concepto', youtubeId: '7N6vhTFA1Bs', duration: '' },
          { id: 'aga-u06-v02', type: 'video', title: 'Ejercicio 1 a', youtubeId: 'tQKS3ZJGK3M', duration: '' },
          { id: 'aga-u06-v03', type: 'video', title: 'Ejercicio 1 b', youtubeId: 'k9HKuDRsuAE', duration: '' },
          { id: 'aga-u06-v04', type: 'video', title: 'Ejercicio 1 c', youtubeId: 'AUNO3bydhxw', duration: '' },
          { id: 'aga-u06-v05', type: 'video', title: 'Ejercicio 1 e', youtubeId: 'FJZdJEObHLk', duration: '' },
          { id: 'aga-u06-v06', type: 'video', title: 'Valoración y reseña', youtubeId: 'svzpPkvOrqI', duration: '' },
          { id: 'aga-u06-v07', type: 'video', title: 'Ejercicio 2 a', youtubeId: 'ZiWzv8isieQ', duration: '' },
          { id: 'aga-u06-v08', type: 'video', title: 'Ejercicio 2 b', youtubeId: 'u-TxHnWloKw', duration: '' },
          { id: 'aga-u06-v09', type: 'video', title: 'Ejercicio 2 c', youtubeId: 'MeKLI8mmAZA', duration: '' },
          { id: 'aga-u06-v10', type: 'video', title: 'Ejercicio 2 e', youtubeId: '2xrTjBNC_-E', duration: '' },
          { id: 'aga-u06-v11', type: 'video', title: 'Ejercicio 2 f', youtubeId: '7_in8mjQXCg', duration: '' },
          { id: 'aga-u06-v12', type: 'video', title: 'Ejercicio 3 a', youtubeId: 'SYcJO_WB_Ac', duration: '' },
          { id: 'aga-u06-v13', type: 'video', title: 'Imagen, núcleo y teorema de la dimensión', youtubeId: 'fm8a676tsJo', duration: '' },
          { id: 'aga-u06-v14', type: 'video', title: 'Ejercicio 4 a – Imagen', youtubeId: 'Blp6rlN0OzI', duration: '' },
          { id: 'aga-u06-v15', type: 'video', title: 'Ejercicio 4 a – Imagen (otros casos)', youtubeId: 'gE7ReELE7Ik', duration: '' },
          { id: 'aga-u06-v16', type: 'video', title: 'Ejercicio 4 a – Núcleo y Teorema de la dimensión', youtubeId: 'IJmNnvbDD90', duration: '' },
        ]
      },

      // ── UNIDAD 7 ─────────────────────────────────────────────────────
      {
        id: 'aga-u07',
        name: 'Unidad 7: Autovalores y Autovectores',
        lessons: [
          { id: 'aga-u07-pdf1', type: 'pdf', title: 'Práctico – Autovalores y autovectores', pdfPath: '/pdfs/algebra/125_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u07-pdf2', type: 'pdf', title: 'Teórico – Autovalores y autovectores', pdfPath: '/pdfs/algebra/125_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u07-v01', type: 'video', title: 'Autovalores y autovectores – Concepto', youtubeId: 'mghm9jPxgJA', duration: '' },
          { id: 'aga-u07-v02', type: 'video', title: 'Ejercicio 1 a', youtubeId: 'JhTJl_-h720', duration: '' },
          { id: 'aga-u07-v03', type: 'video', title: 'Ejercicio 1 b', youtubeId: 'T77fwKizVkI', duration: '' },
          { id: 'aga-u07-v04', type: 'video', title: 'Ejercicio 1 c (parte 1)', youtubeId: 'NWBjXr4LSx8', duration: '' },
          { id: 'aga-u07-v05', type: 'video', title: 'Ejercicio 1 c (parte 2)', youtubeId: 'hXM9EB5354M', duration: '' },
          { id: 'aga-u07-v06', type: 'video', title: 'Diagonalización', youtubeId: 'qoFaQhxZHN0', duration: '' },
          { id: 'aga-u07-v07', type: 'video', title: 'Ejercicio 2 a', youtubeId: 'wJMdQ5xv-Bk', duration: '' },
          { id: 'aga-u07-v08', type: 'video', title: 'Ejercicio 3', youtubeId: '5OHu01V_lZU', duration: '' },
          { id: 'aga-u07-v09', type: 'video', title: 'Ejercicio 4', youtubeId: 'ZleM2HxdHPc', duration: '' },
        ]
      },

      // ── UNIDAD 8 ─────────────────────────────────────────────────────
      {
        id: 'aga-u08',
        name: 'Unidad 8: Rectas en R² y R³',
        lessons: [
          { id: 'aga-u08-pdf1', type: 'pdf', title: 'Práctico – Rectas en R²', pdfPath: '/pdfs/algebra/126_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u08-pdf2', type: 'pdf', title: 'Práctico – Rectas en R³', pdfPath: '/pdfs/algebra/126_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u08-pdf3', type: 'pdf', title: 'Teórico – Rectas en R²', pdfPath: '/pdfs/algebra/126_PDFs_3.pdf', hasPdf: true },
          { id: 'aga-u08-pdf4', type: 'pdf', title: 'Teórico – Rectas en R³', pdfPath: '/pdfs/algebra/126_PDFs_4.pdf', hasPdf: true },
          { id: 'aga-u08-pdf5', type: 'pdf', title: 'Práctico – Combinados recta y plano', pdfPath: '/pdfs/algebra/126_PDFs_5.pdf', hasPdf: true },
          { id: 'aga-u08-v01', type: 'video', title: 'Rectas en R² – Ecuaciones (parte 1)', youtubeId: 'dIsMzz6fuyU', duration: '' },
          { id: 'aga-u08-v02', type: 'video', title: 'Rectas en R² – Ecuaciones (parte 2)', youtubeId: '6e0S-2XIv34', duration: '' },
          { id: 'aga-u08-v03', type: 'video', title: 'Rectas en R² – Ejercicio 1 a', youtubeId: '4CmHqHlLdPA', duration: '' },
          { id: 'aga-u08-v04', type: 'video', title: 'Rectas en R² – Ejercicio 1 b', youtubeId: 'ADtbIbigChI', duration: '' },
          { id: 'aga-u08-v05', type: 'video', title: 'Valoración y reseña', youtubeId: 'Rp5ZkRnLaRg', duration: '' },
          { id: 'aga-u08-v06', type: 'video', title: 'Rectas en R² – Ejercicio 2 a b c', youtubeId: 'GVc8sjkL4eo', duration: '' },
          { id: 'aga-u08-v07', type: 'video', title: 'Rectas en R² – Posiciones relativas (parte 1)', youtubeId: 'rVHR1KQBhN0', duration: '' },
          { id: 'aga-u08-v08', type: 'video', title: 'Rectas en R² – Posiciones relativas (parte 2)', youtubeId: '7Pd53P74Wp0', duration: '' },
          { id: 'aga-u08-v09', type: 'video', title: 'Rectas en R² – Ejercicio 3 a b', youtubeId: '9KH9xFqM1j4', duration: '' },
          { id: 'aga-u08-v10', type: 'video', title: 'Rectas en R² – Ejercicio 3 c', youtubeId: 'HtDAOsnCmeo', duration: '' },
          { id: 'aga-u08-v11', type: 'video', title: 'Rectas en R² – Ejercicio 3 d', youtubeId: 'ToahSw2Rv1g', duration: '' },
          { id: 'aga-u08-v12', type: 'video', title: 'Rectas en R² – Ejercicio 4 a b', youtubeId: 'j9vus1db5zo', duration: '' },
          { id: 'aga-u08-v13', type: 'video', title: 'Rectas en R² – Ejercicio 4 c d e', youtubeId: 'lXZufbFjb-Y', duration: '' },
          { id: 'aga-u08-v14', type: 'video', title: 'Rectas en R² – Familia de rectas', youtubeId: 'NCXrMn0zM-4', duration: '' },
          { id: 'aga-u08-v15', type: 'video', title: 'Rectas en R² – Ejercicio 5 a', youtubeId: 'hIondjEfn0o', duration: '' },
          { id: 'aga-u08-v16', type: 'video', title: 'Rectas en R² – Ejercicio 5 b', youtubeId: 'f08YC90o5bM', duration: '' },
          { id: 'aga-u08-v17', type: 'video', title: 'Rectas en R² – Ejercicio 5 c', youtubeId: 'GUUtIDkC0Yg', duration: '' },
          { id: 'aga-u08-v18', type: 'video', title: 'Rectas en R² – Ejercicio 5 d', youtubeId: 'eEOTRT4YNd8', duration: '' },
          { id: 'aga-u08-v19', type: 'video', title: 'Rectas en R³ – Ecuaciones', youtubeId: '7TGDS5RqaaI', duration: '' },
          { id: 'aga-u08-v20', type: 'video', title: 'Rectas en R³ – Ejercicio 1 b y gráfico', youtubeId: 'yDq3_gm9b-w', duration: '' },
          { id: 'aga-u08-v21', type: 'video', title: 'Rectas en R³ – Posiciones relativas', youtubeId: 'd37TIwJp6qI', duration: '' },
          { id: 'aga-u08-v22', type: 'video', title: 'Rectas en R³ – Ejercicio 2 a', youtubeId: '_fsjDgy2zXI', duration: '' },
          { id: 'aga-u08-v23', type: 'video', title: 'Rectas en R³ – Ejercicio 2 d', youtubeId: 'U8D7ZQwHGng', duration: '' },
        ]
      },

      // ── UNIDAD 9 ─────────────────────────────────────────────────────
      {
        id: 'aga-u09',
        name: 'Unidad 9: Planos y Distancias en R³',
        lessons: [
          { id: 'aga-u09-pdf1', type: 'pdf', title: 'Práctico – Planos', pdfPath: '/pdfs/algebra/126_PDFs_6.pdf', hasPdf: true },
          { id: 'aga-u09-pdf2', type: 'pdf', title: 'Teórico – Planos', pdfPath: '/pdfs/algebra/126_PDFs_7.pdf', hasPdf: true },
          { id: 'aga-u09-pdf3', type: 'pdf', title: 'Práctico – Distancias entre rectas y planos', pdfPath: '/pdfs/algebra/126_PDFs_8.pdf', hasPdf: true },
          { id: 'aga-u09-pdf4', type: 'pdf', title: 'Teórico – Distancias entre rectas y planos', pdfPath: '/pdfs/algebra/126_PDFs_9.pdf', hasPdf: true },
          { id: 'aga-u09-v01', type: 'video', title: 'Planos – Formas de definirlos', youtubeId: 'LCBWTJtehZA', duration: '' },
          { id: 'aga-u09-v02', type: 'video', title: 'Planos – Ecuaciones y gráfico', youtubeId: 'ZdFjqjshzS0', duration: '' },
          { id: 'aga-u09-v03', type: 'video', title: 'Planos – Ejercicio 1 a', youtubeId: 'QVTDTIc0nts', duration: '' },
          { id: 'aga-u09-v04', type: 'video', title: 'Planos – Ejercicio 1 b c + pasar de general a vectorial', youtubeId: 'oc7jgAABMYQ', duration: '' },
          { id: 'aga-u09-v05', type: 'video', title: 'Planos – Posiciones relativas', youtubeId: 'TQgXMS3e55g', duration: '' },
          { id: 'aga-u09-v06', type: 'video', title: 'Planos – Ejercicio 2 b', youtubeId: 'kT-1UngtY_Q', duration: '' },
          { id: 'aga-u09-v07', type: 'video', title: 'Planos – Ejercicio 3 a b', youtubeId: 'zT9sv0ZsVIw', duration: '' },
          { id: 'aga-u09-v08', type: 'video', title: 'Planos – Ejercicio 3 c d e', youtubeId: 'ONVYS4DgeVw', duration: '' },
          { id: 'aga-u09-v09', type: 'video', title: 'Planos – Familia de planos', youtubeId: 'EAJOWwL2tbM', duration: '' },
          { id: 'aga-u09-v10', type: 'video', title: 'Planos – Ejercicio 4 a', youtubeId: 'MYPXmfSc7Qc', duration: '' },
          { id: 'aga-u09-v11', type: 'video', title: 'Planos – Ejercicio 4 b', youtubeId: 'cb5X5hy8kjg', duration: '' },
          { id: 'aga-u09-v12', type: 'video', title: 'Planos – Ejercicio 4 c', youtubeId: 'OzyW7NVkItE', duration: '' },
          { id: 'aga-u09-v13', type: 'video', title: 'Distancia entre dos puntos en R²', youtubeId: 'oSMCq7aodFQ', duration: '' },
          { id: 'aga-u09-v14', type: 'video', title: 'Distancia entre un punto y una recta en R²', youtubeId: 'kXDnTCv_FPU', duration: '' },
          { id: 'aga-u09-v15', type: 'video', title: 'Distancia entre dos rectas paralelas en R²', youtubeId: 't2Mhgd9C69c', duration: '' },
          { id: 'aga-u09-v16', type: 'video', title: 'Distancia entre dos puntos en R³', youtubeId: 'GHA4D_w1h5c', duration: '' },
          { id: 'aga-u09-v17', type: 'video', title: 'Distancia entre un punto y una recta en R³', youtubeId: '-j4F6FuwRIg', duration: '' },
          { id: 'aga-u09-v18', type: 'video', title: 'Distancia entre dos rectas paralelas en R³', youtubeId: 'xD1-WPurnkg', duration: '' },
          { id: 'aga-u09-v19', type: 'video', title: 'Distancia entre dos rectas alabeadas en R³', youtubeId: 'EUTwNimR_xU', duration: '' },
          { id: 'aga-u09-v20', type: 'video', title: 'Distancia entre un punto y un plano', youtubeId: 'g9NnxxlFNhk', duration: '' },
          { id: 'aga-u09-v21', type: 'video', title: 'Distancia entre una recta y un plano', youtubeId: '0dgbjCzAEHY', duration: '' },
          { id: 'aga-u09-v22', type: 'video', title: 'Distancia entre dos planos paralelos', youtubeId: 'IA4BE4B0Wqs', duration: '' },
        ]
      },

      // ── UNIDAD 10 ────────────────────────────────────────────────────
      {
        id: 'aga-u10',
        name: 'Unidad 10: Cónicas',
        lessons: [
          { id: 'aga-u10-pdf1', type: 'pdf', title: 'Práctico – Circunferencia', pdfPath: '/pdfs/algebra/172_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u10-pdf2', type: 'pdf', title: 'Práctico – Parábola', pdfPath: '/pdfs/algebra/172_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u10-pdf3', type: 'pdf', title: 'Práctico – Elipse', pdfPath: '/pdfs/algebra/172_PDFs_3.pdf', hasPdf: true },
          { id: 'aga-u10-pdf4', type: 'pdf', title: 'Práctico – Hipérbola', pdfPath: '/pdfs/algebra/172_PDFs_4.pdf', hasPdf: true },
          { id: 'aga-u10-pdf5', type: 'pdf', title: 'Teórico – Cónicas (introducción)', pdfPath: '/pdfs/algebra/172_PDFs_5.pdf', hasPdf: true },
          { id: 'aga-u10-pdf6', type: 'pdf', title: 'Teórico – Circunferencia', pdfPath: '/pdfs/algebra/172_PDFs_6.pdf', hasPdf: true },
          { id: 'aga-u10-pdf7', type: 'pdf', title: 'Teórico – Parábola', pdfPath: '/pdfs/algebra/172_PDFs_7.pdf', hasPdf: true },
          { id: 'aga-u10-pdf8', type: 'pdf', title: 'Teórico – Elipse', pdfPath: '/pdfs/algebra/172_PDFs_8.pdf', hasPdf: true },
          { id: 'aga-u10-pdf9', type: 'pdf', title: 'Teórico – Hipérbola', pdfPath: '/pdfs/algebra/172_PDFs_9.pdf', hasPdf: true },
          { id: 'aga-u10-v01', type: 'video', title: 'Cónicas – Introducción', youtubeId: 'xqjADE77jEA', duration: '' },
          { id: 'aga-u10-v02', type: 'video', title: 'Circunferencia – Teoría', youtubeId: 'mDXXVI8TNDE', duration: '' },
          { id: 'aga-u10-v03', type: 'video', title: 'Circunferencia – Ejercicio 1 a b', youtubeId: 'zr1MITwpcbI', duration: '' },
          { id: 'aga-u10-v04', type: 'video', title: 'Circunferencia – Ejercicio 1 c d', youtubeId: '6eXXI69wS8M', duration: '' },
          { id: 'aga-u10-v05', type: 'video', title: 'Circunferencia – Ejercicio 2 a b c d', youtubeId: 'deq2Tpz9kTE', duration: '' },
          { id: 'aga-u10-v06', type: 'video', title: 'Circunferencia – Ejercicio 3 a b c d', youtubeId: 'CSHWDZHoDsY', duration: '' },
          { id: 'aga-u10-v07', type: 'video', title: 'Parábola – Teoría (parte 1)', youtubeId: 'KwuDaDgH_bM', duration: '' },
          { id: 'aga-u10-v08', type: 'video', title: 'Parábola – Teoría (parte 2) – Elementos notables', youtubeId: 'tCl1wIBEm9o', duration: '' },
          { id: 'aga-u10-v09', type: 'video', title: 'Parábola – Ejercicio 1 a', youtubeId: '5g0nWA857f0', duration: '' },
          { id: 'aga-u10-v10', type: 'video', title: 'Parábola – Ejercicio 1 b', youtubeId: 'OTC0UjKyBjw', duration: '' },
          { id: 'aga-u10-v11', type: 'video', title: 'Parábola – Ejercicio 1 c d', youtubeId: 'mMcGtRxccfY', duration: '' },
          { id: 'aga-u10-v12', type: 'video', title: 'Parábola – Ejercicio 1 e', youtubeId: 'ID7D6jK2EyQ', duration: '' },
          { id: 'aga-u10-v13', type: 'video', title: 'Parábola – Ejercicio 1 f', youtubeId: 'FmcRWbZxJL8', duration: '' },
          { id: 'aga-u10-v14', type: 'video', title: 'Parábola – Ejercicio 2 a b c d', youtubeId: 'uRzUB7i50Hg', duration: '' },
          { id: 'aga-u10-v15', type: 'video', title: 'Parábola – Ejercicio 3 a b c d', youtubeId: 'DDDgoH7W9tA', duration: '' },
          { id: 'aga-u10-v16', type: 'video', title: 'Elipse – Teoría (parte 1)', youtubeId: 'GhqsC-N8wvM', duration: '' },
          { id: 'aga-u10-v17', type: 'video', title: 'Elipse – Teoría (parte 2)', youtubeId: '1GYU6XGmKY4', duration: '' },
          { id: 'aga-u10-v18', type: 'video', title: 'Elipse – Ejercicio 1 a', youtubeId: '4VO_7TF9DXU', duration: '' },
          { id: 'aga-u10-v19', type: 'video', title: 'Elipse – Ejercicio 1 b', youtubeId: 'Mhw8DMo5aJs', duration: '' },
          { id: 'aga-u10-v20', type: 'video', title: 'Elipse – Ejercicio 1 c', youtubeId: '3KUPcgTXX_Y', duration: '' },
          { id: 'aga-u10-v21', type: 'video', title: 'Valoración y reseña', youtubeId: 'Rp5ZkRnLaRg', duration: '' },
          { id: 'aga-u10-v22', type: 'video', title: 'Elipse – Ejercicio 1 d', youtubeId: 'DToRjjvReRI', duration: '' },
          { id: 'aga-u10-v23', type: 'video', title: 'Elipse – Ejercicio 1 e f', youtubeId: '22Yd7SyBVe4', duration: '' },
          { id: 'aga-u10-v24', type: 'video', title: 'Elipse – Ejercicio 2 a b c', youtubeId: 'mfrdQUL2U1E', duration: '' },
          { id: 'aga-u10-v25', type: 'video', title: 'Elipse – Ejercicio 2 e', youtubeId: '5GZLSExYkSY', duration: '' },
          { id: 'aga-u10-v26', type: 'video', title: 'Elipse – Ejercicio 3 a b c d', youtubeId: 'HD1rSGbj8Gc', duration: '' },
          { id: 'aga-u10-v27', type: 'video', title: 'Hipérbola – Teoría (parte 1)', youtubeId: 'qerilvNGFYA', duration: '' },
          { id: 'aga-u10-v28', type: 'video', title: 'Hipérbola – Teoría (parte 2)', youtubeId: 'VOiCCXpXx3Y', duration: '' },
          { id: 'aga-u10-v29', type: 'video', title: 'Hipérbola – Ejercicio 1 a', youtubeId: 'B_e5GjzPkYA', duration: '' },
          { id: 'aga-u10-v30', type: 'video', title: 'Hipérbola – Ejercicio 1 b', youtubeId: 'xuK-8SNw-r0', duration: '' },
          { id: 'aga-u10-v31', type: 'video', title: 'Hipérbola – Ejercicio 1 c', youtubeId: 'pgAOUnzUMVQ', duration: '' },
          { id: 'aga-u10-v32', type: 'video', title: 'Hipérbola – Ejercicio 1 d', youtubeId: 'V8I3rbX2q90', duration: '' },
          { id: 'aga-u10-v33', type: 'video', title: 'Hipérbola – Ejercicio 1 e f', youtubeId: '442EaVncXbc', duration: '' },
          { id: 'aga-u10-v34', type: 'video', title: 'Hipérbola – Ejercicio 2 a b', youtubeId: 'iHu-U0XRfTk', duration: '' },
          { id: 'aga-u10-v35', type: 'video', title: 'Hipérbola – Ejercicio 2 c d', youtubeId: 'hHel_J_EMRM', duration: '' },
          { id: 'aga-u10-v36', type: 'video', title: 'Hipérbola – Ejercicio 3 a b', youtubeId: 'gAT4aaJvEpE', duration: '' },
          { id: 'aga-u10-v37', type: 'video', title: 'Resumen pasaje de general a ordinaria en las cuatro cónicas', youtubeId: 'ZjmYc0Gy2IY', duration: '' },
        ]
      },

      // ── UNIDAD 11 ────────────────────────────────────────────────────
      {
        id: 'aga-u11',
        name: 'Unidad 11: Números Complejos',
        lessons: [
          { id: 'aga-u11-pdf1', type: 'pdf', title: 'Práctico – Números complejos', pdfPath: '/pdfs/algebra/210_PDFs_1.pdf', hasPdf: true },
          { id: 'aga-u11-pdf2', type: 'pdf', title: 'Teórico – Números complejos', pdfPath: '/pdfs/algebra/210_PDFs_2.pdf', hasPdf: true },
          { id: 'aga-u11-v01', type: 'video', title: 'Número i', youtubeId: 'IsQ0H0VyPlk', duration: '' },
          { id: 'aga-u11-v02', type: 'video', title: 'Formas de representarlos', youtubeId: 'oexVf5SulvU', duration: '' },
          { id: 'aga-u11-v03', type: 'video', title: 'Ejercicio 1 a (de cartesiana a polar)', youtubeId: 'PXN4w29Sto0', duration: '' },
          { id: 'aga-u11-v04', type: 'video', title: 'Ejercicio 1 c (de polar a cartesiana)', youtubeId: '_T2q3nevD_E', duration: '' },
          { id: 'aga-u11-v05', type: 'video', title: 'Valoración y reseña', youtubeId: 'svzpPkvOrqI', duration: '' },
          { id: 'aga-u11-v06', type: 'video', title: 'Ejercicio 1 e (casos particulares)', youtubeId: 'E8uWVXwTG3k', duration: '' },
          { id: 'aga-u11-v07', type: 'video', title: 'Operaciones en forma binómica – Ejercicio 2 a b (Suma y resta)', youtubeId: 'DpkPND-V5Tw', duration: '' },
          { id: 'aga-u11-v08', type: 'video', title: 'Operaciones en forma binómica – Ejercicio 2 d e (Multiplicación)', youtubeId: 'mhgc0JgTY6s', duration: '' },
          { id: 'aga-u11-v09', type: 'video', title: 'Operaciones en forma binómica – Ejercicio 2 g (División)', youtubeId: 'yoIvfq4_mIA', duration: '' },
          { id: 'aga-u11-v10', type: 'video', title: 'Operaciones en forma trigonométrica – Fórmulas', youtubeId: 'AEhxe_qaaWw', duration: '' },
          { id: 'aga-u11-v11', type: 'video', title: 'Operaciones en forma trigonométrica – Ejercicio 3 a b (Multiplicación y división)', youtubeId: 'TxI0vJdkd2Q', duration: '' },
          { id: 'aga-u11-v12', type: 'video', title: 'Operaciones en forma trigonométrica – Ejercicio 3 e (Potenciación)', youtubeId: 'fVT6mI6HVXY', duration: '' },
          { id: 'aga-u11-v13', type: 'video', title: 'Operaciones en forma trigonométrica – Ejercicio 3 g (Radicación)', youtubeId: 'dr88lIndRUE', duration: '' },
          { id: 'aga-u11-v14', type: 'video', title: 'Potencias sucesivas de i', youtubeId: 'tP-rDmB0LkQ', duration: '' },
          { id: 'aga-u11-v15', type: 'video', title: 'Ejercicio 4', youtubeId: 'K8u2DiqhIoE', duration: '' },
        ]
      },

      // ── UNIDADES 12-15 (pendientes) ───────────────────────────────────
      {
        id: 'aga-u12',
        name: 'Unidad 12: (Pendiente)',
        lessons: [
          { id: 'aga-u12-pdf', type: 'pdf', title: 'Material PDF', pdfPath: '/pdfs/algebra/u12.pdf', hasPdf: false },
        ]
      },
      {
        id: 'aga-u13',
        name: 'Unidad 13: (Pendiente)',
        lessons: [
          { id: 'aga-u13-pdf', type: 'pdf', title: 'Material PDF', pdfPath: '/pdfs/algebra/u13.pdf', hasPdf: false },
        ]
      },
      {
        id: 'aga-u14',
        name: 'Unidad 14: (Pendiente)',
        lessons: [
          { id: 'aga-u14-pdf', type: 'pdf', title: 'Material PDF', pdfPath: '/pdfs/algebra/u14.pdf', hasPdf: false },
        ]
      },
      {
        id: 'aga-u15',
        name: 'Unidad 15: (Pendiente)',
        lessons: [
          { id: 'aga-u15-pdf', type: 'pdf', title: 'Material PDF', pdfPath: '/pdfs/algebra/u15.pdf', hasPdf: false },
        ]
      },
    ]
  },

  // ===================================================================
  // ANÁLISIS MATEMÁTICO
  // ===================================================================
  {
    id: 'analisis',
    name: 'Análisis Matemático',
    shortName: 'AM',
    icon: '∫',
    color: '#7c3aed',
    units: [
      {
        id: 'am-u01',
        name: 'Unidad 1: Límites',
        lessons: [
          { id: 'am-u01-pdf01', type: 'pdf', title: 'Practico-Limites.pdf', pdfPath: '/pdfs/analisis/Practico-Limites.pdf', hasPdf: true },
          { id: 'am-u01-pdf02', type: 'pdf', title: 'Practico-Limites-laterales.pdf', pdfPath: '/pdfs/analisis/Practico-Limites-laterales.pdf', hasPdf: true },
          { id: 'am-u01-v03', type: 'video', title: 'Intervalos', youtubeId: 'sE14r3UbjSQ', duration: '' },
          { id: 'am-u01-v04', type: 'video', title: 'Entornos', youtubeId: 'BHCmWf6rfGo', duration: '' },
          { id: 'am-u01-v05', type: 'video', title: 'Definición e interpretación geométrica – Límites de variable y función, finitos e infinitos – parte 1', youtubeId: 'csv9xdR2D1w', duration: '' },
          { id: 'am-u01-v06', type: 'video', title: 'Límites de variable y función, finitos e infinitos – parte 2', youtubeId: 'pgVlPHzEWM8', duration: '' },
          { id: 'am-u01-v07', type: 'video', title: 'Límites laterales', youtubeId: 'jpcDXzpAd4Q', duration: '' },
          { id: 'am-u01-v08', type: 'video', title: 'Álgebra de límites', youtubeId: 'Idjb7Vwfnuw', duration: '' },
          { id: 'am-u01-v09', type: 'video', title: 'Cálculo de límites e indeterminadas', youtubeId: 'gat7tc1xxNk', duration: '' },
          { id: 'am-u01-v10', type: 'video', title: 'Condición de existencia de límite', youtubeId: 'jwrnKP4XQ-A', duration: '' },
          { id: 'am-u01-v11', type: 'video', title: 'Demostración límite notable con seno', youtubeId: 'ZSiUTlz-ZQs', duration: '' },
          { id: 'am-u01-v12', type: 'video', title: 'Demostración límite notable con tangente', youtubeId: 'dTEUrMhptN8', duration: '' },
          { id: 'am-u01-v13', type: 'video', title: 'Demostración límite notable e', youtubeId: 'tXf6RjBGWG8', duration: '' },
          { id: 'am-u01-v14', type: 'video', title: 'Paso al límite – Ejercicio a b c d e f g h', youtubeId: 'YT2cUDFroEw', duration: '' },
          { id: 'am-u01-v15', type: 'video', title: 'Indeterminadas – Racionalizar – Ejercicios a b', youtubeId: 'MTJt-u6AoRc', duration: '' },
          { id: 'am-u01-v16', type: 'video', title: 'Indeterminadas – Racionalizar – Ejercicios c d', youtubeId: 'Xpasr0CRBdo', duration: '' },
          { id: 'am-u01-v17', type: 'video', title: 'Indeterminadas – Factorizar – Ejercicio a', youtubeId: 'p0TdJqJBXdc', duration: '' },
          { id: 'am-u01-v18', type: 'video', title: 'Indeterminadas – Factorizar – Ejercicios b c', youtubeId: 'Uu-qp6_0uW4', duration: '' },
          { id: 'am-u01-v19', type: 'video', title: 'Indeterminadas – Factorizar – Ejercicios d e f', youtubeId: '4TOSfPijJR4', duration: '' },
          { id: 'am-u01-v20', type: 'video', title: 'Indeterminadas – Factor común forzado – Ejercicios a b c', youtubeId: 'Jh3fKn1HFvs', duration: '' },
          { id: 'am-u01-v21', type: 'video', title: 'Indeterminadas – Factor común forzado – Ejercicios d e', youtubeId: '6NcRyw_CTBk', duration: '' },
          { id: 'am-u01-v22', type: 'video', title: 'Indeterminadas – Factor común forzado – Ejercicicos f g', youtubeId: 'b-88BXJwH-o', duration: '' },
          { id: 'am-u01-v23', type: 'video', title: 'Indeterminadas – Factor común forzado – Ejercicio h', youtubeId: 'VoLUlykgKOs', duration: '' },
          { id: 'am-u01-v24', type: 'video', title: 'Indeterminadas – Utilizar identidades trigonométricas – Ejercicios a b', youtubeId: '9lYWghqBp6E', duration: '' },
          { id: 'am-u01-v25', type: 'video', title: 'Indeterminadas – Utilizar identidades trigonométricas – Ejercicios c d', youtubeId: 'g0y3WpCH5bo', duration: '' },
          { id: 'am-u01-v26', type: 'video', title: 'Límites notables – Senos y tangentes – Ejercicios a b c d', youtubeId: 'X4CjrMRyceI', duration: '' },
          { id: 'am-u01-v27', type: 'video', title: 'Valoración y reseña', youtubeId: 'svzpPkvOrqI', duration: '' },
          { id: 'am-u01-v28', type: 'video', title: 'Límites notables – Senos y tangentes – Ejercicios e f', youtubeId: 'pr0tNRlzuEg', duration: '' },
          { id: 'am-u01-v29', type: 'video', title: 'Límites notables – Senos y tangentes – Ejercicios g h i j', youtubeId: '4vm4-ZFIZ5g', duration: '' },
          { id: 'am-u01-v30', type: 'video', title: 'Límites notables – Exponenciales – Ejercicios a b', youtubeId: 'B1HyHRWTlY0', duration: '' },
          { id: 'am-u01-v31', type: 'video', title: 'Límites notables – Exponenciales – Ejercicios c d e', youtubeId: 'Oq7dwtNVPCc', duration: '' },
          { id: 'am-u01-v32', type: 'video', title: 'Límites notables – Exponenciales – Ejercicios f g', youtubeId: 'iBl0p2pP5-0', duration: '' },
          { id: 'am-u01-v33', type: 'video', title: 'Límites notables – Exponenciales – Ejercicios h i j', youtubeId: 'wXHffd5lz24', duration: '' },
          { id: 'am-u01-v34', type: 'video', title: 'Límites notables – Logaritmos – Ejercicios a b', youtubeId: '7CtH4n2bHII', duration: '' },
          { id: 'am-u01-v35', type: 'video', title: 'Límites notables – Logaritmos – Ejercicios c d', youtubeId: 'I0WQ8P-9EYY', duration: '' },
          { id: 'am-u01-v36', type: 'video', title: 'Limites laterales – Funciones racionales – Ejercicios a b c d e f', youtubeId: 'MeXmR8lKiRE', duration: '' },
          { id: 'am-u01-v37', type: 'video', title: 'Limites laterales – Funciones racionales – Ejercicios g h i j', youtubeId: 'hELhBn7vLxg', duration: '' },
          { id: 'am-u01-v38', type: 'video', title: 'Limites laterales – Funciones racionales – Ejercicios k l m n', youtubeId: 'SVZuR7EMRf0', duration: '' },
          { id: 'am-u01-v39', type: 'video', title: 'Limites laterales – Funciones racionales – Ejercicios ñ o p q', youtubeId: 'O4o8jICdcBk', duration: '' },
          { id: 'am-u01-v40', type: 'video', title: 'Límites laterales – Otros casos – Ejercicios a b c d e f', youtubeId: 'obZ5QVMtt0w', duration: '' },
          { id: 'am-u01-v41', type: 'video', title: 'Límites laterales – Funciones por partes – Ejercicio a', youtubeId: 'rFoX3g7WE6M', duration: '' },
          { id: 'am-u01-v42', type: 'video', title: 'Límites laterales – Funciones por partes – Ejercicio b', youtubeId: '1Pl_yowuFmQ', duration: '' },
          { id: 'am-u01-v43', type: 'video', title: 'Límites laterales – Funciones por partes – Ejercicio c', youtubeId: 'UeAH16RRJkQ', duration: '' },
        ]
      },
      {
        id: 'am-u02',
        name: 'Unidad 2: Continuidad',
        lessons: [
          { id: 'am-u02-pdf01', type: 'pdf', title: 'Practico-Continuidad.pdf', pdfPath: '/pdfs/analisis/Practico-Continuidad.pdf', hasPdf: true },
          { id: 'am-u02-v02', type: 'video', title: 'Función continua', youtubeId: 'fpB0bf-fPfM', duration: '' },
          { id: 'am-u02-v03', type: 'video', title: 'Tipos de discontinuidades', youtubeId: 'Wq36bUTtyfw', duration: '' },
          { id: 'am-u02-v04', type: 'video', title: 'Discontinuidad evitable', youtubeId: 'jjH6lhAIC1A', duration: '' },
          { id: 'am-u02-v05', type: 'video', title: 'Discontinuidad de 1er especie – Salto finito, infinito y asintótica', youtubeId: 'e87RVyTlKLk', duration: '' },
          { id: 'am-u02-v06', type: 'video', title: 'Discontinuidad de 2da especie', youtubeId: 'GPAFnyLwbls', duration: '' },
          { id: 'am-u02-v07', type: 'video', title: 'Ejercicio 1', youtubeId: '_6nFIZIlJbk', duration: '' },
          { id: 'am-u02-v08', type: 'video', title: 'Ejercicio 2 a', youtubeId: 'JNoZ0nfB_PY', duration: '' },
          { id: 'am-u02-v09', type: 'video', title: 'Ejercicio 2 b', youtubeId: 'qwewRRbmtpI', duration: '' },
          { id: 'am-u02-v10', type: 'video', title: 'Ejercicio 2 c', youtubeId: 'DCZnvWYH8T0', duration: '' },
          { id: 'am-u02-v11', type: 'video', title: 'Teorema de Bolzano', youtubeId: 'pY1M9UdzxrY', duration: '' },
          { id: 'am-u02-v12', type: 'video', title: 'Teorema de Weierstrass', youtubeId: 'UXHZcXYIxuw', duration: '' },
          { id: 'am-u02-v13', type: 'video', title: 'Teorema del valor intermedio', youtubeId: 'lz-zGPdDjJw', duration: '' },
        ]
      },
      {
        id: 'am-u03',
        name: 'Unidad 3: Derivadas',
        lessons: [
          { id: 'am-u03-pdf01', type: 'pdf', title: 'Practico-Derivadas.pdf', pdfPath: '/pdfs/analisis/Practico-Derivadas.pdf', hasPdf: true },
          { id: 'am-u03-pdf02', type: 'pdf', title: 'Ejercicios-de-aplicacion-Derivadas-Recta-tangente-y-normal.pdf', pdfPath: '/pdfs/analisis/Ejercicios-de-aplicacion-Derivadas-Recta-tangente-y-normal.pdf', hasPdf: true },
          { id: 'am-u03-pdf03', type: 'pdf', title: 'Ejercicios-de-aplicacion-Derivadas-Maximos-minimos-crecimiento-y-decrecimiento.pdf', pdfPath: '/pdfs/analisis/Ejercicios-de-aplicacion-Derivadas-Maximos-minimos-crecimiento-y-decrecimiento.pdf', hasPdf: true },
          { id: 'am-u03-v04', type: 'video', title: 'Interpretación de derivadas', youtubeId: 'UmEJ95w8ONM', duration: '' },
          { id: 'am-u03-v05', type: 'video', title: 'Definición e interpretación geométrica', youtubeId: 'rySTgNhj93w', duration: '' },
          { id: 'am-u03-v06', type: 'video', title: 'Derivada por definición – Ejercicio a', youtubeId: 'UewtBKnr-bU', duration: '' },
          { id: 'am-u03-v07', type: 'video', title: 'Derivada por definición – Ejercicio b', youtubeId: '4YmiGrFHCv0', duration: '' },
          { id: 'am-u03-v08', type: 'video', title: 'Derivada por definición – Ejercicio c', youtubeId: 'TY0AvFuE-G4', duration: '' },
          { id: 'am-u03-v09', type: 'video', title: 'Derivada por definición – Ejercicio d', youtubeId: 'uS4eVfi4qD4', duration: '' },
          { id: 'am-u03-v10', type: 'video', title: 'Tabla de derivadas', youtubeId: 'TAtznStja4M', duration: '' },
          { id: 'am-u03-v11', type: 'video', title: 'Derivación inmediata – Ejercicios a b c d', youtubeId: 'FyRLrmWvY-Q', duration: '' },
          { id: 'am-u03-v12', type: 'video', title: 'Derivación inmediata – Ejercicios e f g', youtubeId: '8tci1OdtgAM', duration: '' },
          { id: 'am-u03-v13', type: 'video', title: 'Derivación inmediata – Multiplicación y división', youtubeId: 'D327qS02I3M', duration: '' },
          { id: 'am-u03-v14', type: 'video', title: 'Derivación inmediata – Ejercicios h i j', youtubeId: 'NzSyKOZCTpY', duration: '' },
          { id: 'am-u03-v15', type: 'video', title: 'Derivación inmediata – Ejercicios k l', youtubeId: 'b9sG_FpW3Dc', duration: '' },
          { id: 'am-u03-v16', type: 'video', title: 'Derivación inmediata – Ejercicios m n', youtubeId: 'dNcyO1z9sZw', duration: '' },
          { id: 'am-u03-v17', type: 'video', title: 'Derivación inmediata – Ejercicios ñ o', youtubeId: 'lnydSl3FVrY', duration: '' },
          { id: 'am-u03-v18', type: 'video', title: 'Regla de la cadena – Composición de funciones', youtubeId: 'yPqLJvK30Zw', duration: '' },
          { id: 'am-u03-v19', type: 'video', title: 'Regla de la cadena pura – Ejercicios a b c d', youtubeId: 'xVoLajxyI_A', duration: '' },
          { id: 'am-u03-v20', type: 'video', title: 'Regla de la cadena pura – Ejercicios e f', youtubeId: 'Mn2AzB4Tlf0', duration: '' },
          { id: 'am-u03-v21', type: 'video', title: 'Regla de la cadena pura – Ejercicios g h', youtubeId: '5XtBjm0_RZs', duration: '' },
          { id: 'am-u03-v22', type: 'video', title: 'Regla de la cadena combinados – Ejercicios a b c', youtubeId: '7f_kbqBs3aU', duration: '' },
          { id: 'am-u03-v23', type: 'video', title: 'Regla de la cadena combinados – Ejercicios d e', youtubeId: 'QJcAir43yIs', duration: '' },
          { id: 'am-u03-v24', type: 'video', title: 'Valoración y reseña', youtubeId: 'Rp5ZkRnLaRg', duration: '' },
          { id: 'am-u03-v25', type: 'video', title: 'Regla de la cadena combinados – Ejercicio f', youtubeId: 'I3JUbxSKI2M', duration: '' },
          { id: 'am-u03-v26', type: 'video', title: 'Regla de la cadena combinados – Ejercicio g', youtubeId: 'OVwMyJHYBz8', duration: '' },
          { id: 'am-u03-v27', type: 'video', title: 'Regla de la cadena combinados – Ejercicio h', youtubeId: 'kcmQzYWSd80', duration: '' },
          { id: 'am-u03-v28', type: 'video', title: 'Derivación logarítmica – Ejercicio a', youtubeId: 'cFVmynf76Lg', duration: '' },
          { id: 'am-u03-v29', type: 'video', title: 'Derivación logarítmica – Ejercicios b c', youtubeId: 'SophvYSdDRQ', duration: '' },
          { id: 'am-u03-v30', type: 'video', title: 'Derivación logarítmica – Ejercicios d e', youtubeId: 'GGBpEDSp_hI', duration: '' },
          { id: 'am-u03-v31', type: 'video', title: 'Derivación logarítmica – Ejercicio f', youtubeId: 'fBmnDgrzLd0', duration: '' },
          { id: 'am-u03-v32', type: 'video', title: 'Derivación logarítmica – Ejercicios g h', youtubeId: 'sOGsseRn9Bc', duration: '' },
          { id: 'am-u03-v33', type: 'video', title: 'Caso especial – Ejercicio a', youtubeId: '4Et59_T8zho', duration: '' },
          { id: 'am-u03-v34', type: 'video', title: 'Caso especial – Ejercicio b', youtubeId: 'OuXZHuUyvvk', duration: '' },
          { id: 'am-u03-v35', type: 'video', title: 'Derivadas implicitas – Ejercicios a b', youtubeId: 'IJeF0IbgC3k', duration: '' },
          { id: 'am-u03-v36', type: 'video', title: 'Derivadas implicitas – Ejercicios c d', youtubeId: '_ANi5SzSq9s', duration: '' },
          { id: 'am-u03-v37', type: 'video', title: 'Derivadas implicitas – Ejercicios e f', youtubeId: 'Wq5ibNq4V1s', duration: '' },
          { id: 'am-u03-v38', type: 'video', title: 'Recta tangente y recta normal a un punto – Paso por paso', youtubeId: 'Xq3nvTZ76Vg', duration: '' },
          { id: 'am-u03-v39', type: 'video', title: 'Recta tangente y recta normal a un punto – Con ecuaciones', youtubeId: 'uIGMKWsZN30', duration: '' },
          { id: 'am-u03-v40', type: 'video', title: 'Recta tangente y recta normal – Ejercicio a', youtubeId: 'YR5TgFnI6aM', duration: '' },
          { id: 'am-u03-v41', type: 'video', title: 'Recta tangente y recta normal – Ejercicio b', youtubeId: '8GGagcisKbM', duration: '' },
          { id: 'am-u03-v42', type: 'video', title: 'Recta tangente y recta normal – Ejercicio c', youtubeId: 'wt-Witx8fxw', duration: '' },
          { id: 'am-u03-v43', type: 'video', title: 'Recta tangente y recta normal – Ejercicio d', youtubeId: 'qGMhLI9jccc', duration: '' },
          { id: 'am-u03-v44', type: 'video', title: 'Máximos, mínimos, crecimiento y decrecimiento', youtubeId: 'jTHh2cM-BKU', duration: '' },
          { id: 'am-u03-v45', type: 'video', title: 'Máximos, mínimos, crecimiento y decrecimiento – Ejercicio a', youtubeId: 'ex_y_J4Aq28', duration: '' },
          { id: 'am-u03-v46', type: 'video', title: 'Máximos, mínimos, crecimiento y decrecimiento – Ejercicio b', youtubeId: 'IedvBYdebSc', duration: '' },
          { id: 'am-u03-v47', type: 'video', title: 'Máximos, mínimos, crecimiento y decrecimiento – Ejercicio c', youtubeId: 'LNvDBiZMWv4', duration: '' },
          { id: 'am-u03-v48', type: 'video', title: 'Máximos, mínimos, crecimiento y decrecimiento – Ejercicio d', youtubeId: 'AIqOuKRUF8Q', duration: '' },
          { id: 'am-u03-v49', type: 'video', title: 'Puntos de no derivabilidad', youtubeId: 'mmdBEugbLP4', duration: '' },
          { id: 'am-u03-v50', type: 'video', title: 'Derivada de una función constante – Demostración', youtubeId: '1I4Gbnr2VzI', duration: '' },
          { id: 'am-u03-v51', type: 'video', title: 'Derivada de la función identidad – Demostración', youtubeId: 'FWGZisQf0uY', duration: '' },
          { id: 'am-u03-v52', type: 'video', title: 'Derivada de una constante por una función – Demostración', youtubeId: 'DVi2qC0etCA', duration: '' },
          { id: 'am-u03-v53', type: 'video', title: 'Derivada de la suma de funciones – Demostración', youtubeId: 'PG3FGFsgtBk', duration: '' },
          { id: 'am-u03-v54', type: 'video', title: 'Derivada de una función compuesta – Demostración', youtubeId: 'N-l3GQrgwQ0', duration: '' },
          { id: 'am-u03-v55', type: 'video', title: 'Derivada de la inversa de una función – Demostración', youtubeId: '1wU4djhlrNU', duration: '' },
          { id: 'am-u03-v56', type: 'video', title: 'Derivada de una función potencial – Demostración', youtubeId: 'GBk3bhhTJng', duration: '' },
          { id: 'am-u03-v57', type: 'video', title: 'Derivada de la raíz enésima – Demostración', youtubeId: 'pdtE1J3akbs', duration: '' },
          { id: 'am-u03-v58', type: 'video', title: 'Derivada de un logaritmo – Demostración', youtubeId: 'j2Fp0yCqPpk', duration: '' },
          { id: 'am-u03-v59', type: 'video', title: 'Derivada del producto de funciones – Demostración', youtubeId: '68kpNcX1BFY', duration: '' },
          { id: 'am-u03-v60', type: 'video', title: 'Derivada del cociente de funciones – Demostración', youtubeId: 'iHX7hYhZZAI', duration: '' },
          { id: 'am-u03-v61', type: 'video', title: 'Derivada del seno – Demostración', youtubeId: 'Hd3UK8pwIzg', duration: '' },
          { id: 'am-u03-v62', type: 'video', title: 'Derivada del coseno – Demostración', youtubeId: 'DbAsJjyFe8k', duration: '' },
          { id: 'am-u03-v63', type: 'video', title: 'Derivada de la tangente – Demostración', youtubeId: 'BazvuoS2ReY', duration: '' },
          { id: 'am-u03-v64', type: 'video', title: 'Derivada de la cosecante, secante, cotangente, arcoseno, arcocoseno y arcotangente – Demostración', youtubeId: 'pfre1Unq-OA', duration: '' },
          { id: 'am-u03-v65', type: 'video', title: 'Teorema de Rolle', youtubeId: 'L6nEvPWeku4', duration: '' },
          { id: 'am-u03-v66', type: 'video', title: 'Teorema del valor medio Lagrange', youtubeId: 'THdn2fPND54', duration: '' },
          { id: 'am-u03-v67', type: 'video', title: 'Teorema de Cauchy', youtubeId: '05n0Yn-9JuQ', duration: '' },
        ]
      },
      {
        id: 'am-u04',
        name: 'Unidad 4: Análisis completo de función',
        lessons: [
          { id: 'am-u04-pdf01', type: 'pdf', title: 'Teorico-Analisis-completo-de-funcion.pdf', pdfPath: '/pdfs/analisis/Teorico-Analisis-completo-de-funcion.pdf', hasPdf: true },
          { id: 'am-u04-pdf02', type: 'pdf', title: 'Practico-paridad.pdf', pdfPath: '/pdfs/analisis/Practico-paridad.pdf', hasPdf: true },
          { id: 'am-u04-pdf03', type: 'pdf', title: 'Practico-dominio.pdf', pdfPath: '/pdfs/analisis/Practico-dominio.pdf', hasPdf: true },
          { id: 'am-u04-v04', type: 'video', title: 'Dominio – Teórico', youtubeId: 'UCQKqiSQaUM', duration: '' },
          { id: 'am-u04-v05', type: 'video', title: 'Dominio – Casos principales', youtubeId: 'MId6cvwDITU', duration: '' },
          { id: 'am-u04-v06', type: 'video', title: 'Dominio – Ejercicio 1 a b c d e f', youtubeId: 'gi5VQBAq-jY', duration: '' },
          { id: 'am-u04-v07', type: 'video', title: 'Dominio – Ejercicio 1 g', youtubeId: 'HUreEfQgvy0', duration: '' },
          { id: 'am-u04-v08', type: 'video', title: 'Dominio – Ejercicio 1 h i j k l', youtubeId: '9p7mGZCjiEw', duration: '' },
          { id: 'am-u04-v09', type: 'video', title: 'Cortes con los ejes – Teórico', youtubeId: 'eBuYKqofKpA', duration: '' },
          { id: 'am-u04-v10', type: 'video', title: 'Cortes con los ejes – Ejemplos', youtubeId: 'qjSqxdTdyJU', duration: '' },
          { id: 'am-u04-v11', type: 'video', title: 'Tabla de signos – Teórico', youtubeId: 'MJbMvKLt3Zg', duration: '' },
          { id: 'am-u04-v12', type: 'video', title: 'Tabla de signos – Ejemplos', youtubeId: 'YlD3NuvCv5Y', duration: '' },
          { id: 'am-u04-v13', type: 'video', title: 'Simetría – Teórico', youtubeId: '5M_VfQW6Li8', duration: '' },
          { id: 'am-u04-v14', type: 'video', title: 'Paridad de una función – Concepto', youtubeId: '30-PXXQWp90', duration: '' },
          { id: 'am-u04-v15', type: 'video', title: 'Paridad – Ejercicio 1 a b c d', youtubeId: 'EsVQTah9cLk', duration: '' },
          { id: 'am-u04-v16', type: 'video', title: 'Continuidad – Teórico', youtubeId: 'gYu38T3K7Dk', duration: '' },
          { id: 'am-u04-v17', type: 'video', title: 'Continuidad – Ejemplos', youtubeId: 'tcry9bWoSNg', duration: '' },
          { id: 'am-u04-v18', type: 'video', title: 'Asíntotas – Teórico', youtubeId: 'PhSMIAWeafI', duration: '' },
          { id: 'am-u04-v19', type: 'video', title: 'Asíntotas verticales – Ejemplos', youtubeId: 'e18bQzBJ1Jw', duration: '' },
          { id: 'am-u04-v20', type: 'video', title: 'Asíntotas horizontales – Ejemplos', youtubeId: 'PAZ5W1nVdDA', duration: '' },
          { id: 'am-u04-v21', type: 'video', title: 'Asíntotas oblicuas – Ejemplos', youtubeId: 'GnmgwapNvOQ', duration: '' },
          { id: 'am-u04-v22', type: 'video', title: 'Máximos y mínimos – Teórico', youtubeId: 'tf83AvgwaKU', duration: '' },
          { id: 'am-u04-v23', type: 'video', title: 'Intervalos de crecimiento y decrecimiento – Teórico', youtubeId: 'pnGkNiRrNrQ', duration: '' },
          { id: 'am-u04-v24', type: 'video', title: 'Máximos, mínimos, crecimiento y decrecimiento – Ejemplo 1', youtubeId: 'rKAcXeKhpUc', duration: '' },
          { id: 'am-u04-v25', type: 'video', title: 'Máximos, mínimos, crecimiento y decrecimiento – Ejemplo 2', youtubeId: 'ME2w5LS2uV4', duration: '' },
          { id: 'am-u04-v26', type: 'video', title: 'Puntos de inflexión – Teórico', youtubeId: 'HHyZ3YhD-mA', duration: '' },
          { id: 'am-u04-v27', type: 'video', title: 'Concavidad y convexidad – Teórico', youtubeId: 'E3xLVxqrOGc', duration: '' },
          { id: 'am-u04-v28', type: 'video', title: 'Puntos de inflexión, concavidad y convexidad – Ejemplo 1', youtubeId: 'Ez-gkCmL6Tc', duration: '' },
          { id: 'am-u04-v29', type: 'video', title: 'Puntos de inflexión, concavidad y convexidad – Ejemplo 2', youtubeId: 'yCBjy4H6LFs', duration: '' },
          { id: 'am-u04-v30', type: 'video', title: 'Ejemplo 3', youtubeId: 'IzcysbxEriY', duration: '' },
          { id: 'am-u04-v31', type: 'video', title: 'Relación entre una función y sus derivadas', youtubeId: 'PsNijGHYAG8', duration: '' },
          { id: 'am-u04-v32', type: 'video', title: 'Ejemplo completo – Función racional – Parte 1', youtubeId: 'ZqQNIk1jjEQ', duration: '' },
          { id: 'am-u04-v33', type: 'video', title: 'Ejemplo completo – Función racional – Parte 2', youtubeId: 'WQvugPEfKMY', duration: '' },
          { id: 'am-u04-v34', type: 'video', title: 'Ejemplo completo – Función racional – Parte 3', youtubeId: 'xCsu6kdxy1g', duration: '' },
          { id: 'am-u04-v35', type: 'video', title: 'Ejemplo completo – Función racional – Parte 4', youtubeId: 'h50QJ_KCJT8', duration: '' },
          { id: 'am-u04-v36', type: 'video', title: 'Ejemplo completo – Función racional – Parte 5', youtubeId: 'bgKTjdkESSU', duration: '' },
          { id: 'am-u04-v37', type: 'video', title: 'Ejemplo completo – Función racional – Parte 6', youtubeId: '-tZUX0Fpkqw', duration: '' },
          { id: 'am-u04-v38', type: 'video', title: 'Ejemplo completo – Función exponencial – Parte 1', youtubeId: 'cU4GQJH85ZE', duration: '' },
          { id: 'am-u04-v39', type: 'video', title: 'Ejemplo completo – Función exponencial – Parte 2', youtubeId: 'h_F688iQ66Q', duration: '' },
          { id: 'am-u04-v40', type: 'video', title: 'Ejemplo completo – Función exponencial – Parte 3', youtubeId: 'f66FnNBklvQ', duration: '' },
          { id: 'am-u04-v41', type: 'video', title: 'Ejemplo completo – Función logarítmica – Parte 1', youtubeId: 'XfX6IB6t_Ak', duration: '' },
          { id: 'am-u04-v42', type: 'video', title: 'Ejemplo completo – Función logarítmica – Parte 2', youtubeId: 'GH9x1woZd2w', duration: '' },
          { id: 'am-u04-v43', type: 'video', title: 'Ejemplo completo – Función logarítmica – Parte 3', youtubeId: 'n1kg06vMuTU', duration: '' },
        ]
      },
      {
        id: 'am-u05',
        name: 'Unidad 5: L’Hopital',
        lessons: [
          { id: 'am-u05-pdf01', type: 'pdf', title: 'Practico-LHopital.pdf', pdfPath: '/pdfs/analisis/Practico-LHopital.pdf', hasPdf: true },
          { id: 'am-u05-v02', type: 'video', title: 'Introducción a los ejercicios', youtubeId: 'g4PtXfJjBC4', duration: '' },
          { id: 'am-u05-v03', type: 'video', title: 'Indeterminadas 0 sobre 0 y infinito sobre infinito – Ejercicio 1 a b', youtubeId: 'yOho6UUvZ5A', duration: '' },
          { id: 'am-u05-v04', type: 'video', title: 'Indeterminadas 0 sobre 0 y infinito sobre infinito – Ejercicio 1 c d', youtubeId: 'A2ETYjgCNGU', duration: '' },
          { id: 'am-u05-v05', type: 'video', title: 'Indeterminadas 0 por infinito – Ejercicio 2 a b', youtubeId: 'rQ-zcDq5VTM', duration: '' },
          { id: 'am-u05-v06', type: 'video', title: 'Indeterminadas 0 por infinito – Ejercicio 2 c d', youtubeId: 's5vLtboBiOM', duration: '' },
          { id: 'am-u05-v07', type: 'video', title: 'Indeterminadas infinito menos infinito – Ejercicio 3 a b', youtubeId: 'qeT5heBelp0', duration: '' },
          { id: 'am-u05-v08', type: 'video', title: 'Indeterminadas infinito menos infinito – Ejercicio 3 c d', youtubeId: 'odoHOFK6KU4', duration: '' },
          { id: 'am-u05-v09', type: 'video', title: 'Indeterminadas 1^infinito, infinito^0 y 0^0 – Ejercicio 4 a', youtubeId: '3bYch4IW-FI', duration: '' },
          { id: 'am-u05-v10', type: 'video', title: 'Indeterminadas 1^infinito, infinito^0 y 0^0 – Ejercicio 4 b', youtubeId: 'Y9pqHSSOP5c', duration: '' },
          { id: 'am-u05-v11', type: 'video', title: 'Indeterminadas 1^infinito, infinito^0 y 0^0 – Ejercicio 4 c', youtubeId: 'LifmQjBv1dI', duration: '' },
          { id: 'am-u05-v12', type: 'video', title: 'Indeterminadas 1^infinito, infinito^0 y 0^0 – Ejercicio 4 d', youtubeId: '2YYfqnoteZU', duration: '' },
          { id: 'am-u05-v13', type: 'video', title: 'Introducción y demostración', youtubeId: '29RhUfKgBIM', duration: '' },
          { id: 'am-u05-v14', type: 'video', title: 'Transformación de la indeterminada 0 por infinito', youtubeId: 'hmTHePejsOA', duration: '' },
          { id: 'am-u05-v15', type: 'video', title: 'Transformación de la indeterminada infinito menos infinito', youtubeId: 'd03ii9Qcogc', duration: '' },
          { id: 'am-u05-v16', type: 'video', title: 'Transformación de las indeterminadas 1^infinito, infinito^0 y 0^0', youtubeId: 'n2hdCPrx6-k', duration: '' },
        ]
      },
      {
        id: 'am-u06',
        name: 'Unidad 6: Integrales',
        lessons: [
          { id: 'am-u06-pdf01', type: 'pdf', title: 'Practico-1-Integrales-por-descomposicion-y-sustitucion.pdf', pdfPath: '/pdfs/analisis/Practico-1-Integrales-por-descomposicion-y-sustitucion.pdf', hasPdf: true },
          { id: 'am-u06-pdf02', type: 'pdf', title: 'Practico-2-Integrales-por-partes.pdf', pdfPath: '/pdfs/analisis/Practico-2-Integrales-por-partes.pdf', hasPdf: true },
          { id: 'am-u06-pdf03', type: 'pdf', title: 'Practico-4-Integrales-trigonometricas-y-por-sustitucion-trigonometrica.pdf', pdfPath: '/pdfs/analisis/Practico-4-Integrales-trigonometricas-y-por-sustitucion-trigonometrica.pdf', hasPdf: true },
          { id: 'am-u06-pdf04', type: 'pdf', title: 'Practico-5-Integrales-irracionales-y-diferenciales-binomias.pdf', pdfPath: '/pdfs/analisis/Practico-5-Integrales-irracionales-y-diferenciales-binomias.pdf', hasPdf: true },
          { id: 'am-u06-pdf05', type: 'pdf', title: 'Practico-3-Integrales-racionales-1.pdf', pdfPath: '/pdfs/analisis/Practico-3-Integrales-racionales-1.pdf', hasPdf: true },
          { id: 'am-u06-v06', type: 'video', title: 'Teoría – Concepto', youtubeId: 'WitrJf9vO_4', duration: '' },
          { id: 'am-u06-v07', type: 'video', title: 'Teoría – Propiedades', youtubeId: 'lht-bzrD_Ak', duration: '' },
          { id: 'am-u06-v08', type: 'video', title: 'Descomposición – Ejercicios a b', youtubeId: 'zMx6Lo6Ihtc', duration: '' },
          { id: 'am-u06-v09', type: 'video', title: 'Decomposición – Ejercicios c d', youtubeId: '5vzjzmgDzwk', duration: '' },
          { id: 'am-u06-v10', type: 'video', title: 'Sustitución – Ejercicios a b c d', youtubeId: 'fFbquGsI5BU', duration: '' },
          { id: 'am-u06-v11', type: 'video', title: 'Sustitución – Ejercicios e f', youtubeId: 'UQwe5hmgBg8', duration: '' },
          { id: 'am-u06-v12', type: 'video', title: 'Sustitución – Ejercicios g h', youtubeId: 'C0hrdmLAJZY', duration: '' },
          { id: 'am-u06-v13', type: 'video', title: 'Sustitución – Ejercicios i j', youtubeId: 'H2CfHJJjDEY', duration: '' },
          { id: 'am-u06-v14', type: 'video', title: 'Por partes – Demostración de la fórmula', youtubeId: 'H4_8G1Z422M', duration: '' },
          { id: 'am-u06-v15', type: 'video', title: 'Por partes – Regla ILATE', youtubeId: 'tNCNenxPyoM', duration: '' },
          { id: 'am-u06-v16', type: 'video', title: 'Por partes – Ejercicios a b c', youtubeId: '1T13ErDgInc', duration: '' },
          { id: 'am-u06-v17', type: 'video', title: 'Valoración y reseña', youtubeId: 'Rp5ZkRnLaRg', duration: '' },
          { id: 'am-u06-v18', type: 'video', title: 'Por partes – Ejercicios d e f', youtubeId: 'q4F_on9fQmc', duration: '' },
          { id: 'am-u06-v19', type: 'video', title: 'Por partes – Ejercicios g h', youtubeId: 'p6OYp86VLBM', duration: '' },
          { id: 'am-u06-v20', type: 'video', title: 'Por partes – Ejercicios i j', youtubeId: 'ZlJuXfnSnMc', duration: '' },
          { id: 'am-u06-v21', type: 'video', title: 'Por partes – Ejercicio k', youtubeId: 'K8M9WCCP2M4', duration: '' },
          { id: 'am-u06-v22', type: 'video', title: 'Por partes – Ejercicio l', youtubeId: 'o2QTiiA9UGw', duration: '' },
          { id: 'am-u06-v23', type: 'video', title: 'Por partes – Ejercicio m', youtubeId: 'Ryfi87nLEG0', duration: '' },
          { id: 'am-u06-v24', type: 'video', title: 'Por partes – Ejercicio n', youtubeId: 'dFqiDzNodzM', duration: '' },
          { id: 'am-u06-v25', type: 'video', title: 'Racionales – Denominador de primer grado – Ejercicios a b c', youtubeId: 'aJrbJdRaqHg', duration: '' },
          { id: 'am-u06-v26', type: 'video', title: 'Racionales – Raíces reales y distintas – Ejercicio a', youtubeId: 'zT1CgetBvTs', duration: '' },
          { id: 'am-u06-v27', type: 'video', title: 'Racionales – Raíces reales y distintas – Ejercicio b', youtubeId: 'qqOxJFbsOgA', duration: '' },
          { id: 'am-u06-v28', type: 'video', title: 'Racionales – Raíces reales y distintas – Ejercicio c', youtubeId: 'XHohsui8J5Q', duration: '' },
          { id: 'am-u06-v29', type: 'video', title: 'Racionales – Raíces reales y múltiples – Ejercicio a', youtubeId: 'xHh8ZHXqy7E', duration: '' },
          { id: 'am-u06-v30', type: 'video', title: 'Racionales – Raíces reales y múltiples – Ejercicio b', youtubeId: '08TYme-S_-Q', duration: '' },
          { id: 'am-u06-v31', type: 'video', title: 'Racionales – Raíces reales y múltiples – Ejercicio c', youtubeId: 'rBA7_fONJ4A', duration: '' },
          { id: 'am-u06-v32', type: 'video', title: 'Racionales – Raíces imaginarias – Numerador constante y denominador de segundo grado incompleto – Ejercicio a', youtubeId: 'nzXDfq0kt9E', duration: '' },
          { id: 'am-u06-v33', type: 'video', title: 'Racionales – Raíces imaginarias – Numerador constante y denominador de segundo grado incompleto – Ejercicio b', youtubeId: '9QlZQlcwal4', duration: '' },
          { id: 'am-u06-v34', type: 'video', title: 'Racionales – Raíces imaginarias – Numerador constante y denominador de segundo grado completo – Ejercicio a', youtubeId: 'p4mLlWfd3T8', duration: '' },
          { id: 'am-u06-v35', type: 'video', title: 'Racionales – Raíces imaginarias – Numerador constante y denominador de segundo grado completo – Ejercicio b', youtubeId: 'n9QEZsH6VBw', duration: '' },
          { id: 'am-u06-v36', type: 'video', title: 'Racionales – Raíces imaginarias – Numerador constante y denominador de segundo grado completo – Ejercicio c', youtubeId: 'tGL19uE7kxM', duration: '' },
          { id: 'am-u06-v37', type: 'video', title: 'Racionales – Raíces imaginarias – Numerador de primer grado y denominador de segundo grado completo – Ejercicio a', youtubeId: 'imwuriIW7Xw', duration: '' },
          { id: 'am-u06-v38', type: 'video', title: 'Racionales – Raíces imaginarias – Numerador de primer grado y denominador de segundo grado completo – Ejericio b', youtubeId: 'y59JgqLtObc', duration: '' },
          { id: 'am-u06-v39', type: 'video', title: 'Racionales – Grado del numerador mayor que el del denominador – Demostración de fórmula', youtubeId: '5X_wzOktgA0', duration: '' },
          { id: 'am-u06-v40', type: 'video', title: 'Racionales – Grado del numerador mayor que el del denominador – Ejercicio a', youtubeId: 'Krdml7eoKes', duration: '' },
          { id: 'am-u06-v41', type: 'video', title: 'Racionales – Grado del numerador mayor que el del denominador – Ejercicio b', youtubeId: '4PFy3Rk-0OE', duration: '' },
          { id: 'am-u06-v42', type: 'video', title: 'Racionales – Grado del numerador mayor que el del denominador – Ejercicio c', youtubeId: 'z_8S5A5mnBk', duration: '' },
          { id: 'am-u06-v43', type: 'video', title: 'Trigonométricas – Ejercicios a b c', youtubeId: 'pA6hDb9WjB4', duration: '' },
          { id: 'am-u06-v44', type: 'video', title: 'Trigonométricas – Ejercicio d', youtubeId: 'OYajqEmqkLk', duration: '' },
          { id: 'am-u06-v45', type: 'video', title: 'Trigonométricas – Ejercicios e f', youtubeId: 'jP6NOgKG7zE', duration: '' },
          { id: 'am-u06-v46', type: 'video', title: 'Sustitución trigonométrica – Ejercicio a', youtubeId: 'q6R5b_dkHBk', duration: '' },
          { id: 'am-u06-v47', type: 'video', title: 'Sustitución trigonométrica – Ejercicio b', youtubeId: 'pH_7-zg49OI', duration: '' },
          { id: 'am-u06-v48', type: 'video', title: 'Sustitución trigonométrica – Ejercicio c', youtubeId: 'qvHPHR4l2JY', duration: '' },
          { id: 'am-u06-v49', type: 'video', title: 'Irracionales – Ejercicio a', youtubeId: 'V7d7E3WqUeE', duration: '' },
          { id: 'am-u06-v50', type: 'video', title: 'Irracionales – Ejercicio b', youtubeId: '60iLlWwmPIg', duration: '' },
          { id: 'am-u06-v51', type: 'video', title: 'Irracionales – Ejercicio c', youtubeId: 'hCXNNTlxakQ', duration: '' },
          { id: 'am-u06-v52', type: 'video', title: 'Diferenciales binomias – Ejercicio a', youtubeId: 'fUAD-l6Ib1g', duration: '' },
          { id: 'am-u06-v53', type: 'video', title: 'Diferenciales binomias – Ejercicio b', youtubeId: '3a1vM4oDNmY', duration: '' },
          { id: 'am-u06-v54', type: 'video', title: 'Diferenciales binomias – Ejercicio c', youtubeId: 'oGHZHp3PHPQ', duration: '' },
          { id: 'am-u06-v55', type: 'video', title: 'Diferenciales binomias – Ejercicio d', youtubeId: 'Y3YxZSw1xLU', duration: '' },
        ]
      },
      {
        id: 'am-u07',
        name: 'Unidad 7: Integrales definidas',
        lessons: [
          { id: 'am-u07-pdf01', type: 'pdf', title: 'Practico-Integrales-definidas-Areas.pdf', pdfPath: '/pdfs/analisis/Practico-Integrales-definidas-Areas.pdf', hasPdf: false },
          { id: 'am-u07-pdf02', type: 'pdf', title: 'Practico-Solidos-de-revolucion.pdf', pdfPath: '/pdfs/analisis/Practico-Solidos-de-revolucion.pdf', hasPdf: true },
          { id: 'am-u07-v03', type: 'video', title: 'Integrales definidas – Cálculo de áreas inferiores y superiores', youtubeId: 'Z8sEFcfvB10', duration: '' },
          { id: 'am-u07-v04', type: 'video', title: 'Suma de Riemann – Parte 1', youtubeId: 'T2pyVIURRzs', duration: '' },
          { id: 'am-u07-v05', type: 'video', title: 'Suma de Riemann – Parte 2', youtubeId: 'Zee5UHY2N28', duration: '' },
          { id: 'am-u07-v06', type: 'video', title: 'Propiedades de la integral definida', youtubeId: 'yvtQCVF8WIc', duration: '' },
          { id: 'am-u07-v07', type: 'video', title: 'Teorema del valor medio del cálculo integral', youtubeId: 'nmPFI22Q7P0', duration: '' },
          { id: 'am-u07-v08', type: 'video', title: 'Teorema fundamental del cálculo integral – Parte 1', youtubeId: 'IA8_nd2wgv8', duration: '' },
          { id: 'am-u07-v09', type: 'video', title: 'Teorema fundamental del cálculo integral – Parte 2', youtubeId: 'WzyHmdDST_w', duration: '' },
          { id: 'am-u07-v10', type: 'video', title: 'Regla de Barrow – Parte 1', youtubeId: 'zJcuaOlBZNs', duration: '' },
          { id: 'am-u07-v11', type: 'video', title: 'Regla de Barrow – Parte 2', youtubeId: 'bmAkrY1JU8I', duration: '' },
          { id: 'am-u07-v12', type: 'video', title: 'Área bajo la curva – Ejercicio a', youtubeId: 'hnk9dpaGoEU', duration: '' },
          { id: 'am-u07-v13', type: 'video', title: 'Área bajo la curva – Ejercicio b', youtubeId: 'C1RLZufk9gc', duration: '' },
          { id: 'am-u07-v14', type: 'video', title: 'Valoración y reseña', youtubeId: 'svzpPkvOrqI', duration: '' },
          { id: 'am-u07-v15', type: 'video', title: 'Área bajo la curva – Ejercicio c', youtubeId: 'R0T20Ye6EOw', duration: '' },
          { id: 'am-u07-v16', type: 'video', title: 'Área bajo la curva en funciones con paridad', youtubeId: 'tDWgoNQ8ORQ', duration: '' },
          { id: 'am-u07-v17', type: 'video', title: 'Área bajo la curva – Ejercicios d y e', youtubeId: '5nt9ckJpEeo', duration: '' },
          { id: 'am-u07-v18', type: 'video', title: 'Área bajo la curva – Ejercicio f', youtubeId: 'sVJN6OrBAzM', duration: '' },
          { id: 'am-u07-v19', type: 'video', title: 'Área bajo la curva – Ejercicio g', youtubeId: 'uv5tIxoO_90', duration: '' },
          { id: 'am-u07-v20', type: 'video', title: 'Área bajo la curva – Ejercicio h', youtubeId: 'gb5BLhabBF0', duration: '' },
          { id: 'am-u07-v21', type: 'video', title: 'Área bajo la curva – Ejercicio i', youtubeId: '7CQfMQpXBIQ', duration: '' },
          { id: 'am-u07-v22', type: 'video', title: 'Área bajo la curva – Ejercicio j', youtubeId: 'zu1XBtI2PUg', duration: '' },
          { id: 'am-u07-v23', type: 'video', title: 'Área entre curvas – Ejercicio a', youtubeId: 'F9NRAJseTWc', duration: '' },
          { id: 'am-u07-v24', type: 'video', title: 'Área entre curvas – Ejercicio b', youtubeId: 'mAEa1vWsfPk', duration: '' },
          { id: 'am-u07-v25', type: 'video', title: 'Área entre curvas – Ejercicio c', youtubeId: '0IOkx1PbVCw', duration: '' },
          { id: 'am-u07-v26', type: 'video', title: 'Área entre curvas – Ejercicio d', youtubeId: '-hrDbavX0Mk', duration: '' },
          { id: 'am-u07-v27', type: 'video', title: 'Área entre curvas – Ejercicio e', youtubeId: 'Eelv9jLJGb8', duration: '' },
          { id: 'am-u07-v28', type: 'video', title: 'Área entre curvas – Ejercicio f', youtubeId: 'r3gmsKO9ugg', duration: '' },
          { id: 'am-u07-v29', type: 'video', title: 'Volumen de sólido de revolución – Concepto y desarrollo de fórmula', youtubeId: 'c0rQXqh2JfA', duration: '' },
          { id: 'am-u07-v30', type: 'video', title: 'Volumen de sólido de revolución – Ejercicio 1 a', youtubeId: 'NC3sSXh6Eug', duration: '' },
          { id: 'am-u07-v31', type: 'video', title: 'Volumen de sólido de revolución – Ejercicio 1 b', youtubeId: '0I4hHYSwy3E', duration: '' },
          { id: 'am-u07-v32', type: 'video', title: 'Volumen de sólido de revolución – Ejercicio 1 c', youtubeId: 'af9eGlWg48g', duration: '' },
          { id: 'am-u07-v33', type: 'video', title: 'Volumen de sólido de revolución – Ejercicios 1 d e', youtubeId: 'RQ1Oc0eqIAQ', duration: '' },
        ]
      },
      {
        id: 'am-u08',
        name: 'Unidad 8: Integrales impropias',
        lessons: [
          { id: 'am-u08-pdf01', type: 'pdf', title: 'Practico-Integrales-impropias.pdf', pdfPath: '/pdfs/analisis/Practico-Integrales-impropias.pdf', hasPdf: true },
          { id: 'am-u08-v02', type: 'video', title: 'Integrales impropias – Concepto', youtubeId: 'D1jKmSkOMgY', duration: '' },
          { id: 'am-u08-v03', type: 'video', title: 'Integrales impropias – Ejercicio 1 a b', youtubeId: 'dfsp30fZL_E', duration: '' },
          { id: 'am-u08-v04', type: 'video', title: 'Integrales impropias – Ejercicio 1 c d e', youtubeId: 'w4YpdlfDm10', duration: '' },
          { id: 'am-u08-v05', type: 'video', title: 'Integrales impropias – Ejercicio 1 f', youtubeId: '51_5Qkzk40w', duration: '' },
          { id: 'am-u08-v06', type: 'video', title: 'Integrales impropias – Ejercicio 1 g', youtubeId: 'ZU4wyQywEc8', duration: '' },
          { id: 'am-u08-v07', type: 'video', title: 'Integrales impropias – Ejercicio 1 h i', youtubeId: 'g57NtDXVtyg', duration: '' },
          { id: 'am-u08-v08', type: 'video', title: 'Integrales impropias – Ejercicio 1 j', youtubeId: 'PIisRGCieLs', duration: '' },
          { id: 'am-u08-v09', type: 'video', title: 'Método de comparación', youtubeId: 'Cl61nCARk3A', duration: '' },
          { id: 'am-u08-v10', type: 'video', title: 'Integrales impropias por comparación – Ejercicio 2 a b', youtubeId: 'YBeQqWL2fMA', duration: '' },
          { id: 'am-u08-v11', type: 'video', title: 'Integrales impropias por comparación – Ejercicio 2 c d', youtubeId: 'DfVTvC-ZpW4', duration: '' },
          { id: 'am-u08-v12', type: 'video', title: 'Integrales impropias por comparación – Ejercicio 2 e f', youtubeId: 'hL6zIRxbZWc', duration: '' },
        ]
      },
      {
        id: 'am-u09',
        name: 'Unidad 9: Próximamente',
        lessons: [
          { id: 'am-u09-v01', type: 'video', title: 'Próximamente', youtubeId: 'PENDIENTE', duration: '' },
        ]
      },
      {
        id: 'am-u10',
        name: 'Unidad 10: Próximamente',
        lessons: [
          { id: 'am-u10-v01', type: 'video', title: 'Próximamente', youtubeId: 'PENDIENTE', duration: '' },
        ]
      },
      {
        id: 'am-u11',
        name: 'Unidad 11: Próximamente',
        lessons: [
          { id: 'am-u11-v01', type: 'video', title: 'Próximamente', youtubeId: 'PENDIENTE', duration: '' },
        ]
      },
      {
        id: 'am-u12',
        name: 'Unidad 12: Próximamente',
        lessons: [
          { id: 'am-u12-v01', type: 'video', title: 'Próximamente', youtubeId: 'PENDIENTE', duration: '' },
        ]
      },
      {
        id: 'am-u13',
        name: 'Unidad 13: Próximamente',
        lessons: [
          { id: 'am-u13-v01', type: 'video', title: 'Próximamente', youtubeId: 'PENDIENTE', duration: '' },
        ]
      },
      {
        id: 'am-u14',
        name: 'Unidad 14: Próximamente',
        lessons: [
          { id: 'am-u14-v01', type: 'video', title: 'Próximamente', youtubeId: 'PENDIENTE', duration: '' },
        ]
      },
      {
        id: 'am-u15',
        name: 'Unidad 15: Próximamente',
        lessons: [
          { id: 'am-u15-v01', type: 'video', title: 'Próximamente', youtubeId: 'PENDIENTE', duration: '' },
        ]
      }

    ]
  }
]

export function getSubjectById(id) {
  return subjects.find(s => s.id === id)
}

export function getTotalLessons(subjectId) {
  const subject = getSubjectById(subjectId)
  if (!subject) return 0
  return subject.units.reduce((acc, unit) => acc + unit.lessons.length, 0)
}

export function generatePendingVideosTxt(subjectId) {
  const subject = getSubjectById(subjectId)
  if (!subject) return ''

  const lines = []
  const fecha = new Date().toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })

  lines.push(`VIDEOS PENDIENTES – ${subject.name}`)
  lines.push(`Generado: ${fecha}`)
  lines.push('='.repeat(60))
  lines.push('')

  let totalPendientes = 0

  for (const unit of subject.units) {
    const videosPendientes = unit.lessons.filter(
      l => l.type === 'video' && (!l.youtubeId || l.youtubeId === 'PENDIENTE')
    )
    const sinVideos = unit.lessons.every(l => l.type === 'pdf')

    if (videosPendientes.length === 0 && !sinVideos) continue

    lines.push(unit.name.toUpperCase())

    if (sinVideos) {
      lines.push('  (sin videos cargados todavía)')
    } else {
      for (const lesson of videosPendientes) {
        lines.push(`  [ ] ${lesson.title}`)
        totalPendientes++
      }
    }
    lines.push('')
  }

  lines.push('='.repeat(60))
  lines.push(`Total de clases sin video: ${totalPendientes}`)

  return lines.join('\n')
}

export function getAllLessons(subjectId) {
  const subject = getSubjectById(subjectId)
  if (!subject) return []
  return subject.units.flatMap(unit => unit.lessons)
}
