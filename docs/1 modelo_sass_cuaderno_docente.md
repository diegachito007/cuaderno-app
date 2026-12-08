# Modelo final del SaaS: cuaderno docente, espacio institucional y vínculo

- **Versión:** 2.2
- **Última actualización:** 2026-12-08
- **Estado:** alcance cerrado, previo al diseño detallado del esquema y de las reglas de seguridad
- **Documento:** sin código. Es la referencia para decidir qué se construye y en qué orden.

## Registro de cambios

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 1.0 | 2026-12-07 | Primer documento: colegio compartido con administradores, solicitudes de control, niveles de permiso y licencia por usuario |
| 2.0 | 2026-12-07 | Giro de modelo: cuaderno individual del docente como corazón, espacio institucional creado por el super_admin, entrega de notas por Excel y vínculo directo posterior. El diseño anterior pasa a la sección 18 (reserva) |
| 2.1 | 2026-12-07 | Identificador interno del estudiante y conciliación por cédula, nómina propia con importador flexible, hoja de transcripción, institución con sistema propio y transferencia de listados entre colegas |
| 2.2 | 2026-12-08 | Arquitectura offline-first: datos en el dispositivo, sincronización por paquetes de cambios y tres niveles de respaldo. Entrega por insumos consolidados con catálogo compartido de tipos de actividad. Reportes institucionales en bloque. Servidor mínimo. Cédula validada. Fase 1 partida en 1a y 1b. Criterios de salida de la fase 0 |

> Cómo actualizar este archivo: cada cambio de decisión suma una fila al registro, sube la versión y modifica solo las secciones afectadas.

---

## 1. Resumen

**En una frase:** un cuaderno digital para el docente ecuatoriano, que funciona sin internet, con el catálogo nacional ya cargado y reportes listos, donde la institución recibe solo los consolidados del trimestre si lo pide.

- El corazón del producto es el **cuaderno del docente**: asistencias, calificaciones, refuerzo pedagógico, PPE, cierre de periodo y reportes. El cuaderno es del docente.
- **Los datos viven en el dispositivo** (celular, tablet o PC) y todo lo esencial funciona sin conexión. Con un botón de **Subir respaldo**, el docente sube solo lo que cambió, y sus otros equipos (hasta tres) bajan solo lo nuevo.
- El docente se registra solo, usa el cuaderno 30 días de prueba y luego paga una licencia por año lectivo. Si no paga, queda en solo lectura. El super_admin solo vende la licencia.
- **El cuaderno funciona sin ninguna institución:** el docente crea su propia nómina, puede recibir listados de colegas y transcribe sus notas al sistema que le exijan.
- Si un rector ve el potencial, pide el **espacio institucional**. Lo crea el super_admin con el AMIE, el nombre y la estructura del catálogo. Los docentes buscan el colegio (con internet), solicitan unirse y el administrador los aprueba.
- Al hacer el **informe final de cada trimestre o quimestre**, el docente sube solo las notas consolidadas por insumo y las faltas de cada curso. Nada más.
- La institución solo genera reportes con esos consolidados, cargándolos **en bloque** (por curso, periodo y año lectivo) y calculando en su PC.
- El servidor es mínimo: cuentas, licencias, catálogo, copias cifradas, instituciones y entregas.
- Nunca cruzan al espacio institucional las actividades, los refuerzos, el PPE ni las adaptaciones curriculares.
- El sistema actual en Firebase sigue sirviendo al colegio del autor como proyecto aparte.

## 2. Principios del modelo

1. **Cada espacio lee solo lo suyo.** Las reglas de seguridad del servidor aíslan los datos por espacio. Lo único que cruza entre un cuaderno y una institución es la entrega, mediante una operación controlada del servidor.
2. **El docente es dueño de su cuaderno.** La institución no edita notas. Si hay un error, lo devuelve y el docente reentrega con versión.
3. **Mínimo de datos.** La entrega lleva cédula o código, notas consolidadas por insumo y totales de faltas.
4. **Solo el super_admin crea espacios institucionales.** No hay duplicados, colegios basura ni terceros que ocupen una institución ajena.
5. **Nada del trabajo del docente depende de la aprobación de nadie.** Un rector que no responde no bloquea a ningún docente.
6. **Catálogo nacional global**, de solo lectura, versionado y validado en el servidor, no solo en la pantalla.
7. **Licencia por usuario.** Las columnas de privilegio y de licencia solo cambian por operaciones del servidor o por el super_admin.
8. **Construir en orden y validar antes de ampliar.** Cada fase se puede cobrar antes de empezar la siguiente.
9. **Sin índice global de estudiantes.** Cada cuaderno guarda sus registros con un identificador interno propio. La cédula solo se usa para cruzar al recibir datos, dentro del espacio del receptor.
10. **Los datos viven en el dispositivo.** La nube es respaldo y canal de entrega, no la base de trabajo. Cada sincronización lee y escribe lo mínimo.
11. **Offline-first.** Todo lo esencial funciona sin internet. Lo que exige conexión se deja en cola y se envía cuando haya.

## 3. Piezas del sistema

