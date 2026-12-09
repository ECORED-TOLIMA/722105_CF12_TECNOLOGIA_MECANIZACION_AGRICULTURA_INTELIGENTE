<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema7-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 7
        h1 Listas de chequeo para la planeación de labores
      
      .row.justify-content-center
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido.order-lg-2
                p.mb-0 Las listas de chequeo son herramientas que permiten organizar y verificar la información necesaria antes de iniciar las labores agrícolas mecanizadas. Su uso facilita la revisión de las condiciones del terreno, la disponibilidad de maquinaria, los implementos y los recursos requeridos para desarrollar la operación.
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t7/img-02.svg', alt='')
                  .col
                    p.mb-0 En la planeación de labores de preparación y nivelación de suelos, estas listas contribuyen a identificar aspectos pendientes, prevenir omisiones y tomar decisiones oportunas antes de movilizar los equipos al lote.

              .col-lg-5.col-12.recurso-presupuesto__imagen.order-lg-1
                img(src='@/assets/curso/temas/t7/img-01.png', alt='')
      
      Separador

      #t_7_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 7.1 Características y elaboración de listas de chequeo

      p.mb-4 Una lista de chequeo es un instrumento de verificación que contiene una serie de aspectos o requisitos que deben revisarse durante una actividad. Puede elaborarse en formato físico o digital y adaptarse al tipo de labor, las características del terreno y los recursos disponibles.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Las características de una lista de chequeo son:
      
      .row.justify-content-center.mb-3
        .col.col-lg-6.col-12.order-lg-2.order-2
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="1" titulo="Claridad")
              .col-12.mb-0
                p.mb-0 Los aspectos que se deben verificar se presentan de manera sencilla y comprensible.
            .row(numero="2" titulo="Organización")
              .col-12.mb-0
                p.mb-0 Los ítems se agrupan según el tipo de información o actividad.
            .row(numero="3" titulo="Pertinencia")
              .col-12.mb-0
                p.mb-0 Incluye aspectos relacionados con la labor que se va a realizar.
            .row(numero="4" titulo="Facilidad de uso")
              .col-12.mb-0
                p.mb-0 Permite registrar rápidamente el resultado de cada verificación.
            .row(numero="5" titulo="Actualización")
              .col-12.mb-0
                p.mb-0 Puede ajustarse cuando cambian las condiciones del terreno, la maquinaria o los procedimientos.
        .col.col-lg-6.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t7/img-03.png', alt='')
      
      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para elaborar una lista de chequeo se recomienda:

      .row.justify-content-center.mb-4.recurso-lista-muestreo-verde
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          ol.lista-ol--cuadro.lista-ol--separador.recurso-lista-muestreo__cajon__verde
            li
              .lista-ol--cuadro__vineta
                span 1
              | Definir la labor mecanizada que se va a planear.
            li
              .lista-ol--cuadro__vineta
                span 2
              | Identificar las condiciones y los requisitos que deben verificarse.
            li
              .lista-ol--cuadro__vineta
                span 3
              | Organizar los aspectos por categorías, como terreno, maquinaria, implementos y recursos.
            li
              .lista-ol--cuadro__vineta
                span 4
              | Establecer opciones de respuesta, por ejemplo: cumple, no cumple o no aplica.
            li
              .lista-ol--cuadro__vineta
                span 5
              | Incluir un espacio para observaciones y acciones pendientes.
            li.mb-0
              .lista-ol--cuadro__vineta
                span 6
              | Revisar y actualizar la lista según las condiciones de la operación.

        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t7/img-04.png', alt='')

      p.mb-0 Una lista de chequeo debe responder a las necesidades de la labor y facilitar la toma de decisiones. No sustituye la evaluación técnica del terreno ni las instrucciones del fabricante, sino que sirve como apoyo para realizar una verificación ordenada.

      Separador

      #t_7_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 7.2 Verificación de las condiciones del terreno, maquinaria y recursos

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t7/img-05.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") Antes de iniciar las labores mecanizadas, es necesario comprobar que el terreno, la maquinaria, los implementos y los recursos estén disponibles y sean adecuados para la operación planeada.

      p.mb-4 La siguiente tabla presenta algunos aspectos que pueden incluirse en una lista de chequeo previa a la preparación o nivelación del suelo:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 16.
            span Aspectos para la verificación previa de labores mecanizadas
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Aspecto por verificar
                  th(data-aos="fade-down") Criterio de revisión
              tbody
                tr
                  td(data-aos="fade-down") Identificación del lote
                  td(data-aos="fade-down") Confirmar el área, los límites y la ubicación del terreno.
                tr
                  td(data-aos="fade-down") Condiciones del suelo
                  td(data-aos="fade-down") Revisar humedad, textura, estructura y presencia de compactación que pueda afectar la labor.
                tr
                  td(data-aos="fade-down") Pendiente y topografía
                  td(data-aos="fade-down") Identificar inclinaciones, irregularidades y condiciones que puedan limitar la operación.
                tr
                  td(data-aos="fade-down") Cobertura y obstáculos
                  td(data-aos="fade-down") Reconocer residuos vegetales, piedras, árboles, cercas u otros elementos que interfieran con el trabajo.
                tr
                  td(data-aos="fade-down") Accesos y circulación
                  td(data-aos="fade-down") Verificar rutas de entrada, salida y desplazamiento de la maquinaria.
                tr
                  td(data-aos="fade-down") Maquinaria
                  td(data-aos="fade-down") Confirmar disponibilidad, estado general y correspondencia con la labor planeada.
                tr
                  td(data-aos="fade-down") Implementos
                  td(data-aos="fade-down") Revisar compatibilidad, configuración y condiciones de uso.
                tr
                  td(data-aos="fade-down") Recursos
                  td(data-aos="fade-down") Comprobar disponibilidad de combustible, personal, herramientas y materiales requeridos.
                tr
                  td(data-aos="fade-down") Información técnica
                  td(data-aos="fade-down") Consultar la planeación, los mapas, los registros del lote y los manuales correspondientes.
                tr
                  td(data-aos="fade-down") Condiciones ambientales y de seguridad
                  td(data-aos="fade-down") Identificar restricciones que puedan afectar el inicio o desarrollo de la operación.

      p.mb-4 La verificación debe registrarse de acuerdo con el formato establecido. Cuando se identifiquen condiciones que puedan afectar la operación, se deben documentar las observaciones y definir las acciones necesarias antes de iniciar la labor.

      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") El uso de listas de chequeo contribuye a mejorar la organización de las actividades, facilitar la coordinación de los recursos y reducir omisiones durante la planeación de las labores agrícolas mecanizadas.

</template>

<script>
export default {
  name: 'Tema7',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
