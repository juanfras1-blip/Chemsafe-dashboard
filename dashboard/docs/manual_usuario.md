# Manual de Usuario - Dashboard Gestión Almacén Productos Químicos

## Tabla de Contenidos

1. [Introducción](#introducción)
2. [Requisitos del Sistema](#requisitos-del-sistema)
3. [Instalación y Configuración](#instalación-y-configuración)
4. [Descripción General del Sistema](#descripción-general-del-sistema)
5. [Módulos del Sistema](#módulos-del-sistema)
   - [Panel Principal](#panel-principal)
   - [Gestión de Inventario](#gestión-de-inventario)
   - [Seguridad](#seguridad)
   - [Reportes](#reportes)
   - [Alertas](#alertas)
6. [Procedimientos Operativos](#procedimientos-operativos)
7. [Mantenimiento del Sistema](#mantenimiento-del-sistema)
8. [Soporte Técnico](#soporte-técnico)

## Introducción

El Dashboard de Gestión de Almacén de Productos Químicos es una aplicación web diseñada para facilitar el control y seguimiento de inventario de sustancias químicas, garantizando el cumplimiento de normativas de seguridad y proporcionando herramientas eficientes para la administración del almacén.

### Características Principales

- **Gestión completa de inventario**: Registro, edición y eliminación de productos químicos
- **Control de seguridad**: Seguimiento de fechas de vencimiento y alertas automatizadas
- **Reportes detallados**: Generación de informes en múltiples formatos
- **Sistema de alertas**: Notificaciones automáticas para situaciones críticas
- **Interfaz intuitiva**: Diseño responsive y fácil de usar
- **Almacenamiento local**: Persistencia de datos en el navegador

## Requisitos del Sistema

### Requisitos Mínimos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para las fuentes de iconos)
- Pantalla de resolución mínima 1024x768
- JavaScript habilitado

### Navegadores Compatibles
- Google Chrome 90+
- Mozilla Firefox 88+
- Safari 14+
- Microsoft Edge 90+

## Instalación y Configuración

### Paso 1: Descarga del Sistema
1. Descargue el archivo ZIP del dashboard
2. Extraiga el contenido en una carpeta local
3. Asegúrese de que la estructura de carpetas se mantenga intacta

### Paso 2: Configuración Inicial
1. Abra el archivo `index.html` en su navegador web
2. El sistema cargará automáticamente con datos de ejemplo
3. Los datos se almacenan localmente en su navegador

### Paso 3: Personalización
Para personalizar el sistema:
- Edite el archivo `js/dashboard.js` para modificar configuraciones
- Cambie los colores en el archivo `css/styles.css`
- Actualice la información de contacto en la sección de seguridad

## Descripción General del Sistema

### Arquitectura
El sistema está construido con:
- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos y responsive
- **JavaScript ES6+**: Lógica de programación
- **LocalStorage**: Persistencia de datos

### Interfaz Principal
La interfaz se divide en:
1. **Header**: Información del sistema y perfil de usuario
2. **Navegación**: Pestañas para acceder a diferentes módulos
3. **Contenido Principal**: Área dinámica según la pestaña seleccionada
4. **Notificaciones**: Sistema de alertas y mensajes

## Módulos del Sistema

### Panel Principal

El panel principal proporciona una visión general del estado del almacén:

#### Estadísticas en Tiempo Real
- **Total de Productos**: Número de productos registrados
- **En Stock**: Productos con cantidad adecuada
- **Stock Bajo**: Productos que necesitan reabastecimiento
- **Por Vencer**: Productos próximos a su fecha de vencimiento

#### Actividades Recientes
Tabla que muestra las últimas acciones realizadas en el sistema:
- Fecha y hora de la acción
- Producto afectado
- Tipo de acción (ingreso/salida)
- Usuario que realizó la acción

#### Gráficos de Distribución
Visualización de la distribución de productos por categoría química.

### Gestión de Inventario

Este módulo permite administrar todos los productos químicos del almacén.

#### Agregar Nuevo Producto
1. Complete el formulario con los siguientes datos:
   - **Nombre del Producto**: Identificación comercial
   - **Fórmula Química**: Notación química estándar
   - **Categoría**: Clasificación química (Ácido, Base, etc.)
   - **Cantidad**: Unidades físicas disponibles
   - **Unidad**: Sistema de medida (kg, L, g, mL)
   - **Ubicación**: Localización física en el almacén
   - **Stock Mínimo/Máximo**: Umbrales de alerta
   - **Fecha de Vencimiento**: Control de caducidad
   - **Número CAS**: Identificación química única
   - **Observaciones**: Notas adicionales

2. Haga clic en "Agregar Producto" para registrar

#### Búsqueda y Filtrado
- **Búsqueda por texto**: Busque por nombre o fórmula química
- **Filtro por categoría**: Seleccione tipo de producto
- **Filtro por estado**: Filtre por situación del stock

#### Editar Producto
1. Localice el producto en la tabla
2. Haga clic en el botón "Editar"
3. Modifique los campos necesarios
4. Guarde los cambios

#### Eliminar Producto
1. Seleccione el producto a eliminar
2. Confirme la acción en el diálogo de confirmación

### Seguridad

Este módulo gestiona todos los aspectos relacionados con la seguridad química.

#### Hojas de Datos de Seguridad (HDS)
- **Subida de documentos**: Adjunte archivos HDS en PDF
- **Gestión de versiones**: Control de actualizaciones
- **Acceso rápido**: Enlaces directos a documentos

#### Reporte de Incidentes
Para registrar un incidente:
1. **Fecha del Incidente**: Momento exacto del evento
2. **Tipo de Incidente**: Clasificación (Derrame, Exposición, Incendio, Fuga, Otro)
3. **Severidad**: Nivel de impacto (Baja, Media, Alta, Crítica)
4. **Descripción**: Detalles completos del evento

El sistema automáticamente:
- Genera alertas de emergencia para incidentes graves
- Notifica al personal designado
- Crea registro para seguimiento

#### Contactos de Emergencia
Información de contacto rápida para:
- Servicios de emergencia (911)
- Hospital más cercano
- Cuerpo de bomberos
- Médico toxicólogo

### Reportes

Generación de informes detallados para análisis y toma de decisiones.

#### Tipos de Reporte
- **Inventario Completo**: Lista total de productos
- **Productos por Vencer**: Análisis de fechas de caducidad
- **Stock Bajo**: Productos necesitando reabastecimiento
- **Movimientos del Mes**: Registro de entradas y salidas
- **Incidentes**: Historial de eventos de seguridad

#### Opciones de Exportación
- **PDF**: Formato para impresión y presentación
- **Excel**: Para análisis detallado en hojas de cálculo
- **CSV**: Para importación en otros sistemas

#### Parámetros Personalizables
- **Rango de fechas**: Periodo específico de análisis
- **Filtros**: Segmentación por categoría o estado
- **Formato**: Elección según destino del informe

### Alertas

Sistema inteligente de notificaciones preventivas.

#### Configuración de Alertas
Personalice las notificaciones según:
- **Tipo de Alerta**: Vencimiento, Stock, Temperatura, Seguridad
- **Umbral**: Número de días para alertas de vencimiento
- **Frecuencia**: Diario, Semanal, Mensual
- **Email**: Destinatario de notificaciones

#### Alertas Automáticas
El sistema genera automáticamente alertas para:
- Productos próximos a vencer (< 30 días)
- Stock por debajo del mínimo
- Temperaturas anormales
- Incidentes reportados

#### Gestión de Alertas
- Visualización de alertas activas
- Historial completo de notificaciones
- Acciones correctivas sugeridas
- Estado de resolución

## Procedimientos Operativos

### Ingreso de Productos

1. **Verificación de Documentación**
   - Confirmar hoja de datos de seguridad (HDS)
   - Validar certificados de calidad
   - Revisar fecha de vencimiento

2. **Registro en Sistema**
   - Completar todos los campos obligatorios
   - Adjuntar documentación digital
   - Asignar ubicación física

3. **Control de Calidad**
   - Verificar integridad del envase
   - Confirmar etiquetado correcto
   - Documentar condiciones de recepción

### Control de Inventario

#### Verificaciones Diarias
- Revisar productos próximos a vencer
- Confirmar niveles de stock críticos
- Actualizar movimientos del día

#### Auditorías Semanales
- Conteo físico de productos críticos
- Verificación de ubicaciones
- Revisión de documentación

#### Análisis Mensual
- Tendencias de consumo
- Proyecciones de reabastecimiento
- Evaluación de seguridad

### Manejo de Incidentes

#### Procedimiento de Respuesta
1. **Evaluación Inicial**
   - Identificar tipo y severidad
   - Activar protocolo de emergencia
   - Evacuar área si es necesario

2. **Reporte Inmediato**
   - Registrar incidente en sistema
   - Notificar a autoridades correspondientes
   - Documentar medidas tomadas

3. **Seguimiento**
   - Investigación de causas
   - Implementación de medidas correctivas
   - Actualización de procedimientos

## Mantenimiento del Sistema

### Respaldo de Datos
- **Frecuencia**: Semanal
- **Método**: Exportación de datos en CSV
- **Almacenamiento**: Nube y disco local
- **Retención**: 5 años

### Actualización del Sistema
- **Versiones**: Revisar actualizaciones mensuales
- **Navegadores**: Mantener versiones actualizadas
- **Seguridad**: Aplicar parches de seguridad

### Limpieza de Datos
- **Archivado**: Productos inactivos después de 1 año
- **Eliminación**: Registros antiguos después de 5 años
- **Optimización**: Mantenimiento de base de datos trimestral

## Soporte Técnico

### Contactos de Soporte
- **Email**: soporte@chemsafe.com
- **Teléfono**: +1-800-CHEMSAFE
- **Horario**: Lunes a Viernes, 8:00 AM - 6:00 PM

### Niveles de Soporte
- **Nivel 1**: Problemas básicos de uso
- **Nivel 2**: Errores de funcionamiento
- **Nivel 3**: Desarrollo y personalizaciones

### Tiempos de Respuesta
- **Crítico**: 2 horas
- **Alto**: 8 horas
- **Medio**: 24 horas
- **Bajo**: 48 horas

### Recursos Adicionales
- **Base de Conocimiento**: www.chemsafe.com/kb
- **Video Tutoriales**: Canal YouTube ChemSafe
- **Foro de Usuarios**: community.chemsafe.com

---

## Apéndice A: Glosario de Términos

- **HDS**: Hoja de Datos de Seguridad
- **CAS**: Chemical Abstracts Service
- **MSDS**: Material Safety Data Sheet
- **Pictograma**: Símbolo gráfico de peligro
- **NFPA**: National Fire Protection Association
- **GHS**: Globally Harmonized System

## Apéndice B: Categorías Químicas

### Ácidos
Sustancias con pH < 7, capaces de donar iones hidrógeno.

### Bases
Sustancias con pH > 7, capaces de aceptar iones hidrógeno.

### Oxidantes
Compuestos que pueden causar combustión de otros materiales.

### Inflamables
Sustancias que se encienden fácilmente en presencia de fuente de ignición.

### Tóxicos
Compuestos que causan efectos adversos a la salud.

### Corrosivos
Sustancias que destruyen materiales vivos por contacto químico.

---

**Versión del Documento**: 1.0  
**Fecha de Actualización**: Enero 2024  
**Elaborado por**: Equipo ChemSafe

© 2024 ChemSafe Dashboard. Todos los derechos reservados.