| Pieza | Quién la usa | Qué hace | Cuándo |
| --- | --- | --- | --- |
| Plataforma | Super_admin | Catálogo global, licencias, pagos, creación y verificación de instituciones | Fase 1a |
| Cuaderno local del docente | Cada docente | Nómina propia, asistencias, calificaciones, cierre de periodo, reportes y hoja de transcripción | Fase 1a |
| Respaldo por archivo | Cada docente | Exportar e importar un paquete cifrado entre equipos, con fusión | Fase 1a |
| Sincronización en la nube | Cada docente | Subir respaldo y bajar cambios por paquetes cifrados | Fase 1b |
| Refuerzo pedagógico y PPE | Cada docente | Módulos propios del cuaderno | Fase 1b |
| Transferencia de listados entre colegas | Docentes | Enviar un listado de estudiantes a un colega, con aceptación y conciliación por cédula | Fase 1.5 |
| Espacio institucional con entrega por Excel | Rector o quien designe | Nómina, periodos, recepción de entregas, seguimiento y reportes | Fase 2, cuando una institución lo pida |
| Vínculo directo cuaderno–institución | Docente y administrador | Búsqueda o código, solicitud, aprobación y envío del consolidado | Fase 3 |
| Compartir un curso entre docentes | Colegas del mismo colegio | Compartir notas de un curso, más allá del listado | Fase 4, solo si lo piden |

## 4. Roles

- **super_admin:** único y fuera de cualquier colegio. Cura el catálogo, activa y extiende licencias, registra pagos, crea y verifica instituciones, y resuelve a mano los conflictos (corregir un AMIE, duplicados, cambios de administrador).
- **Docente:** dueño de su cuaderno y administrador de lo suyo. Puede estar vinculado a varias instituciones a la vez. Marca si es tutor en cada grado.
- **Administrador institucional:** el rector o quien él designe. Opera solo el espacio institucional y no ve cuadernos. Puede haber varios, y siempre debe quedar al menos uno.
- **Cargo declarado** (rector, vicerrector, inspector, DECE): etiqueta informativa que no da permisos por sí sola.

## 5. Cuaderno del docente

### Alta y configuración

- Registro con Google o correo, con correo confirmado y CAPTCHA. Es lo primero que exige internet. El alta solo crea el perfil y nunca falla.
- El docente elige su régimen (Sierra y Amazonía, o Costa y Galápagos), y el año lectivo se genera desde una plantilla. Elige sus grados y paralelos del catálogo y sus materias, y marca si es tutor.
- El nombre del colegio y el AMIE son datos informativos del cuaderno. No identifican un espacio compartido.

### Módulos

- **Estudiantes:** cada estudiante tiene un identificador interno propio del cuaderno. La cédula ecuatoriana o el código de extranjeros es un dato del estudiante y es corregible. Se crean digitando, pegando desde una hoja de cálculo, importando un Excel o CSV, recibiendo un listado de un colega o importando la nómina de una institución.
- **Asistencias:** por clase, con los estados definidos (presente, ausente, atraso, justificado, entre otros).
- **Calificaciones:** con los tipos de actividad del catálogo (tareas, lecciones, talleres, entre otros), el proyecto trimestral y la evaluación trimestral, y por destrezas.
- **Cierre de periodo (informe final del trimestre):** congela un resumen por estudiante y materia y calcula los consolidados por insumo. Alimenta los reportes del docente y la entrega. Reabrirlo exige motivo y deja registro.
- **Hoja de transcripción y exportación:** reporte por materia y periodo, ordenado como la nómina oficial, con la nota lista para pasar al sistema que exija la institución, y exportación en Excel con columnas configurables.
- **Reportes del docente:** por curso y materia, calculados desde los resúmenes de cierre, con PDF por lotes. El boletín completo de un estudiante necesita las notas de todas las materias, así que solo existe en la institución.
- **Refuerzo pedagógico (fase 1b):** con historial de aplicaciones y recálculo de promedios.
- **PPE (fase 1b):** grupos de estudiantes con asistencia, actividades y notas propias.
- **Adaptaciones curriculares:** datos sensibles de menores, visibles solo para el docente propietario.

### Comportamiento

- Todo funciona sin conexión. Lo que exige internet se describe en la sección 6.
- Al vencer la licencia, el docente conserva solo lectura y puede exportar sus datos.

### Estudiantes: identificación y conciliación

En Ecuador la identificación se basa en cédula y nombres. Cada cuaderno guarda sus propios registros con un identificador interno. Dos docentes pueden tener la misma cédula con códigos y nombres distintos sin ningún problema, porque son espacios separados. La cédula solo se usa para cruzar al **recibir** datos, dentro del espacio de quien recibe.

- No existe una tabla global de estudiantes por cédula. Así nadie puede descubrir en qué cuadernos aparece un estudiante.
- La comparación y la decisión ocurren solo del lado del receptor. Quien envía no se entera de lo que el receptor ya tiene.
- **Unicidad:** la cédula tiene dos estados. Es **validada** si pasa el dígito verificador y el docente la confirmó o vino de una nómina oficial, y es **por validar** en los demás casos. La unicidad se exige solo entre cédulas validadas. Las dudosas pueden repetirse hasta que el docente las resuelva o las fusione.

Al recibir datos (importación, transferencia o nómina oficial), el sistema compara por cédula y clasifica cada fila:

| Resultado | Qué hace el sistema |
| --- | --- |
| La cédula no existe en el cuaderno | Se agrega como estudiante nuevo |
| Existe y el nombre es igual | Se vincula sin preguntar |
| Existe y el nombre difiere | Muestra los dos lado a lado y el receptor decide |

Cuando el nombre difiere, el receptor elige entre:

- **Actualizar el nombre** con el que llega.
- **Conservar** el actual (opción por defecto, la menos destructiva).
- **Omitir** la fila.
- **No es la misma persona:** se agrega como estudiante nuevo con la cédula por validar. Es el caso típico de una cédula mal digitada.

Reglas de apoyo:

