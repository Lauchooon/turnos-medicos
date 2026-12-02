# Parte 1 – Preguntas Teóricas Integradoras

**Estudiante:** Cardozo, Agustín Lautaro Gabriel · **Fecha:** 02/12/2026

---

## 1. Ciclo de Vida y Agilidad

**Modelo recomendado: ciclo de vida Iterativo e Incremental + Scrum.**

**Justificación:**
- Los requisitos **no están completamente definidos**. Con un modelo secuencial como Cascada, que necesita requisitos claros y estables desde el inicio, cada cambio tardío sería costoso. El modelo iterativo e incremental permite ir descubriendo y ajustando los requisitos en cada ciclo.
- El cliente pide **entregas funcionales cada 2 semanas**. Esto coincide con los **Sprints** de Scrum, que son iteraciones de duración fija (de 1 a 4 semanas). Al final de cada Sprint se entrega un **incremento funcional** del sistema; por ejemplo, primero la reserva de turnos, después la cancelación y luego los recordatorios.
- En la **Revisión del Sprint** el cliente ve el incremento y da su feedback. El **Product Owner** prioriza el Product Backlog según ese feedback, así que el producto se adapta a medida que se aclaran los requisitos.

**Bloqueos técnicos durante el Sprint:**
- **Rol que interviene:** el **Scrum Master**, que actúa como facilitador del equipo y se encarga de **eliminar los impedimentos**.
- **Acción concreta:** detecta el bloqueo, normalmente en la **Daily** (reunión diaria de 15 minutos), y se ocupa de removerlo. Por ejemplo, gestiona el acceso que falta a un entorno o a una API (como la de la pasarela de pago), coordina con otro equipo o con un proveedor externo, o consigue a la persona con el conocimiento técnico necesario. Si el impedimento pone en riesgo el objetivo del Sprint, se lo comunica al Product Owner para replanificar. El Scrum Master no resuelve el problema técnico él mismo: elimina lo que impide que el equipo avance.

---

## 2. Requisitos y Modelado

**Requisito Funcional (RF-01):**
> El sistema debe permitir que el paciente reserve un turno eligiendo especialidad, profesional, fecha y horario disponible, y debe enviarle una confirmación por correo electrónico.

*Justificación:* es **funcional** porque describe **qué hace el sistema**: un servicio o comportamiento concreto que el usuario puede ejecutar, con entradas (especialidad, fecha, horario) y una salida (turno reservado y confirmación).

**Requisito No Funcional (RNF-01):**
> El sistema debe responder a la búsqueda de turnos disponibles en menos de 2 segundos con hasta 200 usuarios concurrentes, y debe estar disponible el 99 % del tiempo mensual.

*Justificación:* es **no funcional** porque no agrega una funcionalidad nueva, sino que define **cómo** debe comportarse el sistema: una **restricción de calidad** de rendimiento y disponibilidad. Además es medible, así que se puede verificar con pruebas.

**Diagrama UML:** usaría un **Diagrama de Secuencia**. Es un diagrama de interacción que muestra los **mensajes intercambiados entre participantes en orden temporal**. El tiempo avanza de arriba hacia abajo y cada participante (Paciente, Sistema de Turnos y Pasarela de Pago) tiene su línea de vida. Por ejemplo:

```
Paciente -> Sistema de Turnos : confirmarConsulta(turno)
Sistema de Turnos -> Pasarela de Pago : procesarPago(monto, datos)
Pasarela de Pago --> Sistema de Turnos : pagoAprobado / pagoRechazado
Sistema de Turnos --> Paciente : turnoConfirmado (o error de pago)
```

---

## 3. Arquitectura, Testing y Deuda Técnica

