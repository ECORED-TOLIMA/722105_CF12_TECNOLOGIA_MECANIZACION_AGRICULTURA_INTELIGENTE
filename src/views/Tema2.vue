<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema2-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Muestreo y análisis de la variabilidad del suelo
      
      .bloque-texto-g.color-primario.tema2-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-02
        .bloque-texto-g__texto.p-4
          p(data-aos="fade-down") El suelo presenta diferencias en sus propiedades dentro de un mismo terreno, debido a factores como el relieve, el material de origen, las condiciones de drenaje, el manejo agrícola y las prácticas de cultivo. Estas variaciones pueden influir en el desarrollo de las plantas y en las condiciones para realizar las labores mecanizadas.
          br
          br
          p.mb-0(data-aos="fade-down") El muestreo del suelo permite obtener información sobre sus características mediante la recolección de pequeñas porciones que representan determinadas áreas del terreno. A partir de las muestras se pueden realizar análisis físicos y químicos que contribuyen a reconocer las condiciones del suelo y orientar su manejo.

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") El análisis de la variabilidad permite identificar diferencias en las propiedades del suelo y comprender que un terreno agrícola no siempre presenta condiciones uniformes. Esta información resulta útil para planear las labores de preparación y nivelación, definir áreas de manejo y seleccionar estrategias que favorezcan el uso eficiente de la maquinaria y la conservación del suelo.

      Separador

      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.1 Toma de muestras de suelo
      
      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido.order-lg-2
                p.mb-0 La toma de muestras de suelo es una actividad que consiste en recolectar pequeñas porciones de tierra de un terreno determinado, con el propósito de obtener información sobre sus propiedades y condiciones. Las muestras se utilizan para realizar análisis en laboratorio o evaluaciones específicas que permiten conocer aspectos relacionados con la fertilidad, la textura, la humedad y otras características del suelo.
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t2/img-03.svg', alt='')
                  .col
                    p.mb-0 Para que los resultados sean útiles, las muestras deben representar adecuadamente el área que se desea estudiar. Por esta razón, es necesario planear previamente el muestreo, teniendo en cuenta las características del terreno, el propósito del análisis y las condiciones que pueden generar diferencias en el suelo.

              .col-lg-5.col-12.recurso-presupuesto__imagen.order-lg-1
                img(src='@/assets/curso/temas/t2/img-02.png', alt='')

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") El muestreo permite:

      .tarjeta--container.row.mb-4.tema2-cinco-referentes
        .col-md.tarjeta.color-primario.verde-oscuro.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-04.svg', alt='')
          p.text-center #[b Reconocer las características físicas y químicas del suelo.]

        .col-md.tarjeta.color-primario.verde.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-05.svg', alt='')
          p.text-center #[b Identificar condiciones que pueden limitar el desarrollo de los cultivos.]

        .col-md.tarjeta.color-acento-botones.cafe.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-06.svg', alt='')
          p.text-center #[b Determinar necesidades de manejo, fertilización o aplicación de correctivos.]

        .col-md.tarjeta.color-acento-contenido.naranja.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-07.svg', alt='')
          p.text-center #[b Identificar diferencias entre sectores de un terreno.]

        .col-md.tarjeta.color-acento-contenido.rosa.p-5
          .row.justify-content-center.mb-4
            .col-7
              figure
                img(src='@/assets/curso/temas/t2/img-08.svg', alt='')
          p.text-center #[b Obtener información para la planeación de labores agrícolas mecanizadas.]

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Antes de realizar el muestreo, se deben considerar los siguientes criterios:

      .tarjeta.tarjeta--BG02.p-md-5.p-4.mb-4(data-aos="flip-down")
        .tarjeta.tarjeta--blanca.p-4.p-md-5
          PasosB.color-acento-botones 
            .row.justify-content-center.p-4(titulo="")
              .col-lg-6.order-lg-2.order-2
                h4 Propósito del muestreo
                p Se debe establecer qué información se requiere obtener. Por ejemplo, el muestreo puede realizarse para evaluar la fertilidad, conocer la textura, identificar problemas de salinidad o reconocer condiciones que puedan afectar la preparación del terreno.
              .col-lg-6.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-09.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-6.order-lg-2.order-2
                h4 Características del terreno
                p Es necesario reconocer las condiciones del área, considerando aspectos como el relieve, la pendiente, el tipo de suelo, el drenaje, los cultivos establecidos y las prácticas de manejo anteriores.
              .col-lg-6.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-10.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-6.order-lg-2.order-2
                h4 Delimitación del área
                p El terreno debe dividirse en unidades de muestreo relativamente homogéneas. Las áreas que presentan diferencias importantes en pendiente, color, textura, drenaje, uso o manejo deben analizarse por separado, cuando el objetivo del estudio lo requiera.
              .col-lg-6.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-11.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-6.order-lg-2.order-2
                h4 Profundidad de muestreo
                p La profundidad depende del propósito del análisis y del tipo de evaluación que se realizará. Por ello, debe establecerse antes de recolectar las muestras y mantenerse de manera uniforme dentro de cada unidad de muestreo.
              .col-lg-6.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-12.png', alt='')
            .row.justify-content-center.p-4(titulo="")
              .col-lg-6.order-lg-2.order-2
                h4 Representatividad de la muestra
                p La muestra debe reflejar, en la medida de lo posible, las condiciones del área estudiada. Para ello, se recolectan varias submuestras distribuidas en diferentes puntos de una unidad de muestreo, que pueden mezclarse para conformar una muestra compuesta cuando el análisis lo permita.
              .col-lg-6.col-10.order-lg-1.order-1.mb-lg-0.mb-4
                figure
                  img(src='@/assets/curso/temas/t2/img-13.png', alt='')

      p.mb-4 Los materiales utilizados dependen del tipo de suelo, la profundidad requerida y el procedimiento de muestreo. Entre los más comunes se encuentran:

      .row.justify-content-center.mb-4
        .col-12
          .recurso-herramientas-muestreo
            .recurso-herramientas-muestreo__layout
              .col-xl-7.col-12
                .recurso-herramientas-muestreo__contenido
                  ul.lista-ul--color.recurso-herramientas-muestreo__lista(data-aos="fade-down")
                    li
                      i.fas.fa-seedling
                      p.mb-0 Pala o palín.

                    li
                      i.fas.fa-seedling
                      p.mb-0 Barreno para muestreo de suelo.

                    li
                      i.fas.fa-seedling
                      p.mb-0 Recipiente limpio para reunir las submuestras.

                    li
                      i.fas.fa-seedling
                      p.mb-0 Bolsas o recipientes adecuados para conservar las muestras.

                    li
                      i.fas.fa-seedling
                      p.mb-0 Etiquetas para identificar cada muestra.

                    li
                      i.fas.fa-seedling
                      p.mb-0 Marcador permanente.

                    li
                      i.fas.fa-seedling
                      p.mb-0 Cinta métrica o instrumento para establecer la profundidad.

                    li
                      i.fas.fa-seedling
                      p.mb-0 Formato de registro de información.
              .col-xl-5.d-none.d-xl-block.recurso-herramientas-muestreo__col-imagen
                figure.recurso-herramientas-muestreo__imagen.mb-0
                  img(src='@/assets/curso/temas/t2/img-16.svg', alt='')

      .row.justify-content-center.align-items-stretch.g-3.mb-4
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t2/img-15.svg', alt='')

        .col-lg-9.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") Los instrumentos deben estar limpios y en condiciones adecuadas para evitar la contaminación de las muestras o alteraciones en los resultados.

      p.mb-4 Cada muestra debe identificarse mediante un código que permita relacionarla con el área de la cual fue recolectada. El registro puede incluir información como:

      .row.justify-content-center.mb-4
        .col-12
          .recurso-registro-muestreo
            .recurso-registro-muestreo__contenido
              .recurso-registro-muestreo__listas
                ul.lista-ul--color.recurso-registro-muestreo__lista(data-aos="fade-down")
                  li
                    i.fas.fa-seedling
                    p.mb-0 Nombre o código del predio.

                  li
                    i.fas.fa-seedling
                    p.mb-0 Identificación de la unidad de muestreo.

                  li
                    i.fas.fa-seedling
                    p.mb-0 Fecha de recolección.

                  li
                    i.fas.fa-seedling
                    p.mb-0 Ubicación del área.

                ul.lista-ul--color.recurso-registro-muestreo__lista(data-aos="fade-down")
                  li
                    i.fas.fa-seedling
                    p.mb-0 Profundidad de muestreo.

                  li
                    i.fas.fa-seedling
                    p.mb-0 Cultivo establecido o proyectado.

                  li
                    i.fas.fa-seedling
                    p.mb-0 Condiciones generales del terreno.

                  li
                    i.fas.fa-seedling
                    p.mb-0 Observaciones relevantes.
            .recurso-registro-muestreo__imagen
              img(src='@/assets/curso/temas/t2/img-19.svg', alt='')

      .row.justify-content-center.align-items-stretch.g-3.mb-4
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t2/img-17.svg', alt='')

        .col-lg-9.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") El registro de esta información facilita la interpretación de los resultados y permite relacionarlos con las condiciones del terreno durante la planeación de las labores agrícolas.

      p.mb-4 La información obtenida mediante el muestreo contribuye a reconocer las condiciones del suelo antes de realizar las labores de preparación y nivelación. Permite identificar áreas que pueden requerir un manejo diferenciado, reconocer posibles limitaciones físicas o químicas y orientar la selección de implementos y las estrategias de intervención.

      .row.justify-content-center.mb-4
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") Por ejemplo, si el análisis permite identificar sectores con condiciones de suelo diferentes, la planeación puede considerar ajustes en las labores, evitando aplicar el mismo procedimiento en áreas que presentan necesidades distintas.

      p.mb-0 De esta manera, la toma de muestras constituye una herramienta para obtener información confiable sobre el suelo y apoyar la planeación de las operaciones agrícolas mecanizadas.

      Separador

      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.2 Procedimientos y técnicas para la toma de muestras

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-18.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            p.mb-4 La toma de muestras de suelo requiere seguir un procedimiento organizado que permita obtener información representativa del área estudiada. La calidad de los resultados depende de la selección de los puntos de muestreo, la profundidad de recolección, la limpieza de los instrumentos y el manejo adecuado de las muestras.
            .cajon.cajon.C02.color-primario.px-4.py-4.mb-4
              p.mb-0 El procedimiento debe ajustarse al propósito del análisis, las características del terreno y las indicaciones del laboratorio. Para evaluar la fertilidad, por ejemplo, se pueden recolectar varias submuestras de una unidad de terreno homogénea y mezclarlas para obtener una muestra compuesta. En cambio, cuando se requiere estudiar la variabilidad del suelo, las muestras de diferentes sectores deben mantenerse separadas.
            p La selección de la técnica depende de la forma del terreno, la distribución de sus características y el objetivo del estudio, como se presenta a continuación:

      SlyderB.tema2-slyder.mb-4(:datos="datosSlyder3")

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La recolección de muestras puede realizarse mediante el siguiente procedimiento general:

      LineaTiempoE.linea-tiempo-e--cf12.mt-4.mb-4
        .row(titulo="1")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-24.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Preparar el área de muestreo
                p.mb-0 Identificar el terreno y delimitar la unidad que se va a estudiar. Revisar sus características y establecer los puntos de recolección según la técnica seleccionada.
        .row(titulo="2")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-25.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Limpiar el punto de recolección
                p.mb-0 Retirar superficialmente hojas, residuos vegetales, piedras u otros materiales que puedan contaminar la muestra, sin eliminar la capa de suelo que se desea analizar.
        .row(titulo="3")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-26.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Establecer la profundidad
                p.mb-0 Definir la profundidad de muestreo de acuerdo con el propósito del análisis y las indicaciones técnicas. Mantener la misma profundidad en todos los puntos de una unidad de muestreo.
        .row(titulo="4")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-27.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Recolectar las submuestras
                p.mb-0 Introducir la pala, el barreno u otro instrumento en el suelo hasta alcanzar la profundidad establecida. Extraer una porción de suelo y depositarla en un recipiente limpio. Repetir la operación en los diferentes puntos definidos para la unidad de muestreo.
        .row(titulo="5")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-28.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Conformar la muestra compuesta
                p.mb-0 Reunir las submuestras de una misma unidad homogénea en un recipiente limpio y mezclarlas cuidadosamente. Retirar piedras, raíces gruesas y residuos que no formen parte de la muestra. Si se requiere una cantidad menor, reducirla mediante un procedimiento que conserve su representatividad. No mezclar muestras de sectores con características diferentes cuando se busca identificar la variabilidad del terreno.
        .row(titulo="6")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-29.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Empacar e identificar la muestra
                p.mb-0 Colocar la muestra en una bolsa o recipiente adecuado para el tipo de análisis. Identificarla con un código y registrar la información correspondiente, como la ubicación, la profundidad, la fecha y la unidad de muestreo.
        .row(titulo="7")
          .col-12
            .row.align-items-start
              .col-auto
                figure
                  img(src="@/assets/curso/temas/t2/img-30.svg" style="width: 129px")
              .col-lg-9
                p
                  h4 Conservar y transportar la muestra
                p.mb-0 Mantener la muestra protegida de la contaminación, la pérdida de material y las condiciones que puedan modificar sus propiedades. Enviarla al laboratorio siguiendo las recomendaciones establecidas para el análisis solicitado.

      p.mb-4 No todas las muestras se recolectan de la misma manera. La técnica debe seleccionarse según la propiedad que se desea evaluar:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 3.
            span Técnicas específicas según el tipo de análisis
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Tipo de análisis
                  th(data-aos="fade-down") Técnica o procedimiento
                  th(data-aos="fade-down") Consideración
              tbody
                tr
                  td(data-aos="fade-down") Análisis de fertilidad
                  td(data-aos="fade-down") Recolección de submuestras a una profundidad definida y conformación de una muestra compuesta.
                  td(data-aos="fade-down") Las submuestras deben proceder de una unidad homogénea.
                tr
                  td(data-aos="fade-down") Análisis de textura
                  td(data-aos="fade-down") Recolección de suelo que represente el área estudiada.
                  td(data-aos="fade-down") Evitar la contaminación con materiales externos.
                tr
                  td(data-aos="fade-down") Evaluación de compactación
                  td(data-aos="fade-down") Muestreo en puntos representativos y, cuando se requiera, en diferentes profundidades.
                  td(data-aos="fade-down") Puede complementarse con mediciones de resistencia a la penetración o densidad aparente.
                tr
                  td(data-aos="fade-down") Determinación de densidad aparente
                  td(data-aos="fade-down") Extracción de muestras con un cilindro de volumen conocido.
                  td(data-aos="fade-down") Se requiere conservar la estructura natural de la muestra, evitando su compactación o deformación durante la extracción.
                tr
                  td(data-aos="fade-down") Estudio de variabilidad
                  td(data-aos="fade-down") Recolección de muestras individuales en puntos o zonas previamente definidos.
                  td(data-aos="fade-down") Las muestras deben identificarse y mantenerse separadas para comparar los resultados.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Durante el muestreo se deben tener en cuenta las siguientes recomendaciones:

      .BG06.BG06-cols6.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t2/img-38.png", alt="alt")
          .col-lg-8 
            SlyderF.custom.color-acento-botones(columnas="col-lg-6 col-xl-6")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-31.svg", alt="")
                p.text-center Utilizar herramientas limpias y adecuadas para el tipo de análisis.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-32.svg", alt="")
                p.text-center Evitar recolectar muestras en lugares atípicos, como cerca de caminos, cercas, canales, pilas de fertilizantes o sitios donde se hayan depositado residuos, salvo que el objetivo sea estudiar esas condiciones.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-33.svg", alt="")
                p.text-center Mantener uniforme la profundidad de recolección dentro de cada unidad de muestreo
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-34.svg", alt="")
                p.text-center Evitar mezclar suelo de diferentes unidades cuando presentan características distintas.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-35.svg", alt="")
                p.text-center Identificar cada muestra inmediatamente después de recolectarla.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-36.svg", alt="")
                p.text-center Registrar las condiciones del terreno y cualquier situación que pueda influir en los resultados.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-37.svg", alt="")
                p.text-center Seguir las indicaciones del laboratorio para el empaque, la conservación y el transporte.

      p.mb-4 La aplicación adecuada de las técnicas de muestreo permite obtener información confiable sobre las condiciones del suelo y reconocer diferencias que pueden influir en las labores agrícolas.

      .row.justify-content-center.mb-4
        .col-xl-10.col-12
          .recurso-alerta-muestreo
            figure.recurso-alerta-muestreo__icono
              img(src='@/assets/curso/temas/t2/img-65.svg', alt='')
            .recurso-alerta-muestreo__texto
              p.mb-0 Por ejemplo, el muestreo por zonas puede ayudar a identificar sectores con posibles problemas de compactación o drenaje. Esta información permite planear intervenciones diferenciadas, ajustar las labores de preparación y evitar el tránsito innecesario de maquinaria en áreas que no requieren intervención.

      p.mb-0 De esta manera, los procedimientos y técnicas de muestreo contribuyen a mejorar la planificación de las operaciones mecanizadas, optimizar el uso de los recursos y favorecer la conservación del suelo.

      Separador

      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.3 Variabilidad espacial y temporal del suelo

      p.mb-4 El suelo no presenta las mismas características en toda la superficie de un terreno ni permanece siempre en las mismas condiciones. Sus propiedades pueden variar según la ubicación, el relieve, el material de origen, el drenaje, el manejo agrícola y las condiciones climáticas. Estas diferencias se conocen como variabilidad del suelo y pueden influir en el desarrollo de los cultivos y en la planeación de las labores mecanizadas.

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Variabilidad espacial del suelo

      p.mb-4 Corresponde a las diferencias que presentan las propiedades del suelo entre distintos lugares de un terreno. Estas diferencias pueden observarse en características como la textura, la humedad, la profundidad efectiva, la fertilidad, la compactación y el drenaje.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La variabilidad espacial puede estar relacionada con factores como:

      .tarjeta--container.row.mb-4.tema1-cuatro-referentes
        .col-md.tarjeta.color-primario.verde.p-5
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-40.svg', alt='')          
          h3.text-center Relieve y pendiente
          p Influyen en el movimiento del agua, la erosión y la acumulación de materiales.

        .col-md.tarjeta.color-acento-botones.cafe.p-5
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-41.svg', alt='')          
          h3.text-center Material de origen
          p Puede generar diferencias en la composición y las propiedades del suelo.

        .col-md.tarjeta.color-acento-contenido.naranja.p-5
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-42.svg', alt='')          
          h3.text-center Drenaje
          p Determina la distribución y permanencia del agua en diferentes sectores.

        .col-md.tarjeta.color-acento-contenido.rosa.p-5
          .row.justify-content-center.mb-4
            .col-6
              figure
                img(src='@/assets/curso/temas/t2/img-43.svg', alt='')          
          h3.text-center Manejo agrícola
          p Las labores, el tránsito de maquinaria y la aplicación de fertilizantes pueden modificar las condiciones del suelo.

      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") Por ejemplo, en un mismo lote agrícola pueden existir sectores con mayor contenido de arcilla, zonas con acumulación de humedad y áreas con suelo más superficial. Estas diferencias pueden requerir ajustes en la preparación del terreno y en la selección de los implementos.

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Variabilidad temporal del suelo

      p.mb-4 Corresponde a los cambios que experimentan las propiedades del suelo a lo largo del tiempo. Estos cambios pueden presentarse durante las estaciones climáticas, los ciclos de cultivo o como resultado de las prácticas de manejo.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre los factores que generan variabilidad temporal se encuentran:

      .row.justify-content-center.mb-4.g-3.tema2-tarjetas-suelo(data-aos="flip-down")
        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-44.svg", alt="")
            h4.text-center Condiciones climáticas
            p Las lluvias y los periodos secos modifican el contenido de humedad del suelo.

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-45.svg", alt="")
            h4.text-center Ciclos de cultivo
            p Las plantas extraen nutrientes y modifican las condiciones del suelo durante su crecimiento.

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-46.svg", alt="")
            h4.text-center Labores agrícolas
            p La preparación, el tránsito de maquinaria y otras intervenciones pueden modificar la estructura y la compactación.

        .col-xl-3.col-md-6.col-12.mb-3.mb-xl-0
          .crd.crd--grayGrad
            .bottomCircle
              figure
                img.img80.m-auto(src="@/assets/curso/temas/t2/img-47.svg", alt="")
            h4.text-center Manejo de fertilizantes y enmiendas
            p Puede generar cambios en la disponibilidad de nutrientes y en algunas propiedades químicas.

      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") Por ejemplo, un terreno puede presentar condiciones adecuadas para la preparación después de un periodo seco, pero dificultar el tránsito de maquinaria tras lluvias intensas debido al aumento de la humedad.
      
      p.mb-4 El reconocimiento de la variabilidad espacial y temporal permite comprender que las condiciones de un terreno pueden ser diferentes entre sectores y cambiar durante el desarrollo de las actividades agrícolas. Esta información contribuye a:

      .row.justify-content-center.mb-4.recurso-lista-muestreo
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          ol.lista-ol--cuadro.lista-ol--separador.recurso-lista-muestreo__cajon
            li
              .lista-ol--cuadro__vineta
                span 1
              | Delimitar unidades de muestreo según las características del terreno.
            li
              .lista-ol--cuadro__vineta
                span 2
              | Identificar sectores que requieren análisis o manejo diferenciado.
            li
              .lista-ol--cuadro__vineta
                span 3
              | Determinar el momento adecuado para realizar las labores mecanizadas.
            li
              .lista-ol--cuadro__vineta
                span 4
              | Ajustar la selección y operación de maquinaria e implementos.
            li
              .lista-ol--cuadro__vineta
                span 5
              | Reducir el riesgo de compactación y deterioro del suelo.
            li.mb-0
              .lista-ol--cuadro__vineta
                span 6
              | Aprovechar de manera eficiente los recursos disponibles.

        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-48.png', alt='')

      p.mb-0 En consecuencia, el análisis de la variabilidad del suelo permite planear las labores agrícolas mecanizadas de acuerdo con las condiciones reales del terreno, favoreciendo la eficiencia de las operaciones y la conservación del recurso suelo.

      Separador

      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 2.4 Métodos de evaluación del personal

      .bloque-texto-g.color-primario.tema2-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-03
        .bloque-texto-g__texto.p-4
          p(data-aos="fade-down") El mapeo de suelos es un proceso mediante el cual se recopila, organiza y representa información sobre las características de un terreno. Esta información puede obtenerse mediante observaciones de campo, muestreo, análisis de laboratorio y herramientas de georreferenciación.
          br
          br
          p.mb-0(data-aos="fade-down") Los mapas de suelos permiten identificar la distribución de determinadas propiedades dentro de un área agrícola y reconocer sectores que presentan condiciones similares o diferentes. Su interpretación facilita el análisis de la variabilidad espacial y contribuye a la planeación de las labores de preparación y nivelación de terrenos.

      p.mb-4 Los mapas pueden representar diferentes características del terreno, según el propósito del estudio y la información disponible:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 4.
            span Tipos de mapas utilizados en el análisis del suelo
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Tipo de mapa
                  th(data-aos="fade-down") Información que representa
                  th(data-aos="fade-down") Aplicación en la planeación agrícola
              tbody
                tr
                  td(data-aos="fade-down") Mapa de textura
                  td(data-aos="fade-down") Distribución de las clases texturales del suelo.
                  td(data-aos="fade-down") Orienta el manejo del suelo y la selección de implementos según sus características.
                tr
                  td(data-aos="fade-down") Mapa de humedad
                  td(data-aos="fade-down") Diferencias en el contenido de agua del suelo.
                  td(data-aos="fade-down") Permite reconocer sectores con exceso o déficit de humedad y planear el momento de las labores.
                tr
                  td(data-aos="fade-down") Mapa de pH
                  td(data-aos="fade-down") Distribución de los niveles de acidez o alcalinidad.
                  td(data-aos="fade-down") Contribuye a identificar áreas que pueden requerir manejo químico específico.
                tr
                  td(data-aos="fade-down") Mapa de fertilidad
                  td(data-aos="fade-down") Distribución de nutrientes y otras propiedades relacionadas con la fertilidad.
                  td(data-aos="fade-down") Apoya la planificación de fertilización y el manejo diferenciado de áreas.
                tr
                  td(data-aos="fade-down") Mapa de pendiente
                  td(data-aos="fade-down") Grado de inclinación y variaciones del relieve.
                  td(data-aos="fade-down") Permite organizar el tránsito de maquinaria y planear labores de preparación y nivelación.
                tr
                  td(data-aos="fade-down") Mapa de compactación
                  td(data-aos="fade-down") Distribución de sectores con diferentes niveles de resistencia o compactación.
                  td(data-aos="fade-down") Ayuda a identificar áreas que requieren evaluación o intervención específica.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Para interpretar correctamente un mapa, es necesario reconocer sus principales elementos:

      .row.mb-4.recurso-caracteristicas-cortas
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-50.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Título
                p.text-center.mb-0 Indica el tema o la característica del suelo que se representa.
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-51.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Escala
                p.text-center.mb-0 Establece la relación entre las distancias representadas en el mapa y las distancias reales del terreno.
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-52.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Leyenda
                p.text-center.mb-0 Explica el significado de los colores, símbolos y categorías utilizados para representar la información.
      
      .row.mb-4.recurso-caracteristicas-cortas
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-53.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Orientación
                p.text-center.mb-0 Permite reconocer la dirección del norte y ubicar el terreno respecto a los puntos cardinales.
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-54.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Coordenadas o sistema de referencia
                p.text-center.mb-0 Permiten identificar la ubicación de los puntos o áreas representadas.
        .col-lg-4.col-md-6.col-12.mb-4.mb-lg-0
          .tarjeta-avatar.recurso-caracteristicas-cortas__item
            img(src='@/assets/curso/temas/t2/img-55.svg' alt='')
            .tarjeta.color-primario
              .p-4
                h4.text-center Unidades de medida
                p.text-center.mb-0 Indican cómo se expresan los valores de las propiedades del suelo, por ejemplo, porcentajes, unidades de pH, profundidad o grados de pendiente.

      p.mb-4 La interpretación de un mapa requiere analizar sus elementos y relacionar la información representada con las condiciones del terreno:
      
      .BG06.BG06-cols6.px-md-5.p-lg-0.p-4.mb-4
        .row.justify-content-center.align-items-end.my-0.BG06-row
          .col-lg-4.col-md-8.col-sm-6.mb-md-4.mb-sm-4.desktop
            figure(data-aos="zoom-in")
              img(src="@/assets/curso/temas/t2/img-56.png", alt="alt")
          .col-lg-8 
            SlyderF.custom.color-acento-botones(columnas="col-lg-6 col-xl-6")
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-57.svg", alt="")
                h4.text-center Identificar el propósito del mapa
                p.text-center Reconocer qué propiedad del suelo se representa y cuál es el objetivo de la información.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-58.svg", alt="")
                h4.text-center Revisar la leyenda
                p.text-center Interpretar los colores, símbolos y categorías para comprender qué características corresponden a cada sector.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-59.svg", alt="")
                h4.text-center Ubicar el área de interés
                p.text-center Identificar el lote o sector agrícola que se desea analizar mediante la orientación y las coordenadas disponibles.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-60.svg", alt="")
                h4.text-center Reconocer las diferencias entre sectores
                p.text-center Comparar las áreas representadas y determinar dónde se presentan valores o condiciones similares y diferentes.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-61.svg", alt="")
                h4.text-center Relacionar la información con las condiciones del terreno
                p.text-center Considerar las características del suelo, el relieve, el drenaje y el manejo agrícola para comprender el significado de la información.
              .tarjeta.bgslyder2.p-4
                .row.justify-content-center.mb-3
                  .col-5
                    img(src="@/assets/curso/temas/t2/img-62.svg", alt="")
                h4.text-center Utilizar los resultados en la planeación
                p.text-center Determinar qué aspectos deben considerarse para organizar las labores agrícolas mecanizadas y establecer posibles necesidades de manejo diferenciado.

      p.mb-4 El mapeo puede realizarse mediante diferentes herramientas y tecnologías que facilitan la recolección, organización y representación de la información, tales como:

      .row.justify-content-center.mb-3
        .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="1" titulo="GPS o sistemas de posicionamiento")
              .col-12.mb-0
                p.mb-0 Permiten registrar la ubicación de los puntos de muestreo y las observaciones realizadas en campo.
            .row(numero="2" titulo="Sistemas de Información Geográfica (SIG)")
              .col-12.mb-0
                p.mb-0 Permiten organizar, analizar y representar información espacial mediante mapas y capas de datos.
            .row(numero="3" titulo="Sensores de suelo")
              .col-12.mb-0
                p.mb-0 Pueden utilizarse para obtener información sobre determinadas propiedades, como humedad, conductividad eléctrica o resistencia a la penetración, según el tipo de sensor.
            .row(numero="4" titulo="Imágenes satelitales y fotografías aéreas")
              .col-12.mb-0
                p.mb-0 Facilitan la observación de características del terreno y la identificación de posibles diferencias entre sectores.
            .row(numero="5" titulo="Herramientas de agricultura de precisión")
              .col-12.mb-0
                p.mb-0 Permiten integrar información georreferenciada para apoyar decisiones de manejo específico dentro de un terreno.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-63.png', alt='')

      p.mb-4 La interpretación de mapas permite reconocer diferencias en las condiciones del terreno y utilizar esta información para planear las labores mecanizadas.

      .row.justify-content-center.mb-4
        .col-lg-12.col-12
          .recurso-tiempo__nota
            p.mb-0 Por ejemplo, un mapa de pendientes puede ayudar a identificar sectores que requieren precauciones durante el tránsito de maquinaria; un mapa de humedad puede orientar la selección del momento de intervención; y un mapa de compactación puede indicar áreas que necesitan una evaluación más detallada antes de realizar labores específicas.

      .row.justify-content-center.recurso-intro-sin-img-console.mb-4
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t2/img-64.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            p.mb-4 La información cartográfica también puede utilizarse para organizar recorridos, delimitar unidades de manejo y evitar intervenciones innecesarias en sectores que presentan condiciones adecuadas.
            .cajon.cajon.C01.color-secundario.px-4.py-4.mb-4
              p.mb-0 Es importante considerar que los mapas representan la información disponible para un momento, una propiedad y una escala determinados. Por ello, deben interpretarse junto con las observaciones de campo y los resultados del muestreo, especialmente cuando las condiciones del suelo pueden cambiar con el tiempo.
            p En consecuencia, el mapeo y la interpretación de mapas de suelos constituyen herramientas de apoyo para reconocer la variabilidad del terreno, planear las operaciones agrícolas mecanizadas y favorecer el manejo eficiente y sostenible del suelo.