- Se normaliza antes de comparar: mayúsculas, tildes, espacios y el orden de apellidos y nombres.
- Si los nombres son casi iguales se sugiere actualizar. Si son totalmente distintos se advierte de un posible error de cédula.
- Hay opciones por lote, como conservar todos o actualizar los que solo difieren en formato.
- Cada decisión queda registrada, para poder revertirla.
- Si el dígito verificador falla, se avisa pero no se bloquea. Para quien no tiene cédula se acepta un código provisional.
- Si hay la misma cédula en dos fichas, se ofrece fusionarlas conservando las notas de ambas.
- Mismo nombre con cédulas distintas es una señal de posible duplicado y se sugiere revisarlo.
- Un cambio de nombre real lo decide el docente y el historial conserva el anterior.
- Dentro de un espacio institucional, la nómina oficial manda sobre los nombres.

### Nómina propia e importador flexible

- El docente no espera la nómina oficial: crea la suya desde el primer día.
- El importador lee .xlsx o .csv de cualquier origen. El docente indica qué columna es la cédula, cuál los nombres y cuál el grado y paralelo, y ve una vista previa con la lista de errores antes de guardar.
- Si después llega la nómina oficial, se concilia: los que coinciden se vinculan y conservan sus notas, los que están solo en la oficial se agregan, y de los que están solo en la propia decide el docente.
- Para diseñar el importador conviene conseguir ejemplos reales, anonimizados, de la nómina oficial.

### Transferencia de listados entre colegas (fase 1.5)

- **Solo se envía, nunca se pide.** Nadie puede solicitar listados ajenos.
- El receptor ve una vista previa y **acepta**. Recibe una copia independiente y cada uno edita lo suyo. El emisor puede revocar el envío mientras no haya sido aceptado.
- Viajan solo cédula o código, nombres, grado y paralelo. Nunca notas, asistencias, refuerzos, PPE ni adaptaciones.
- La búsqueda por correo **no confirma si la cuenta existe**. Siempre responde que, si existe, el colega recibirá el envío.
- Si el colega no tiene cuenta, recibe una invitación y el envío queda en espera. **La lista nunca va dentro del correo.** Se descarga dentro del sistema, tras confirmar su correo.
- Requiere internet. Sin conexión, el envío queda en cola. Los pendientes caducan (14 días sugeridos), hay límites diarios y solo envían quienes tienen licencia vigente.
- Lo recibido queda marcado como recibido de otro docente y no tiene autoridad. Los envíos quedan auditados.
- Los términos de uso piden enviar solo a quien corresponde por la labor docente.

## 6. Arquitectura local y sincronización

### Idea central

Cada dispositivo guarda una base de datos local y la app lee y escribe siempre ahí. No hay escuchas en tiempo real. La nube guarda copias cifradas y sirve para llevar los cambios de un equipo a otro. Así se evitan los costos de lecturas y se tolera una conexión pobre.

### Tres niveles

| Nivel | Cómo funciona | Cuándo |
| --- | --- | --- |
| 1. Local | Todo funciona sin internet | Siempre |
| 2. Archivo de respaldo | El docente exporta un paquete cifrado y lo importa en otro equipo (USB, WhatsApp, correo, Bluetooth). Importar fusiona, no sobrescribe | Siempre disponible, plan B para quien no tiene internet |
| 3. Nube | Con internet, la app sube y baja paquetes de cambios cifrados | Cuando haya conexión |

### Flujo diario y estados

| Situación | Qué hace la app |
| --- | --- |
| Abre con internet | Consulta qué paquetes nuevos hay desde su última sincronización y baja solo eso |
| Abre sin internet | Trabaja con lo local y muestra la fecha del último respaldo |
| Tiene cambios sin subir | Muestra cuántos cambios están sin respaldar y el botón Subir respaldo |
| La nube tiene cambios de otro equipo | Los baja y los fusiona con lo local |
| Hay cambios en ambos lados | Los fusiona por registro y guarda un registro de lo sobrescrito |

Mensajes sugeridos:

- Sin internet: *Estás trabajando con los datos de este equipo (último respaldo: ayer 21:30). Si trabajaste en otro dispositivo, súbelo desde allá y vuelve a abrir aquí con internet.*
- Con cambios pendientes: *Tienes 12 cambios sin respaldar. Súbelos para verlos en tus otros equipos.*
- Al terminar: *Respaldo listo. Tus otros equipos se actualizarán al abrirse con internet.*

### Paquetes de cambios

- Al pulsar **Subir respaldo**, la app arma un único paquete comprimido y cifrado con lo creado, modificado o borrado desde el último respaldo, y lo sube.
- Los otros equipos listan los paquetes nuevos, los bajan y los aplican en orden. El costo casi no depende de cuántos datos cambiaron.
- Cada cierto tiempo se genera una copia completa (snapshot), para que un equipo nuevo descargue un solo archivo más los paquetes posteriores.
- El archivo de respaldo manual (nivel 2) es el mismo paquete guardado en disco.
- Alternativa más simple para empezar: documentos con consulta de cambios. Funciona, pero el costo crece con los cambios, y exige guardar los datos en documentos gruesos (uno por clase y día, uno por actividad con todos los estudiantes) para no multiplicar lecturas y escrituras.

### Reglas de fusión

- Cada registro lleva un identificador único y una marca de última edición. Dentro de asistencias y notas, la marca va por estudiante.
- Ante un choque gana el cambio más reciente, y se guarda lo sobrescrito.
- Los borrados se guardan como marcas de eliminación para que no reaparezcan, y se limpian después.
- Para ordenar los paquetes se usa un número que asigna el servidor, no la hora del dispositivo, porque los relojes difieren.

### Cuidados

