<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema6-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 6
        h1 Planeación del proceso de nivelación de terrenos agrícolas
      
      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t6/img-01.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 La nivelación de terrenos agrícolas consiste en modificar las irregularidades de la superficie mediante movimientos de tierra, con el propósito de obtener una configuración adecuada para el establecimiento y manejo de los cultivos. Esta labor puede contribuir a mejorar la distribución del agua, facilitar el tránsito de maquinaria y favorecer el desarrollo de las actividades agrícolas.

      p.mb-0 La planeación del proceso requiere evaluar la topografía del lote, identificar las diferencias de altura, definir la pendiente requerida y determinar los recursos necesarios. La nivelación no siempre busca dejar el terreno completamente plano; en algunos sistemas productivos se requiere conservar o establecer una pendiente controlada para favorecer el drenaje y evitar acumulaciones de agua.

      Separador

      #t_6_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 6.1 Pendiente y técnicas de nivelación

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono3
            img(src='@/assets/curso/temas/t6/img-02.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto3
            p.mb-0(data-aos="fade-down") La pendiente corresponde a la inclinación de la superficie del terreno respecto a la horizontal. Se expresa generalmente en porcentaje o en grados y permite determinar las condiciones de escorrentía, drenaje y desplazamiento de la maquinaria.

      .recurso-calculo-pendiente.mb-4
        .row.g-3.align-items-stretch
          .col-xl-9.col-12.d-flex
            .recurso-calculo-pendiente__contenido

              p.mb-2 La pendiente porcentual se calcula relacionando la diferencia vertical de altura entre dos puntos con la distancia horizontal que los separa. Para calcularla, se utiliza la siguiente fórmula:

              .recurso-calculo-pendiente__formula.recurso-calculo-pendiente__formula--principal.mb-4
                span Pendiente (%) =
                .recurso-calculo-pendiente__fraccion
                  span.recurso-calculo-pendiente__numerador Diferencia de altura
                  span.recurso-calculo-pendiente__denominador Distancia horizontal
                span × 100

              p.mb-3 Por ejemplo, si entre dos puntos existe una diferencia de altura de 2 m y una distancia horizontal de 100 m, el cálculo es:

              .recurso-calculo-pendiente__formula.mb-4
                .recurso-calculo-pendiente__fraccion
                  span.recurso-calculo-pendiente__numerador 2 m
                  span.recurso-calculo-pendiente__denominador 100 m
                span × 100 = 2 %

              p.mb-0 Por tanto, la pendiente del terreno es del 2 %.
          .col-xl-3.d-none.d-xl-block
            figure.recurso-calculo-pendiente__imagen.mb-0
              img(src='@/assets/curso/temas/t6/img-03.png', alt='')

      p.mb-4 Las técnicas de nivelación se seleccionan según la extensión del terreno, las diferencias de altura, el tipo de suelo, la disponibilidad de equipos y el propósito de la operación. A continuación, se presentan algunas de las técnicas utilizadas en la nivelación de terrenos agrícolas:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 15.
            span Técnicas de nivelación
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Técnica
                  th(data-aos="fade-down") Características y aplicación
              tbody
                tr
                  td(data-aos="fade-down") Nivelación convencional
                  td(data-aos="fade-down") Se realiza con equipos de movimiento de tierra y control topográfico para corregir irregularidades de la superficie.
                tr
                  td(data-aos="fade-down") Nivelación con control láser
                  td(data-aos="fade-down") Utiliza un sistema láser que permite controlar la altura de trabajo de los implementos y mejorar la precisión de la nivelación.
                tr
                  td(data-aos="fade-down") Nivelación con control GPS o GNSS
                  td(data-aos="fade-down") Emplea información de posicionamiento y modelos digitales del terreno para orientar el movimiento de tierra y controlar la superficie proyectada.
                tr
                  td(data-aos="fade-down") Nivelación de precisión
                  td(data-aos="fade-down") Busca obtener una superficie con diferencias de altura reducidas y pendientes definidas, especialmente en sistemas agrícolas que requieren control del agua.

      p.mb-0 La elección de la técnica debe considerar la precisión requerida, el volumen de tierra que se necesita mover y las condiciones de operación. Una nivelación adecuada permite mejorar el aprovechamiento del terreno y reducir problemas relacionados con el drenaje y la distribución del agua.

      Separador

      #t_6_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 6.2 Interpretación de planos y replanteo del terreno

      p.mb-4 Los planos de nivelación representan las condiciones topográficas del terreno y permiten establecer las modificaciones necesarias para obtener la superficie proyectada. Su interpretación facilita identificar diferencias de altura, pendientes, áreas de corte y relleno, así como la ubicación de puntos de referencia.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Los elementos básicos de un plano de nivelación son:

      .row.justify-content-center.cursor-pointer.mt-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t6/img-04.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Curvas de nivel
              p.mt-3.mb-0 Líneas que unen puntos con igual elevación. Su distribución permite reconocer la forma y la inclinación del terreno.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t6/img-05.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Cotas
              p.mt-3.mb-0 Valores numéricos que indican la altura de un punto respecto a un nivel de referencia.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t6/img-06.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Escala
              p.mt-3.mb-0 Relación entre las dimensiones representadas en el plano y las dimensiones reales del terreno.

      .row.justify-content-center.cursor-pointer.mt-4(data-aos="fade-down")
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t6/img-07.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Puntos de referencia
              p.mt-3.mb-0 Ubicaciones utilizadas para establecer y controlar las alturas durante el trabajo.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t6/img-08.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Pendiente proyectada
              p.mt-3.mb-0 Inclinación definida para la superficie que se desea obtener.

        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t6/img-09.png")
            .crd_hover_txt--body
              .row.align-items-center.g-0
                .col-auto.pe-3
                  .crd_hover_txt--icono
                    i.fas.fa-chevron-up
                .col
                  p.mb-0
                    b Áreas de corte y relleno
              p.mt-3.mb-0 Sectores donde se debe retirar o incorporar tierra para alcanzar las cotas proyectadas.

      p.mb-4 El replanteo consiste en trasladar al terreno la información definida en el plano, mediante la ubicación y señalización de puntos, líneas y referencias que orientan la ejecución de la nivelación.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para realizarlo se pueden seguir estos pasos:

      .BG06.BG06-cols6.BG06--labores-t4.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t6/img-10.png", alt="alt")
          .col-lg-8 
            SlyderF.custom.color-acento-botones(columnas="col-lg-4 col-xl-4")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t6/img-11.svg", alt="")
                p.text-center Revisar el plano y verificar las cotas, la escala y la pendiente proyectada.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t6/img-12.svg", alt="")
                p.text-center Identificar los puntos de referencia y establecer un nivel de control.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t6/img-13.svg", alt="")
                p.text-center Ubicar en el terreno los puntos que deben conservarse, modificarse o utilizarse como referencia.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t6/img-14.svg", alt="")
                p.text-center Señalizar las áreas de corte y relleno, según la información disponible.

              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t6/img-15.svg", alt="")
                p.text-center Verificar las referencias antes de iniciar el movimiento de tierra.

      p.mb-0 El replanteo permite orientar la operación de nivelación y reducir errores en la ejecución. Cuando se utilizan equipos con control láser o GPS/GNSS, la información del plano puede integrarse al sistema de control de la maquinaria, de acuerdo con las especificaciones técnicas.

      Separador

      #t_6_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 6.3 Procedimientos y aplicaciones de la nivelación agrícola

      p.mb-4 La nivelación agrícola se desarrolla mediante una secuencia de actividades que permite organizar el movimiento de tierra, controlar las alturas y verificar que la superficie obtenida corresponda con las condiciones proyectadas.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") El procedimiento general es:

      .row.g-3.mb-4.tema2-practicas-suelo
        .col-lg-6.col-12
          .tema2-practicas-suelo__tarjeta
            img.tema2-practicas-suelo__icono(src='@/assets/curso/temas/t6/img-16.svg', alt='')
            .tema2-practicas-suelo__contenido
              h4 Evaluación del terreno
              p.mb-0 Analizar la topografía, las características del suelo, el drenaje, la cobertura vegetal y las condiciones de acceso.

        .col-lg-6.col-12
          .tema2-practicas-suelo__tarjeta
            img.tema2-practicas-suelo__icono(src='@/assets/curso/temas/t6/img-17.svg', alt='')
            .tema2-practicas-suelo__contenido
              h4 Levantamiento topográfico
              p.mb-0 Determinar las alturas y las diferencias de nivel mediante equipos de medición apropiados.

        .col-lg-6.col-12
          .tema2-practicas-suelo__tarjeta
            img.tema2-practicas-suelo__icono(src='@/assets/curso/temas/t6/img-18.svg', alt='')
            .tema2-practicas-suelo__contenido
              h4 Diseño de la superficie
              p.mb-0 Establecer las cotas, la pendiente y la configuración que se requiere para el terreno.

        .col-lg-6.col-12
          .tema2-practicas-suelo__tarjeta
            img.tema2-practicas-suelo__icono(src='@/assets/curso/temas/t6/img-19.svg', alt='')
            .tema2-practicas-suelo__contenido
              h4 Planeación del movimiento de tierra
              p.mb-0 Identificar las áreas de corte y relleno, estimar los recursos y organizar las rutas de operación.

        .col-lg-6.col-12
          .tema2-practicas-suelo__tarjeta
            img.tema2-practicas-suelo__icono(src='@/assets/curso/temas/t6/img-20.svg', alt='')
            .tema2-practicas-suelo__contenido
              h4 Ejecución de la nivelación
              p.mb-0 Realizar los movimientos de tierra con equipos e implementos adecuados, de acuerdo con el diseño y las condiciones del suelo.

        .col-lg-6.col-12
          .tema2-practicas-suelo__tarjeta
            img.tema2-practicas-suelo__icono(src='@/assets/curso/temas/t6/img-21.svg', alt='')
            .tema2-practicas-suelo__contenido
              h4 Verificación final
              p.mb-0 Comprobar las cotas y la pendiente obtenidas, identificar posibles irregularidades y determinar si se requieren ajustes.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La nivelación agrícola puede utilizarse para:

      .row.justify-content-center.g-0.mb-4.recurso-manual-equipo
        .col-xl-4.d-none.d-xl-flex.recurso-manual-equipo__col-imagen
          figure.recurso-manual-equipo__imagen.mb-0
            img(src='@/assets/curso/temas/t6/img-22.svg', alt='')

        .col-xl-6.col-12.recurso-manual-equipo__col-contenido
          .recurso-manual-equipo__cajon
            ul.lista-ul--color.recurso-manual-equipo__lista(data-aos="fade-down")
              li
                i.fas.fa-seedling
                p.mb-0 Mejorar la distribución del agua en sistemas de riego.
              li
                i.fas.fa-seedling
                p.mb-0 Favorecer el drenaje y reducir acumulaciones de agua en sectores del lote.
              li
                i.fas.fa-seedling
                p.mb-0 Facilitar el establecimiento y manejo de cultivos.
              li
                i.fas.fa-seedling
                p.mb-0 Mejorar las condiciones de tránsito y operación de la maquinaria.
              li
                i.fas.fa-seedling
                p.mb-0 Corregir irregularidades que dificultan las labores agrícolas.

      p.mb-4 La nivelación debe realizarse únicamente cuando las condiciones del terreno y las necesidades del sistema productivo lo justifiquen. Una intervención excesiva puede ocasionar pérdida de la capa superficial fértil, alteración de la estructura del suelo y costos innecesarios. Por ello, es fundamental planear el movimiento de tierra y verificar los resultados de acuerdo con criterios técnicos y de conservación del suelo.

</template>

<script>
export default {
  name: 'Tema6',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