**Patrón MVC – Responsabilidad del Controlador:**
El Controlador **recibe la solicitud del usuario** (un clic, el envío de un formulario o una petición HTTP a una ruta) y **actúa como intermediario** entre la Vista y el Modelo:
1. Interpreta la solicitud y valida los datos de entrada.
2. Invoca al **Modelo** para que ejecute la lógica de negocio o acceda a los datos (por ejemplo, `crearTurno()`).
3. Con el resultado, **elige qué Vista mostrar** y le pasa los datos necesarios (por ejemplo, la pantalla "Turno confirmado" o un mensaje de error).

El Controlador no contiene la lógica de negocio, que está en el Modelo, ni la presentación, que está en la Vista. Solo coordina el flujo entre ambos.

**Prueba unitaria vs. prueba funcional:**

| | Prueba unitaria | Prueba funcional |
|---|---|---|
| **Qué prueba** | Una unidad aislada de código (una función, un método o una clase). | Una funcionalidad completa del sistema, desde el punto de vista del usuario. |
| **Enfoque** | Caja blanca: verifica que el código interno funcione bien. | Caja negra: verifica que el sistema cumpla el requisito, sin mirar el código. |
| **Quién y cuándo** | La escriben los desarrolladores; se automatiza y se ejecuta muy seguido (por ejemplo, en el pipeline de CI). | Se basa en los requisitos y criterios de aceptación; puede ser manual o automatizada. |
| **Ejemplo** | Verificar que `validarFecha("2025-01-15")` devuelva error por ser una fecha pasada. | Reservar un turno desde la pantalla y comprobar que aparece en el listado con la confirmación. |

**Riesgo de la deuda técnica sin gestionar:**
La deuda técnica son los atajos o malas decisiones técnicas que se toman para entregar más rápido: código duplicado, falta de pruebas, diseño improvisado. Funciona como un préstamo que genera **"intereses"**. Si se acumula sin gestionarla:
- Cada cambio nuevo se vuelve **más lento y costoso**, y la velocidad del equipo cae.
- Aumentan los **errores y regresiones**, porque el código es frágil y difícil de entender.
- El sistema se vuelve **difícil de mantener y de escalar**. En el peor caso, hay que reescribirlo, lo que pone en riesgo plazos, presupuesto y calidad.

Para gestionarla se puede refactorizar de forma continua, incluir tareas de deuda en el Product Backlog y mantener pruebas automatizadas.

---

## 4. DevOps y CI/CD

**Integración Continua (CI):** los desarrolladores **integran sus cambios al repositorio compartido con frecuencia**, por ejemplo con cada push o pull request a `main`. Cada integración dispara un proceso automático que **compila el proyecto y ejecuta las pruebas**. Así los errores y conflictos se detectan enseguida, cuando todavía son chicos y fáciles de corregir, y no al final del proyecto.

**Entrega Continua (CD):** es el paso siguiente a la CI. Cada cambio que pasa las pruebas se **empaqueta automáticamente y queda listo para desplegarse** en cualquier momento, por ejemplo en un entorno de staging o producción. El paso final a producción puede requerir una aprobación manual; si también se automatiza, se habla de *Despliegue Continuo*.

**Diferencia en pocas palabras:** la CI asegura que el código **se integra y funciona** (build y tests); la CD asegura que ese código **siempre esté listo para entregarse** al usuario.

**Qué aporta Docker:**
- **Portabilidad y consistencia:** la aplicación se empaqueta en una **imagen** con todas sus dependencias, así que corre igual en la máquina del desarrollador, en el servidor de CI y en producción. Se elimina el clásico "en mi máquina funciona".
- **Artefacto único y versionado:** el pipeline construye la imagen una sola vez, la etiqueta (por ejemplo `usuario/turnos-medicos:1.0`) y la publica en un registro como **Docker Hub**. Esa misma imagen es la que se prueba y la que se despliega.
- **Despliegues rápidos y reproducibles:** levantar, escalar o volver a una versión anterior es tan simple como ejecutar un contenedor con otro tag. Los contenedores son livianos y arrancan en segundos.
- **Aislamiento:** cada servicio corre en su propio contenedor, sin conflictos de versiones con otras aplicaciones.