- **Cifrado con clave del docente.** Los datos son de menores y el paquete puede viajar por WhatsApp o correo. Si el docente olvida la clave, nadie puede recuperar el paquete, ni la plataforma. Debe quedar muy claro al crearla.
- **Indicadores y recordatorios:** último respaldo hace N días, cambios sin respaldar y avisos periódicos.
- **Hasta tres equipos por docente,** cada uno con su identificador y su registro de paquetes aplicados.
- **Pérdida de un equipo** con cambios sin subir: esos cambios se pierden. Los términos dicen que el docente es responsable de sus respaldos.
- **Almacenamiento del navegador:** el sistema puede borrar datos locales de sitios no instalados, especialmente en iPhone. La app debe poder instalarse y pedir almacenamiento persistente. Confirmar el comportamiento actual de cada plataforma.
- **Equipo nuevo:** descarga con conexión el snapshot y los paquetes posteriores. La descarga debe ser pequeña y reanudable.

### Licencia sin conexión

- La vigencia va firmada con fecha de vencimiento. La app la verifica en local y se renueva al conectarse, con margen de gracia.
- Un docente podría manipular el reloj o la app para saltarse el vencimiento. Para un producto de 10 USD el riesgo es aceptable.

### Qué guarda el servidor

- Cuentas y licencias.
- Catálogo versionado, que la app descarga y guarda.
- Paquetes y copias completas cifradas.
- Instituciones, solicitudes de vínculo y entregas.

### Qué exige internet

- Registro, activación y renovación de licencia, subir y bajar respaldos, instalar en un equipo nuevo, transferencias entre colegas, unirse a una institución y enviar la entrega. La entrega se puede preparar sin conexión y queda en cola.

## 7. Catálogo global

- Niveles (Inicial, EGB, BGU y Bachillerato Técnico), grados, áreas, materias, ámbitos y destrezas, y plantillas de año lectivo por régimen.
- **Tipos de actividad** (tareas, lecciones, talleres, entre otros), **proyecto trimestral** y **evaluación trimestral**, con sus ponderaciones y reglas de redondeo. Son los mismos en el cuaderno y en la institución, así que no hay que asociarlos entre sí.
- Lo mantiene el super_admin. Es de solo lectura, **versionado** (cada entrega indica con qué versión se calculó) y no se copia por espacio.
- La app lo descarga como archivo y lo guarda en local.
- Toda creación de estructura se valida contra el catálogo en el servidor. Los paralelos se limitan a letras válidas.
- Si una institución necesitara parámetros distintos, sería una excepción posterior.

## 8. Espacio institucional

### Creación

1. Un rector (o quien designe) pide el sistema para consolidar notas y tener respaldo.
2. El super_admin verifica la identidad de quien pide y crea el espacio con el AMIE, el nombre y la estructura del catálogo (años lectivos, niveles, grados y materias).
3. Se designa al administrador institucional. El rector no gestiona nada del cuaderno de los docentes.

### Qué hace la institución

- Carga su **nómina de estudiantes** con una plantilla de Excel (cédula o código, nombres, grado y paralelo). Para los extranjeros, el código lo fija la institución y es único dentro de ella.
- Define sus periodos y abre y cierra la recepción de entregas por periodo.
- Recibe las **entregas** de los docentes, con validación antes de guardar.
- Ve un **seguimiento de entregas**: qué cursos y materias entregaron y cuáles faltan, qué estudiantes no tienen nota y cuáles del archivo no están en la nómina.
- Genera reportes con lo consolidado (sección 11).

### Qué no hace

- No ve cuadernos ni actividades. No edita notas del docente. No gestiona docentes más allá de aprobar vínculos y asignaciones.

## 9. Vínculo entre cuaderno e institución

### Fase A: entrega por Excel

1. La institución carga su nómina.
2. El docente importa la nómina a su cuaderno para armar sus cursos sin digitar estudiantes.
3. Al hacer el informe final del trimestre, el docente genera su Excel de entrega desde el cuaderno.
4. El administrador sube el archivo. El sistema lo cruza con la nómina, muestra una vista previa con errores por fila y, si todo cuadra, confirma con un clic.

Con este camino no hay cuentas que vincular, y sirve incluso a docentes sin cuaderno si el rector prefiere cargar a mano.

### Fase B: vínculo directo

1. **Con internet,** el docente busca la institución (la búsqueda devuelve solo nombre y AMIE) o usa un código o enlace que le comparte el rector. El código es el camino más seguro.
2. El docente **solicita unirse**. Unirse solo es una solicitud. No da acceso a ningún dato.
3. El administrador aprueba. El docente indica qué grados y materias dicta y el administrador los confirma.
4. Con eso aprobado, el docente puede importar la nómina **de esos cursos**, no la de todo el colegio, y enviar la entrega de esos cursos.
5. Al desvincularse, el cuaderno queda intacto y lo ya entregado queda en la institución.

### Reglas del vínculo

- Solo se entrega al hacer el informe final del trimestre. El resto del año cada uno trabaja en su mundo, con sus respaldos.
- Se entrega una **copia congelada del consolidado**, no datos en vivo.
- El docente puede reentregar con versión y registro, hasta el cierre de recepción de la institución. Reabrir después exige motivo.
- Solo entrega quien tiene la asignación aprobada de ese curso y materia, para impedir notas falsas.
- Un docente puede estar vinculado a varias instituciones y entrega a cada una por separado.

### Institución con sistema propio

Probablemente es el caso más común: el rector responde que ya cuentan con un sistema. El cuaderno no depende de ninguna institución.

- No hay vínculo ni entrega. El docente usa su cuaderno con una nómina propia o importada.
- El valor es que el docente califica una vez y transcribe en minutos al sistema que le exijan, con la hoja de transcripción y la exportación configurable.
- Tiene además reportes propios que el sistema oficial probablemente no genera.
- Si más adelante la institución cambia de opinión, se activa el espacio institucional sin que el docente pierda nada.

## 10. Entregas y plantillas

### Contenido de la entrega

La unidad es el **curso, la materia y el periodo**. Por ejemplo, primero BC paralelo A, una materia, un trimestre.

