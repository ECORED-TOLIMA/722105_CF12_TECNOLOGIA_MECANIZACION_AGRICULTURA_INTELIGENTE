<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p El suelo es un recurso fundamental para la producción agrícola, cuyas características y propiedades determinan su capacidad para el desarrollo de los cultivos. Su análisis mediante el muestreo y la interpretación de mapas permite reconocer su variabilidad y establecer prácticas adecuadas de conservación y manejo sostenible. La planeación de las labores de preparación y nivelación requiere considerar las condiciones del terreno, los métodos de trabajo, la maquinaria, los recursos y la organización de las operaciones. Asimismo, en terrenos inclinados se deben aplicar prácticas que favorezcan la conservación del suelo. Finalmente, el uso de listas de chequeo, el cumplimiento de la normativa ambiental y la aplicación de medidas de seguridad y salud en el trabajo contribuyen a desarrollar las labores mecanizadas de manera eficiente, responsable y segura.

    .row.justify-content-center
      .col-lg-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg", alt="En la síntesis se presenta la planeación de labores mecanizadas para la preparación y nivelación de suelos agrícolas. Integra el análisis y muestreo del suelo, su conservación, la preparación y nivelación del terreno, el manejo de suelos en ladera, las listas de chequeo y la normativa ambiental y de seguridad y salud en el trabajo.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
