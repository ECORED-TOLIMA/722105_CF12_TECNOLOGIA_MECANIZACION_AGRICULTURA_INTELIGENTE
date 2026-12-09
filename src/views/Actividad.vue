<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Misión suelo fértil',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> reconocer las características y propiedades del suelo, los procedimientos de muestreo, las prácticas de conservación y los criterios técnicos para planear labores mecanizadas de preparación y nivelación de terrenos agrícolas, considerando el manejo sostenible, la normativa ambiental y las medidas de seguridad y salud en el trabajo.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO.',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Por qué el suelo es fundamental para la producción agrícola?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Porque sirve únicamente para sostener la maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Porque proporciona condiciones para el desarrollo de los cultivos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Porque impide el movimiento del agua.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Porque está compuesto solamente por minerales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            '¿Cuál de los siguientes elementos forma parte de los componentes del suelo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente rocas compactas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Solo agua y aire.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Minerales, materia orgánica, agua y aire.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Solamente raíces y organismos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            '¿Cuál propiedad se relaciona con el tamaño de las partículas del suelo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Textura.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Pendiente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Drenaje.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Profundidad efectiva.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto: '¿Qué permite determinar el muestreo del suelo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El color de la maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La velocidad del tractor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El número de trabajadores de la finca.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Las condiciones y propiedades del suelo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            '¿Qué se debe hacer al recolectar submuestras de una misma unidad homogénea?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mezclarlas con muestras de cualquier otro lote.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Mezclarlas para obtener una muestra compuesta representativa.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Desechar todas las submuestras menos una.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Agregar fertilizante antes de enviarlas al análisis.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto: '¿Qué describe la variabilidad espacial del suelo?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los cambios de humedad durante un solo día.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La cantidad de maquinaria disponible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Las diferencias del suelo entre lugares de un terreno.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El cambio de cultivo entre años.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            '¿Cuál es una función de los mapas de suelos en la planeación agrícola?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Representar información sobre las características y distribución del suelo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Reemplazar toda inspección del terreno.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Garantizar que todos los sectores sean iguales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Determinar automáticamente el mantenimiento del tractor.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            '¿Qué proceso consiste en el desprendimiento y transporte de partículas del suelo?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nivelación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Muestreo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Enmienda.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Erosión.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto: '¿Cuál práctica contribuye a prevenir la erosión del suelo?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Retirar toda la cobertura vegetal.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Mantener cobertura vegetal y organizar labores según el terreno.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Realizar pasadas innecesarias de maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Trabajar siempre en el sentido de la pendiente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            '¿Cuál es el propósito de una enmienda o correctivo del suelo?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aumentar siempre la velocidad de la maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar la necesidad de analizar el suelo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Mejorar determinadas condiciones del suelo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Sustituir todas las prácticas de conservación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            '¿Qué debe considerarse antes de seleccionar una labor de preparación del suelo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Las condiciones del terreno y los requerimientos del cultivo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Únicamente el color del tractor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La preferencia personal del operador sin evaluación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Realizar todas las labores disponibles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto: '¿Cuándo se recomienda considerar el subsolado?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'En todos los terrenos como labor obligatoria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cuando se desea retirar toda la cobertura vegetal.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solo para nivelar la superficie.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Cuando se identifica una capa compactada que requiere intervención.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            '¿Qué permite organizar el rumbo de labor y las pasadas de maquinaria?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aumentar las vueltas sin necesidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Planificar recorridos y mejorar la cobertura del terreno.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Ignorar los obstáculos del lote.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Evitar toda inspección de la operación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            '¿Qué información es útil registrar en la planeación de labores mecanizadas?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo el nombre del operador.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente la marca del tractor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Condiciones del lote, labores, maquinaria y recursos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Datos ajenos a la actividad agrícola.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            '¿Qué precaución es importante al trabajar en terrenos en ladera?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Evaluar la pendiente y la seguridad antes de usar maquinaria.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Utilizar cualquier equipo sin consultar sus límites.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Aumentar la velocidad para terminar rápido.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Ignorar el acceso y las posibilidades de maniobra.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            '¿Qué información puede encontrarse en un plano de nivelación?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente el nombre de la finca.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La lista de alimentos del personal.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La marca y el modelo del tractor.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Curvas de nivel, cotas y puntos de referencia.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto: '¿Cómo se calcula la pendiente porcentual de un terreno?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Distancia horizontal dividida por diferencia de altura, por 100.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Diferencia de altura dividida por distancia horizontal, por 100.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Diferencia de altura más distancia horizontal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Distancia horizontal menos diferencia de altura.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Para qué sirven las listas de chequeo antes de una labor mecanizada?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Reemplazar la capacitación del operador.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar la necesidad de inspeccionar el terreno.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Verificar aspectos importantes y detectar omisiones.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Garantizar que nunca ocurran fallas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            '¿Qué busca la normativa ambiental en las labores de preparación y nivelación del suelo?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Promover el uso indiscriminado de maquinaria.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Evitar toda actividad agrícola.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Permitir la contaminación del terreno.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Proteger los recursos naturales y prevenir el deterioro del suelo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            '¿Qué criterio debe orientar la selección y el uso de elementos de protección personal (EPP)?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La evaluación de los riesgos de la actividad.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El color favorito del trabajador.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Usar siempre los mismos elementos para todas las labores.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Reemplazar todas las medidas de prevención.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia la comprensión de los conceptos sobre el suelo y la planeación de labores mecanizadas, considerando su conservación, el manejo sostenible y la seguridad en las operaciones agrícolas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