- Datos de control: identificador de la entrega, versión del catálogo, periodo, curso, materia, identificación del docente y huella de contenido.
- Por estudiante: cédula o código, nota consolidada por cada tipo de actividad (tareas, lecciones, talleres, entre otros), proyecto trimestral, evaluación trimestral, nota del periodo, y faltas justificadas e injustificadas.
- **No viajan:** actividades sueltas, refuerzos, PPE, adaptaciones, observaciones (salvo que la institución las pida) ni nombres.
- La consolidación la calcula el cuaderno con las reglas del catálogo. La institución no puede recalcularla. Si una auditoría exige comprobantes, el docente los genera desde su cuaderno, fuera de la plataforma institucional.
- La entrega pesa unos pocos kilobytes, así que tolera conexiones malas. Se prepara sin conexión y queda en cola hasta poder enviarla.

### Plantilla de nómina (institución a docente)

- Cédula o código, nombres, nivel, grado, paralelo y año lectivo, con número de versión de la plantilla.
- Validaciones al cargar: dígito verificador de la cédula, códigos únicos, grados y paralelos válidos según el catálogo, y duplicados.

### Plantilla de entrega en Excel (plan B)

- Los mismos datos de la entrega, sin nombres, con identificador y huella generados por el sistema.

### Validación al recibir

- En Excel: solo .xlsx sin macros, con límite de tamaño, y validación completa en el servidor aunque el navegador ya haya leído el archivo.
- Se verifica que la huella coincida con la entrega registrada, para detectar alteraciones a mano.
- Entregas versionadas: una nueva versión reemplaza a la anterior con registro.
- Resultado de la vista previa: estudiantes no encontrados, estudiantes sin nota y errores de formato.
- La escala de calificación y el redondeo tienen una sola fuente de verdad, definida en el catálogo según la normativa vigente del Ministerio.

## 11. Reportes institucionales en bloque

La institución solo genera reportes con lo que llegó en las entregas. La clave para que no consuma lecturas es que **la unidad de lectura es la entrega, no el estudiante**.

- Un documento por curso, materia y periodo, con todas las filas adentro. Con unos 30 cursos y 10 materias son unas 300 entregas por trimestre, frente a unas 9.000 lecturas si se guardara un documento por estudiante, materia y periodo (estimación, verificar con los datos reales de un colegio).
- **Consulta en bloque** por colegio, año lectivo, periodo y curso.
- **Caché local en la PC del administrador.** La primera carga baja las entregas, y las siguientes piden solo las que cambiaron. Generar reportes repetidos cuesta cero lecturas.
- **Solo la versión vigente** de cada entrega se lee. Las anteriores se guardan aparte.
- **Cálculo local.** Boletines, cuadros y estadísticas los calcula la PC con los datos en memoria, con PDF por lotes y reanudación. El equipo de trabajo es una PC, no un celular.
- **Reportes probables** (a confirmar con la institución): boletín por estudiante, cuadro de calificaciones por curso y materia, consolidado del trimestre y del año lectivo, seguimiento de entregas por docente y estadísticas de aprovechamiento por curso.
- Alternativa futura: generar un resumen del curso cuando lleguen todas sus entregas.

## 12. Licencias y cobro

### Docente

- Demo de 30 días y luego un pago de 10 USD por año lectivo.
- Cobro por transferencia con comprobante. El docente sube el comprobante y el super_admin activa la licencia desde su panel. No hay pasarela por ahora.
- Estados: demo, activa, en gracia (5 a 7 días), vencida en solo lectura y archivada tras el plazo de retención (90 a 180 días, siempre con aviso).
- Los avisos a los 5 días del vencimiento y el día del vencimiento llegan por banner y por correo cuando haya conexión.
- Las fechas se calculan en el servidor, en UTC, y la app las verifica en local con la vigencia firmada. Solo el super_admin escribe las licencias.
- Hay una demo por persona, con correo confirmado y CAPTCHA contra el abuso.

### Institución

- Entre 300 y 500 USD por año lectivo, con renovación anual. Se justifica por valor (consolidación de notas, respaldo, seguimiento de entregas y soporte), no por el costo de un servidor.
- Propuesta para validar con los primeros rectores: precio por tamaño de colegio, dentro de ese rango. Una tarifa menor y única por la puesta en marcha es opcional.
- Vigencia configurable por institución, porque el año lectivo difiere entre regímenes. Si el rector se suma a mitad de año, el cobro proporcional con un mínimo es lo más simple.
- Si no renueva: solo lectura, exportación de sus datos y plazo de retención antes de archivar. Debe constar en un contrato corto.
- La licencia institucional y la del docente son independientes. Más adelante se puede ofrecer un paquete en el que la institución pague por sus docentes.
- Los colegios fiscales suelen tener procesos de compra pública que complican contratar directamente. Verificarlo antes de apuntar a ese segmento.
- Se necesitan comprobantes electrónicos del SRI. Consultarlo con un contador.
- Los ingresos de la fase 1 dependen solo de los docentes. El cobro institucional es un extra y no un requisito.

### Costos de la plataforma (estimaciones, verificar los precios)

- Con los datos en el dispositivo, el servidor casi no genera lecturas. Cada sincronización es unas pocas lecturas y escrituras, y los paquetes ocupan unos megabytes por docente (supuesto a comprobar con el tamaño real de los datos).
- Referencia de Firebase: el plan gratuito incluye 50.000 lecturas diarias, y por encima cuesta unos 0,03 USD por cada 100.000 (precio por defecto, varía por región). Para el cuaderno, el costo por docente al año debería ser de centavos.
- La carga de reportes institucionales es de unos cientos de lecturas por trimestre por colegio.
- Referencia de Supabase, si algún día se migra: el plan Pro cuesta unos 25 USD al mes, con respaldos diarios de 7 días, y el respaldo continuo es un complemento de unos 100 USD al mes.
- No hace falta un VPS para alojar el sistema. Un VPS pequeño sirve para una copia de respaldo externa.

