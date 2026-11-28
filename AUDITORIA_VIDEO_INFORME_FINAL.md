# Informe final de auditoría visual de videos

Fecha de cierre: **18 de noviembre de 2026**

## Alcance y método

Se revisaron visualmente los videos de los módulos 1 a 7 de principio a fin, atendiendo a los cambios de diapositiva y al texto visible. La información se incorporó en los JSON de transcripción visual y en los bloques editoriales de los TypeScript correspondientes. No se utilizó el audio como fuente, no se extrajeron imágenes y no se consultaron fuentes externas para sustituir contenido.

No se compiló el proyecto, no se ejecutaron pruebas y no se instalaron dependencias.

## Resultado por módulo

| Módulo | Videos JSON/TS | Estados visuales por video | Total | Imágenes pendientes | Textos ilegibles |
|---|---:|---|---:|---:|---:|
| 1 | 8 / 8 | 7, 5, 4, 5, 4, 4, 4, 12 | 45 | 8 | 2 |
| 2 | 8 / 8 | 12, 10, 10, 10, 3, 8, 6, 15 | 74 | 8 | 0 |
| 3 | 8 / 8 | 15, 9, 5, 7, 6, 25, 6, 3 | 76 | 25 | 8 |
| 4 | 16 / 16 | 4, 3, 7, 12, 23, 24, 1, 5, 1, 2, 1, 1, 1, 1, 3, 6 | 95 | 47 | 6 |
| 5 | 8 / 8 | 10, 3, 6, 5, 7, 4, 3, 3 | 41 | 37 | 4 |
| 6 | 8 / 8 | 11, 3, 5, 7, 3, 6, 6, 3 | 44 | 41 | 5 |
| 7 | 7 / 7 | 14, 4, 15, 6, 10, 5, 3 | 57 | 57 | 5 |
| **Total** | **63 / 63** |  | **432** | **223** | **30** |

## Comprobaciones finales

- Los 63 identificadores de YouTube son únicos.
- Cada identificador de los JSON aparece en el TypeScript del mismo módulo; no hay videos faltantes ni adicionales.
- Los siete JSON se analizaron correctamente mediante lectura estática.
- No quedan lecciones con estados heredados como `reviewed-from-visible-slides`; todas registran revisión visual de reproducción completa.
- Los cuestionarios y videos embebidos existentes se conservaron.
- El módulo 4 mantiene sus 16 lecciones: Introducción; definición e historia; Epidemiología; Patología; Abordaje diagnóstico; Tratamiento; Sistema nervioso central; Cabeza y cuello; Pulmón; Mama; Gastrointestinales; Cuello uterino; Endometrio; Próstata; Sarcomas; Urgencias oncológicas.
- No se detectaron transcripciones JSON anormalmente cortas mediante un umbral estático de 350 caracteres serializados. Los submódulos clínicos breves del módulo 4 con un único estado corresponden a videos que muestran una sola diapositiva relevante.

## Imágenes pendientes

Se dejaron **223 marcadores**. El inventario detallado se encuentra en la propiedad `images` —o `image` en el esquema inicial de los módulos 1 y 2— de cada archivo `moduleN-video-text.json`. Cada entrada contiene módulo/lección por contexto, nombre de archivo sugerido y descripción de la imagen requerida. No se extrajo ninguna imagen de los videos.

Resumen: módulo 1, 8; módulo 2, 8; módulo 3, 25; módulo 4, 47; módulo 5, 37; módulo 6, 41; módulo 7, 57.

## Textos ilegibles y asuntos manuales

Se documentaron **30** fragmentos ilegibles sin inventar su contenido: módulo 1, 2; módulo 2, 0; módulo 3, 8; módulo 4, 6; módulo 5, 4; módulo 6, 5; módulo 7, 5. El detalle exacto —video/lección, momento aproximado, diapositiva y fragmento— está en `illegibleText` dentro de cada JSON y también en `AUDITORIA_VIDEO_PROGRESO.md`.

Los pendientes se limitan a texto genuinamente recortado, fuera del encuadre o demasiado pequeño, y a las imágenes que el usuario suministrará. No se detectaron desajustes de videos, JSON inválidos ni submódulos omitidos.

## Archivos de contenido auditados y actualizados

- `src/app/content/module1-video-text.json` y `src/app/content/module1.ts`
- `src/app/content/module2-video-text.json` y `src/app/content/module2.ts`
- `src/app/content/module3-video-text.json` y `src/app/content/module3.ts`
- `src/app/content/module4-video-text.json` y `src/app/content/module4.ts`
- `src/app/content/module5-video-text.json` y `src/app/content/module5.ts`
- `src/app/content/module6-video-text.json` y `src/app/content/module6.ts`
- `src/app/content/module7-video-text.json` y `src/app/content/module7.ts`
- `AUDITORIA_VIDEO_PROGRESO.md`
- `AUDITORIA_VIDEO_INFORME_FINAL.md`
