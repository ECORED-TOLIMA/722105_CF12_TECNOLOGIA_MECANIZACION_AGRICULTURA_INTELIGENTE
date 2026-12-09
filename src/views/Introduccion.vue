<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      
      .row.justify-content-center.mb-4
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 La preparación y nivelación de suelos constituyen procesos fundamentales para el establecimiento y desarrollo de los sistemas de producción agrícola, ya que permiten acondicionar el terreno de acuerdo con las características del suelo, los requerimientos del cultivo y las condiciones de mecanización. Una adecuada planeación de estas labores contribuye al uso eficiente de la maquinaria, los equipos y los recursos disponibles, así como a la conservación del suelo y la prevención de impactos ambientales.
          p En este componente formativo se abordarán las características, propiedades y variabilidad del suelo, las prácticas de conservación y manejo sostenible, y los aspectos técnicos relacionados con la planeación de las labores de preparación y nivelación de terrenos agrícolas. Asimismo, se estudiarán las condiciones de los terrenos en ladera, la interpretación de información técnica, la elaboración de listas de chequeo y la aplicación de la normativa ambiental y de seguridad y salud en el trabajo.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/intro/img-01.png', alt='')

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/intro/img-02.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto2
            p.mb-0(data-aos="fade-down") Estos conocimientos permitirán fundamentar la planeación de labores mecanizadas, considerando las condiciones del terreno, los procedimientos técnicos y los criterios agroecológicos necesarios para favorecer el desarrollo de una producción agrícola eficiente y sostenible.

      .row.justify-content-center.align-items-center           
        .col-lg-12
          figure
            .video
              iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