## 13. Seguridad y cumplimiento

### Seguridad

1. Columnas de privilegio (rol, espacio, estado de membresía y licencia) solo cambian por operaciones del servidor o por el super_admin. Las reglas impiden mover datos a otro espacio.
2. Nunca se autoriza con la metadata del usuario, porque la controla él mismo.
3. La vigencia de la licencia se aplica en el servidor y también en el dispositivo con la vigencia firmada.
4. Las membresías y las asignaciones se consultan en el servidor, no solo en el token, para que los cambios surtan efecto de inmediato.
5. La búsqueda de instituciones devuelve solo nombre y AMIE, con paginación y límite de consultas.
6. El flujo entre cuaderno e institución pasa solo por operaciones del servidor. No hay lecturas cruzadas entre espacios.
7. Catálogo validado en el servidor y autoría de cada registro escrita por el servidor, no por el cliente.
8. Eliminación restringida: se elimina solo lo que nadie más usó. Todo lo demás se desactiva, con restauración por un plazo de 30 días.
9. Datos sensibles (adaptaciones curriculares, salud, discapacidad) con acceso solo para el docente propietario.
10. Paquetes y copias cifrados en el dispositivo, con clave del docente.
11. Pruebas automáticas de las reglas de seguridad que comprueben qué puede ver y escribir cada tipo de usuario, y copias de seguridad.
12. Correo confirmado, CAPTCHA, SMTP propio y límites de uso para el registro.
13. Auditoría de cambios de licencia, vínculos, entregas y reaperturas.
14. Sin índice global de estudiantes: el cruce por cédula ocurre solo dentro del espacio de quien recibe.
15. Transferencias entre docentes: solo envío iniciado por el emisor, aceptación del receptor, datos mínimos, respuesta uniforme al buscar un correo, caducidad, límites diarios y auditoría.

### Cumplimiento (LOPDP, Ecuador)

Orientación general que debe validarse con un especialista.

- **Condición para abrir el producto a otros colegios:** una opinión de un especialista sobre quién es el responsable del tratamiento cuando un docente registra estudiantes sin que su institución lo sepa, y si puede hacerlo. Los términos de uso solos pueden no resolverlo. Hacerlo en la fase 0, no después.
- En el cuaderno, el docente trata datos de menores en su práctica docente. Los términos deben declarar su responsabilidad sobre lo que registra y sobre sus respaldos.
- Los datos viven en dispositivos del docente. Conviene recomendar bloqueo del equipo y respaldos cifrados.
- Con paquetes cifrados desde el dispositivo, la plataforma no puede leer los datos de los estudiantes, lo que reduce su exposición. Confirmar con el especialista si almacenar datos cifrados sigue contando como tratamiento.
- En el espacio institucional, la institución es la responsable y la app la encargada. Se necesita un contrato corto con tratamiento de datos, respaldo, retención y brechas.
- Los datos de niños, niñas y adolescentes tienen protección reforzada, por eso la entrega lleva el mínimo de datos.
- Ruta real para acceso, rectificación y supresión.
- Procedimiento de notificación de brechas.
- Revisar la región de alojamiento y las transferencias internacionales, y si los colegios fiscales necesitan aval del Ministerio para usar un sistema externo.
- Para probar con docentes, usar datos de ejemplo y no estudiantes reales.

## 14. Esquema conceptual

- **En cada dispositivo:** base local con estudiantes (identificador interno, cédula o código corregible y estado de validación), asignaciones (grado, materia, tutor), asistencias, actividades, calificaciones, refuerzos, PPE, periodos, cierres, el catálogo descargado, la cola de envíos y el registro de paquetes aplicados.
- **Catálogo global:** niveles, grados, áreas, materias, ámbitos, destrezas, tipos de actividad, ponderaciones, redondeo y plantillas de año lectivo, con versión.
- **Espacios:** tipo personal o institucional, nombre, AMIE informativo, verificación y archivado, sin campos de pago.
- **Usuarios y dispositivos:** perfil, equipos registrados (hasta tres) y rol por espacio.
- **Licencias:** usuario, espacio, tipo, inicio, fin y quién la activó, solo escribibles por el super_admin. Debe poder expresar una licencia pagada por la institución.
- **Respaldos:** paquetes cifrados con número de orden del servidor, dispositivo de origen, y copias completas.
- **Institución:** nómina, periodos y su recepción, entregas (una por curso, materia y periodo) con versiones y estado, y vista de seguimiento.
- **Vínculos:** solicitud, estado, cursos y materias aprobados, y fecha de desvinculación.
- **Transferencias entre docentes:** envío, correo del receptor, estado, caducidad y decisiones de conciliación.
- **Auditoría** con retención definida.
- **Operaciones del servidor:** alta de usuario sin errores, activar o extender licencia, subir y bajar paquetes, crear espacio institucional, solicitar y aprobar vínculo, recibir y validar entrega, abrir y cerrar recepción, enviar y aceptar transferencia.

## 15. Casos de uso