</template>

<script>
import imgSlyder01 from '@/assets/curso/temas/t2/img-20.png'
import imgSlyder02 from '@/assets/curso/temas/t2/img-21.png'
import imgSlyder03 from '@/assets/curso/temas/t2/img-22.png'
import imgSlyder04 from '@/assets/curso/temas/t2/img-23.png'

export default {
  name: 'Tema2',

  data: () => ({
    indicadorTarjetaFlip: true,
    indicadorTarjetaSlide: true,
    mostrarIndicadorTarjetaAudio: true,

    slyderErroresKey: 0,
    slyderTecnicasKey: 0,

    datosSlyder3: [
      {
        titulo: 'Muestreo en zigzag',
        texto:
          'Consiste en recorrer el área siguiendo un patrón en forma de zigzag y recolectar submuestras en diferentes puntos. Se utiliza comúnmente en terrenos relativamente homogéneos para obtener una muestra compuesta representativa.',
        imagen: imgSlyder01,
      },
      {
        titulo: 'Muestreo por zonas o unidades homogéneas',
        texto:
          'El terreno se divide en sectores que presentan condiciones similares, considerando características como pendiente, tipo de suelo, drenaje, cultivo o manejo anterior. Las submuestras de cada sector se recolectan y analizan por separado. Esta técnica permite reconocer diferencias entre áreas y orientar el manejo específico de cada una.',
        imagen: imgSlyder02,
      },
      {
        titulo: 'Muestreo en cuadrícula',
        texto:
          'El terreno se divide en unidades regulares, generalmente cuadradas o rectangulares, y se recolectan muestras en puntos definidos dentro de cada unidad. Esta técnica permite identificar diferencias en las propiedades del suelo y elaborar mapas de variabilidad.',
        imagen: imgSlyder03,
      },
      {
        titulo: 'Muestreo dirigido',
        texto:
          'Consiste en recolectar muestras en lugares que presentan una condición particular, como zonas con crecimiento deficiente de los cultivos, encharcamientos, cambios de color del suelo o posibles problemas de compactación. Las muestras dirigidas permiten investigar situaciones específicas, pero no deben utilizarse por sí solas para representar todo el terreno.',
        imagen: imgSlyder04,
      },
    ],
  }),

  mounted() {
    this.$nextTick(() => {
      this.slyderErroresKey += 1
      this.slyderTecnicasKey += 1
      this.$aosRefresh()
    })
  },

  activated() {
    this.$nextTick(() => {
      this.slyderErroresKey += 1
      this.slyderTecnicasKey += 1
      this.$aosRefresh()
    })
  },

  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
