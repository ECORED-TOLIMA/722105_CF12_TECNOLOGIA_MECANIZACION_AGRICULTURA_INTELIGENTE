<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema5-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 5
        h1 Manejo de suelos en ladera
      
      .bloque-texto-g.color-primario.tema5-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-06
        .bloque-texto-g__texto.p-4
          p(data-aos="fade-down") Los terrenos en ladera presentan condiciones particulares relacionadas con la pendiente, la circulación del agua, la estabilidad del suelo y el desplazamiento de la maquinaria agrícola. Estas características requieren una planeación cuidadosa de las labores mecanizadas, con el fin de reducir los riesgos de erosión, conservar las propiedades del suelo y favorecer el desarrollo de las actividades agrícolas.

      p.mb-0 El manejo de estos terrenos debe considerar las condiciones topográficas, las características del suelo, el tipo de cultivo y las capacidades de los equipos disponibles. Por ello, es necesario seleccionar prácticas de conservación, herramientas y procedimientos técnicos que permitan realizar las labores de manera eficiente y segura.

      Separador

      #t_5_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.1 Características y condiciones de los terrenos en ladera

      p.mb-4 Los terrenos en ladera son áreas agrícolas que presentan una inclinación respecto a la horizontal. Su pendiente influye en el movimiento del agua, la estabilidad del suelo y las condiciones de operación de la maquinaria.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre sus principales características se encuentran:

      .row.justify-content-center.mb-3
        .col-lg-6.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          LineaTiempoD.color-acento-botones.especial.mb-4
            .row(numero="1" titulo="Pendiente")
              .col-12.mb-0
                p.mb-0 Determina el grado de inclinación del terreno y condiciona la dirección y el tipo de labor que puede realizarse.
            .row(numero="2" titulo="Escorrentía")
              .col-12.mb-0
                p.mb-0 El agua puede desplazarse sobre la superficie y arrastrar partículas del suelo, especialmente cuando existe poca cobertura vegetal.
            .row(numero="3" titulo="Susceptibilidad a la erosión")
              .col-12.mb-0
                p.mb-0 Aumenta cuando el suelo permanece descubierto o se realizan labores que alteran excesivamente su estructura.
            .row(numero="4" titulo="Condiciones de acceso y maniobra")
              .col-12.mb-0
                p.mb-0 La inclinación, la forma del lote y la presencia de obstáculos pueden limitar el desplazamiento y la operación de los equipos.
            .row(numero="5" titulo="Variabilidad del terreno")
              .col-12.mb-0
                p.mb-0 Pueden presentarse diferencias en profundidad, humedad, textura y estabilidad del suelo dentro de una misma área.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t5/img-02.png', alt='')

      p.mb-0 Estas condiciones deben evaluarse antes de planear las labores mecanizadas, ya que influyen en la selección de la maquinaria, los implementos, la dirección de trabajo y las medidas de conservación requeridas.

      Separador

      #t_5_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.2 Prácticas de conservación y manejo de suelos inclinados

      p.mb-4 El manejo de suelos inclinados busca conservar la capa superficial, controlar la escorrentía y reducir la pérdida de suelo durante las actividades agrícolas. Para ello, se pueden aplicar prácticas de conservación que se ajusten a la pendiente, las características del terreno y el sistema de producción.

      .row.justify-content-center.align-items-center.mb-4
        .col-lg-6.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") Entre las principales prácticas se encuentran:

      .row.justify-content-center.mb-3.pasos-fondo-t5(data-aos="fade-left")
        .col-lg-10
          .contenido-interno
            PasosA.color-primario.mb-4.pasos-texto-izquierda(tipo="l")
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Labores siguiendo las curvas de nivel
                  p.mb-0 Realizar las operaciones transversalmente a la pendiente, cuando las condiciones del terreno y la seguridad lo permitan, para disminuir la velocidad del agua.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t5/img-03.svg', alt="")
              .row.justify-content-center
                .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t5/img-04.svg', alt="")
                .col-lg-8(data-aos="fade-left")
                  h3 Conservación de la cobertura vegetal
                  p.mb-0 Mantener residuos de cosecha o vegetación protectora que reduzcan el impacto de la lluvia y la erosión.
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Establecimiento de barreras vegetales
                  p.mb-0 Utilizar franjas de vegetación para contribuir a disminuir el movimiento del agua y la pérdida de partículas del suelo.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t5/img-05.svg', alt="")
              .row.justify-content-center
                .col-lg-2.col-8.mb-lg-0.mb-4(data-aos="fade-right")
                  img(src='@/assets/curso/temas/t5/img-06.svg', alt="")
                .col-lg-8(data-aos="fade-left")
                  h3 Reducción de la intensidad de las labores
                  p.mb-0 Evitar intervenciones innecesarias que dejen el suelo expuesto o alteren excesivamente su estructura.
              .row.justify-content-center
                .col-lg-8.order-lg-1.order-2(data-aos="fade-right")
                  h3 Organización del tránsito de maquinaria
                  p.mb-0 Planear los recorridos para reducir maniobras, desplazamientos repetidos y riesgos asociados con la pendiente.
                .col-lg-2.col-8.order-lg-2.order-1.mb-lg-0.mb-4(data-aos="fade-left")
                  img(src='@/assets/curso/temas/t5/img-07.svg', alt="")

      .row.justify-content-center
        .col.col-lg-10.col-12
          .cajon.cajon.C02.color-primario.px-4.py-3
            p.mb-0(data-aos="fade-down") La selección de estas prácticas debe considerar las condiciones específicas del lote. En terrenos con inclinaciones pronunciadas o condiciones que comprometan la estabilidad, se deben evaluar las restricciones de operación y evitar el uso de maquinaria que no sea adecuada para dichas condiciones.

      Separador

      #t_5_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 5.3 Equipos, herramientas y aplicación de manuales técnicos

      p La selección de equipos y herramientas para realizar labores agrícolas en terrenos de ladera depende de la pendiente, las características del suelo, el tipo de operación y las condiciones de seguridad. Es importante utilizar recursos adecuados que permitan desarrollar las actividades previstas y conservar las condiciones del terreno.
      p.mb-4 Entre los equipos y herramientas que pueden emplearse se encuentran:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 14.
            span Equipos y herramientas
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Equipo o herramienta
                  th(data-aos="fade-down") Aplicación
              tbody
                tr
                  td(data-aos="fade-down") Tractor agrícola
                  td(data-aos="fade-down") Realizar labores mecanizadas, siempre que sus características y las condiciones de la pendiente permitan una operación segura.
                tr
                  td(data-aos="fade-down") Arado de discos o vertedera
                  td(data-aos="fade-down") Intervenir el suelo mediante corte y volteo, cuando las condiciones del terreno lo permitan.
                tr
                  td(data-aos="fade-down") Arado de cincel
                  td(data-aos="fade-down") Aflojar el suelo mediante fracturación, con menor inversión que otros sistemas de arado.
                tr
                  td(data-aos="fade-down") Rastra
                  td(data-aos="fade-down") Reducir terrones, acondicionar la superficie y manejar residuos vegetales.
                tr
                  td(data-aos="fade-down") Cultivadora
                  td(data-aos="fade-down") Realizar labores superficiales y controlar vegetación no deseada, según las necesidades del cultivo.
                tr
                  td(data-aos="fade-down") Herramientas manuales
                  td(data-aos="fade-down") Apoyar labores puntuales en áreas de difícil acceso o donde no sea conveniente utilizar maquinaria.
                tr
                  td(data-aos="fade-down") Nivel, cinta métrica y equipos de medición
                  td(data-aos="fade-down") Apoyar la evaluación de la pendiente, el trazado y la organización de las labores.

      .row.justify-content-center.mb-4
        .col.col-lg-12.col-12
          .cajon.cajon.C01.color-secundario.px-4.py-3
            p.mb-0(data-aos="fade-down") La utilización de estos recursos debe ajustarse a las características del lote y a las recomendaciones técnicas del fabricante. No todos los equipos son apropiados para cualquier pendiente; por ello, antes de iniciar la operación, se debe verificar su capacidad, estabilidad y condiciones de uso.

      p.mb-4 Los manuales técnicos proporcionados por el fabricante contienen información necesaria para la operación y el mantenimiento de la maquinaria y los implementos. Su consulta permite identificar:

      .row.justify-content-center.g-0.mb-4.recurso-manual-equipo
        .col-xl-4.d-none.d-xl-flex.recurso-manual-equipo__col-imagen
          figure.recurso-manual-equipo__imagen.mb-0
            img(src='@/assets/curso/temas/t5/img-08.svg', alt='')

        .col-xl-6.col-12.recurso-manual-equipo__col-contenido
          .recurso-manual-equipo__cajon
            ul.lista-ul--color.recurso-manual-equipo__lista(data-aos="fade-down")
              li
                i.fas.fa-seedling
                p.mb-0 Características y especificaciones del equipo.

              li
                i.fas.fa-seedling
                p.mb-0 Condiciones y límites de operación.

              li
                i.fas.fa-seedling
                p.mb-0 Recomendaciones para la configuración y ajuste de los implementos.

              li
                i.fas.fa-seedling
                p.mb-0 Indicaciones de mantenimiento.

              li
                i.fas.fa-seedling
                p.mb-0 Restricciones de uso y recomendaciones de seguridad.

      p.mb-4 La consulta y aplicación de estos documentos contribuye a seleccionar los equipos adecuados, realizar los ajustes requeridos y planear las labores mecanizadas de acuerdo con las condiciones del terreno.

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