| Caso | Qué ocurre |
| --- | --- |
| Un docente de un colegio que no usa el sistema | Se registra, usa su cuaderno 30 días y paga el año lectivo. No necesita a nadie más. |
| Diez colegios con un docente cada uno | Son diez cuadernos independientes. No hay conflictos ni lógica de gobierno. |
| Un docente sin internet en el colegio | Trabaja con los datos locales. Al llegar a casa con internet, sube el respaldo. |
| Un docente con PC, tablet y celular | Sube el respaldo en un equipo y los otros bajan solo lo nuevo al abrirse con internet. |
| Olvidó subir el respaldo del equipo anterior | La app avisa que trabaja con los datos de este equipo. Debe subir desde el otro y reabrir con internet. |
| Dos equipos editaron lo mismo sin conexión | Se fusionan por registro. Gana el cambio más reciente y queda el registro de lo sobrescrito. |
| Se pierde un equipo con cambios sin subir | Esos cambios se pierden. Por eso los recordatorios y el archivo de respaldo. |
| Dos docentes del mismo colegio | Cada uno tiene su cuaderno. Si el colegio no pide consolidar, no se cruzan. |
| Un rector pide el sistema | El super_admin verifica, crea el espacio, el rector carga la nómina y recibe entregas. |
| El docente se une a la institución | Con internet solicita, el administrador aprueba y asigna sus cursos, y puede entregar. |
| Un rector no responde las solicitudes | Los docentes siguen con su cuaderno y entregan por Excel. |
| El informe final del trimestre | El docente cierra el periodo y envía las notas consolidadas por insumo y las faltas, de cada curso. |
| El docente no tiene internet el día de la entrega | La prepara sin conexión y queda en cola. O la envía por Excel. |
| Se corrige una nota después de entregar | El docente reabre con motivo y reentrega. La institución recibe la nueva versión con aviso. |
| La institución genera boletines | Carga las entregas en bloque en su PC y calcula todo localmente. |
| Un docente trabaja en dos colegios | Un solo cuaderno, vinculado a cada institución por separado. |
| Un docente se va del colegio | Se desvincula. Su cuaderno queda con él y lo entregado queda en la institución. |
| La institución no renueva | Solo lectura, exportación y plazo de retención antes de archivar. |
| El rector responde que ya tienen un sistema | El docente usa su cuaderno y transcribe sus notas con la hoja de transcripción. |
| Un docente envía su lista a un colega | El colega acepta la vista previa y obtiene una copia independiente. |
| La cédula coincide pero el nombre difiere | El receptor decide: actualizar, conservar, omitir o marcar que no es la misma persona. |
| Un AMIE mal escrito o duplicado | Lo resuelve el super_admin a mano, porque solo él crea espacios institucionales. |
| Alguien intenta unirse a un colegio ajeno | Solo envía una solicitud. Sin aprobación no ve datos ni puede entregar. |

## 16. Riesgos ordenados por severidad

| Severidad | Riesgo | Mitigación |
| --- | --- | --- |
| Crítico | Fuga de datos entre espacios por un error en las reglas de seguridad | Pruebas automáticas, flujo cruzado solo por operaciones del servidor, sin lecturas cruzadas |
| Crítico | Escalada de privilegios sobre rol, licencia o espacio | Columnas protegidas, cambios solo por operaciones del servidor o super_admin |
| Crítico | Responsabilidad legal sobre datos de menores | Opinión del especialista como condición, términos de uso, contrato institucional, mínimo de datos, cifrado |
| Alto | Pérdida de trabajo por equipo perdido o datos locales borrados antes de respaldar | Indicadores, recordatorios, archivo de respaldo, app instalable y almacenamiento persistente |
| Alto | Fusión que sobrescribe datos correctos | Marcas por registro, registro de lo sobrescrito, pruebas de fusión con equipos reales |
| Alto | Clave de cifrado olvidada | Aviso claro al crearla y decisión explícita sobre recuperación |
| Alto | Un modelo que nadie paga | Validar con docentes de otros colegios con criterio de salida medido en pagos |
| Alto | Reescribir la capa de datos de un sistema que ya funciona | Reutilizar interfaz y cálculos, y reescribir solo el acceso a datos, módulo por módulo |
| Alto | Notas falsas inyectadas en una institución | Aprobación del administrador, asignación aprobada, huella de la entrega |
| Alto | Trigger de alta que falla | Camino que nunca lanza error |
| Medio | Archivo de entrega alterado a mano | Huella verificada, vista previa y reentrega versionada |
| Medio | Manipulación del reloj o de la app para saltarse la licencia | Riesgo aceptado para un producto de bajo precio, con vigencia firmada |
| Medio | Abuso de demos | Correo confirmado, CAPTCHA, una demo por persona, revisión del super_admin |
| Medio | Cédulas con errores o estudiantes sin cédula | Estado por validar, dígito verificador, códigos fijados por la institución |
| Medio | Cobro manual que no escala | Aceptable al inicio. Pasarela cuando haya decenas de clientes |
| Medio | Envío de listas a personas que no corresponden | Solo envío, aceptación, datos mínimos, límites, auditoría y términos |
| Medio | Descubrir en qué cuadernos aparece un estudiante | Sin tabla global por cédula y respuesta uniforme al buscar un correo |
| Bajo | Duplicados de estudiantes entre cuadernos | Se resuelven por cédula al importar nómina |

## 17. Hoja de ruta

### Fase 0: validar

- Mostrar los módulos a diez docentes de colegios distintos con datos de ejemplo.
- Obtener la opinión de un especialista en protección de datos sobre el responsable del tratamiento en el cuaderno.
- Probar la sincronización con equipos reales y conexión mala.
- Medir los costos reales por docente con el prototipo.
- **Criterio de salida (propuesta, sin datos de mercado que la respalden):** se continúa si al menos 3 de 10 docentes de colegios distintos pagan los 10 USD en 30 días sin ayuda, si la opinión legal no bloquea el modelo y si el costo por docente es compatible con el margen. Las opiniones favorables no cuentan como venta.

### Fase 1a: cuaderno y plataforma

1. Registro, base local, catálogo global versionado y asignaciones con tutor.
2. Licencias por usuario con vigencia firmada, modo solo lectura y panel del super_admin.
3. Nómina propia con importador flexible (mapeo de columnas, vista previa, conciliación por cédula, estado por validar y fusión de fichas).
4. Asistencias y calificaciones con los tipos de actividad del catálogo.
5. Cierre de periodo con consolidados, reportes del docente y hoja de transcripción.
6. Archivo de respaldo cifrado con fusión.
7. Protección de columnas de privilegio, pruebas automáticas de las reglas de seguridad y copias de seguridad del servidor.
8. Correo confirmado, CAPTCHA, SMTP propio, términos de uso y avisos.

### Fase 1b: nube, refuerzo y PPE

1. Sincronización en la nube por paquetes de cambios, con snapshots y hasta tres equipos.
2. Refuerzo pedagógico y PPE. El orden respecto a la sincronización lo decide la validación: si los docentes dicen que pagarían por esos módulos, suben.

### Fase 1.5: transferencia de listados entre colegas

1. Enviar un listado por correo, con aceptación, vista previa y conciliación por cédula.
2. Invitación al colega sin cuenta, con envío en espera y caducidad de 14 días.
3. Límites diarios, auditoría y términos.

### Fase 2: institución con entrega por Excel

1. Creación del espacio institucional por el super_admin.
2. Plantillas de nómina y de entrega con versión y validaciones.
3. Carga de nómina, recepción de entregas, seguimiento y reportes en bloque.
4. Contrato institucional y cobro anual.

### Fase 3: vínculo directo

1. Búsqueda o código, solicitud, aprobación y asignación de cursos.
2. Entrega al informe final del trimestre desde el cuaderno, con la misma validación de la fase 2 y envío en cola sin conexión.
3. Desvinculación y manejo de varias instituciones por docente.

### Fase 4: solo si hay demanda

- Compartir un curso entre docentes del mismo colegio.
- Licencia institucional que cubra a sus docentes.
- Pasarela de pago y facturación automática.
- Migrar el servidor a otra plataforma si una institución necesita consultas complejas.

## 18. Diseño en reserva

Quedan documentados y descartados por ahora, hasta que aparezca un cliente que los necesite:

- Espacios compartidos con varios administradores, confirmación de miembros y solicitud de control con escalamiento al super_admin.
- Promoción automática a coadmin por licencia pagada.
- Niveles de permiso (trabajo diario, gestión y configuración crítica), con regla de dos personas y espera para cambios críticos.
- Fusión de colegios duplicados y membresías múltiples con colegio activo.
- Unión inmediata a un colegio compartido con acceso por capas a datos sensibles.
- Datos en la nube como base de trabajo con escuchas en tiempo real, descartada por el costo de lecturas y por las malas conexiones.

## 19. Decisiones abiertas

1. **Plataforma del servidor mínimo.** Propuesta: Firebase, que el autor ya conoce, con Supabase como opción futura. Pendiente de confirmar.
2. **Subir respaldo:** solo con el botón, o también automático cuando haya internet. Evaluar el consumo de datos móviles.
3. **Forma de instalación:** aplicación web instalable o aplicación empaquetada. Los docentes usan celular, tablet y PC.
4. **Clave de cifrado:** qué pasa si el docente la olvida y si habrá algún mecanismo de recuperación.
5. **Insumos, ponderaciones y redondeo exactos**, y cómo se versiona el catálogo si cambia la normativa.
6. **Reportes que pide la institución** y su formato.
7. **Escala de calificación:** cómo se revisa contra la normativa del Ministerio.
8. **Trimestres y quimestres:** cómo se configuran en la institución y en el cuaderno.
9. **Precio institucional** dentro del rango de 300 a 500 USD: por tamaño o tarifa única, y cobro proporcional o año completo si entra a mitad de año.
10. **Cómo se verifica la identidad del rector** antes de crear el espacio.
11. **Si habrá un paquete** en que la institución pague las licencias de sus docentes.
12. **Contrato institucional y términos de uso,** con asesoría LOPDP, y opinión previa sobre el responsable del tratamiento en el cuaderno.
13. **Duración de gracia y de retención** tras el vencimiento.
14. **Cuántos docentes y qué señal de interés** se necesitan para decidir construir la fase 2.
15. **Qué parte del código actual se reutiliza** (interfaz y cálculos) y cómo se reescribe la capa de datos local.
16. **Cómo reciben hoy los docentes la nómina oficial** y a qué sistema transcriben sus notas. Conseguir ejemplos reales, anonimizados.
17. **Valor por defecto al conciliar** (propuesta: conservar) y reglas de normalización de nombres.
18. **Definición exacta de cédula validada** y de cuándo se resuelve una por validar.
19. **Caducidad y límites diarios** de las transferencias entre colegas (14 días sugeridos), y límite de equipos y de tamaño de los paquetes.

## 20. Conclusión

El modelo es pequeño de construir y fácil de operar siendo una sola persona: un cuaderno que funciona sin internet, que el docente puede usar y pagar sin depender de nadie, con una sincronización barata por paquetes de cambios, y una capa institucional que se agrega cuando un rector la pide y recibe solo los consolidados del trimestre. Su éxito depende de cinco cosas: que el cuaderno ahorre trabajo real al docente ecuatoriano, que la sincronización y la fusión estén probadas en equipos reales, que el aislamiento entre espacios esté probado, que el precio cubra la plataforma y el tiempo del autor, y que la opinión legal y los términos resuelvan la responsabilidad sobre datos de menores. El siguiente paso es la fase 0: validar con docentes de otros colegios y, con eso confirmado, pasar al diseño detallado del esquema, las reglas de seguridad y las operaciones del servidor de la fase 1a.
