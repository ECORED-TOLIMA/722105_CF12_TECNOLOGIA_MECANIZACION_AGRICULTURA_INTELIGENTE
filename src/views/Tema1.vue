<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.tema1-rv.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 El suelo como recurso para la producción agrícola

      p.mb-4 El suelo es uno de los recursos naturales fundamentales para el desarrollo de la actividad agrícola, debido a que constituye el medio donde se establecen y desarrollan las plantas, proporciona soporte físico a sus raíces y participa en el suministro de agua, aire y nutrientes necesarios para su crecimiento. Además, alberga una amplia diversidad de organismos que intervienen en los procesos naturales relacionados con la descomposición de la materia orgánica y el reciclaje de nutrientes.

      .bloque-texto-g.color-primario.tema1-bloque-intro.p-3.p-sm-4.p-md-5.mb-4(data-aos="flip-down")
        .bloque-texto-g__img.img-bg-01
        .bloque-texto-g__texto.p-4
          p.mb-0(data-aos="fade-down") En los sistemas de producción agrícola, el suelo cumple funciones que van más allá del soporte de los cultivos. Su capacidad para almacenar y permitir el movimiento del agua, mantener condiciones adecuadas de aireación y favorecer el desarrollo radicular influye directamente en el establecimiento de las plantas y en el aprovechamiento de los recursos disponibles. Por esta razón, su estado y sus características deben considerarse en las decisiones relacionadas con la producción.

      p.mb-4 La utilización de maquinaria agrícola requiere conocer las condiciones del suelo, ya que las labores mecanizadas interactúan directamente con este recurso. La selección de equipos, la definición de las operaciones y la organización de las labores deben responder a las características del terreno y a las necesidades del sistema productivo. Una planeación adecuada permite realizar las operaciones de manera eficiente y reducir posibles efectos negativos, como la compactación, la pérdida de estructura y el deterioro de la superficie del suelo.

      .row.justify-content-center
        .col-lg-8.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 El suelo presenta diferencias entre terrenos e incluso dentro de una misma unidad de producción. Estas variaciones pueden influir en la respuesta del terreno ante las labores agrícolas y en las condiciones requeridas para su preparación y nivelación. Por ello, antes de planear las operaciones mecanizadas, es necesario reconocer sus características y comprender cómo estas se relacionan con el uso agrícola.
          p El conocimiento del suelo constituye, por tanto, el punto de partida para la planeación de labores mecanizadas orientadas a la preparación y nivelación de terrenos. Su estudio permite fundamentar decisiones técnicas que favorezcan el aprovechamiento de la maquinaria, la conservación del recurso y el desarrollo de sistemas de producción agrícola sostenibles.
        .col-lg-4.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-02.png', alt='')

      Separador

      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.1 Concepto y origen del suelo

      .row.justify-content-center.mb-4
        .col-12
          .recurso-presupuesto.recurso-presupuesto--codificacion.recurso-presupuesto--suelo-t1
            .row.g-0.align-items-stretch
              .col-lg-7.col-12.recurso-presupuesto__contenido.order-lg-2
                p.mb-0 El suelo es un cuerpo natural que se desarrolla en la superficie terrestre como resultado de la transformación de materiales minerales y orgánicos mediante la acción de factores ambientales y procesos que ocurren a lo largo del tiempo. Constituye un medio dinámico en el que interactúan partículas minerales, materia orgánica, agua, aire y organismos vivos. Su formación y evolución dan lugar a características que permiten diferenciarlo de la roca o del material original del cual se deriva.
                .row.g-2
                  .col-auto
                    img.recurso-presupuesto__icono(src='@/assets/curso/temas/t1/img-04.svg', alt='')
                  .col
                    p.mb-0 Desde el punto de vista agrícola, el suelo es el medio que proporciona soporte a las plantas y permite el desarrollo de sus raíces. Sus características influyen en la disponibilidad de agua y nutrientes, la circulación del aire, el crecimiento de los cultivos y las condiciones en las que se realizan las labores agrícolas. Por esta razón, conocer su origen contribuye a comprender sus propiedades y su comportamiento frente a las operaciones de preparación y nivelación.

              .col-lg-5.col-12.recurso-presupuesto__imagen.order-lg-1
                img(src='@/assets/curso/temas/t1/img-03.png', alt='')

      p.mb-4 La formación del suelo se inicia principalmente a partir de materiales parentales, que pueden estar constituidos por rocas, sedimentos o materiales orgánicos. Estos materiales experimentan transformaciones mediante procesos de meteorización, que provocan su desintegración, alteración y modificación progresiva. La meteorización puede ocurrir por acción física, química o biológica.

      SlyderB.tema2-slyder.mb-4(:datos="datosSlyder2")

      p.mb-4 Con el transcurso del tiempo, la acumulación y transformación de estos materiales, junto con el movimiento del agua y la actividad de los organismos, favorecen el desarrollo de capas u horizontes que presentan características diferentes. Este proceso de formación y evolución del suelo se conoce como pedogénesis.
      
      .row.justify-content-center.align-items-center.mb-4
        .col-lg-8.col-12
          .cajon.C04.cajon-metodologias.px-3.py-2.mb-0
            p.mb-0.text-center(data-aos="fade-down") La formación del suelo depende de la interacción de cinco factores principales:

      .row.justify-content-center.align-items-center.mb-4.slyder-etapas-bg(data-aos="flip-up")
        SlyderF.color-acento-botones(columnas="col-lg-6 col-xl-4")
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-08.svg' alt='')
            h4.text-center Material parental
            p.text-center Es el material mineral u orgánico a partir del cual se desarrolla el suelo. Su composición influye en las características de los minerales, la textura y otras propiedades del suelo formado.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-09.svg' alt='')
            h4.text-center Relieve o topografía
            p.text-center La forma y la inclinación del terreno influyen en el movimiento del agua, la erosión, el drenaje y la acumulación de materiales. Por ejemplo, los terrenos inclinados pueden presentar mayor pérdida de suelo por escorrentía, mientras que en zonas bajas pueden acumularse sedimentos.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-10.svg' alt='')
            h4.text-center Clima
            p.text-center La temperatura y la precipitación influyen en la intensidad de la meteorización, el movimiento del agua y la descomposición de la materia orgánica. Las condiciones climáticas también afectan la actividad de los organismos presentes en el suelo.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-11.svg' alt='')
            h4.text-center Tiempo
            p.text-center Es el periodo durante el cual actúan los demás factores de formación. A medida que transcurre el tiempo, los materiales experimentan transformaciones y pueden desarrollarse capas con características diferenciadas.
          .tarjeta.tarjeta--C02.p-4
            .row.justify-content-center.mb-3
              .col-lg-6.col-sm-4.col-6
                img(src='@/assets/curso/temas/t1/img-12.svg' alt='')
            h4.text-center Organismos
            p.text-center Las plantas, los animales, los microorganismos y la actividad humana intervienen en la transformación y mezcla de los materiales del suelo. Las raíces, los residuos vegetales y la actividad biológica contribuyen a su desarrollo.

      p.mb-4 El origen y los procesos de formación del suelo ayudan a comprender por qué los terrenos presentan diferentes características y requieren distintos criterios de manejo. La composición del material parental, el clima, el relieve y el desarrollo del suelo pueden influir en su profundidad, textura, drenaje y resistencia a las operaciones agrícolas.
      
      .row.justify-content-center.recurso-intro-sin-img-console.recurso-suelo-concepto
        .col.col-lg-4.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-13.png', alt='')

        .col.col-lg-8.col-12.order-lg-2.order-2
          .cajon.cajon.C01.color-secundario.px-4.py-4.mb-3
            p.mb-0 Antes de planear labores mecanizadas, es importante reconocer estas condiciones, ya que pueden orientar la selección de maquinaria, los implementos y los procedimientos de preparación. En terrenos con pendientes pronunciadas, por ejemplo, las características del relieve y los procesos de erosión deben considerarse para evitar prácticas que favorezcan la pérdida de suelo.

          .recurso-suelo-concepto__inferior
            .recurso-suelo-concepto__icono.d-none.d-lg-flex
              figure.mb-0
                img(src='@/assets/curso/temas/t1/img-14.svg', alt='')

            .recurso-suelo-concepto__texto
              p.mb-0 De esta manera, el conocimiento del concepto y origen del suelo constituye una base para comprender sus propiedades y establecer criterios técnicos que favorezcan la preparación y nivelación de terrenos agrícolas de manera eficiente y sostenible.

      Separador

      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.2 Componentes del suelo

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t1/img-15.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 El suelo está constituido por diferentes componentes que interactúan entre sí y determinan sus características físicas, químicas y biológicas. Estos componentes permiten el desarrollo de las plantas, la circulación y almacenamiento del agua, el intercambio de gases y la actividad de los organismos que participan en los procesos naturales del suelo.

      p.mb-4 De manera general, los componentes del suelo se agrupan en cuatro categorías principales: materia mineral, materia orgánica, agua y aire. A estos se suman los organismos vivos que habitan en él y que cumplen funciones importantes en su formación, transformación y mantenimiento.

      AcordionA.mb-4(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
        .row(titulo="Materia mineral")
          .col-md-8.mb-4.mb-md-0
            p La materia mineral constituye la fracción sólida inorgánica del suelo y se origina principalmente por la desintegración y transformación de las rocas y otros materiales parentales. Está conformada por partículas de diferentes tamaños, entre las que se encuentran arena, limo y arcilla.
            p Estas partículas se diferencian por su tamaño y por las características que aportan al suelo. La arena presenta partículas relativamente grandes y favorece la circulación del agua y del aire; el limo posee un tamaño intermedio y contribuye a determinadas condiciones de retención de agua; mientras que la arcilla está formada por partículas muy pequeñas que pueden retener agua y nutrientes.
            p.mb-0 La proporción de estas partículas influye en la textura del suelo, en su capacidad para retener humedad, en la facilidad de laboreo y en su comportamiento frente al paso de la maquinaria agrícola.
          .col-md-4
            figure
              img(src='@/assets/curso/temas/t1/img-16.png', alt='')

        .row(titulo="Materia orgánica")
          .col-md-8.mb-4.mb-md-0
            p La materia orgánica está constituida por restos de plantas, animales y otros organismos que se encuentran en diferentes etapas de descomposición, así como por sustancias orgánicas transformadas durante estos procesos.
            p Su incorporación al suelo contribuye a mejorar la estructura, favorecer la formación de agregados y aumentar la capacidad de retención de agua y nutrientes. También constituye una fuente de energía y nutrientes para numerosos organismos del suelo.
            p.mb-0 En los sistemas agrícolas, la materia orgánica puede incorporarse mediante residuos de cosecha, raíces, abonos orgánicos y otros materiales de origen biológico. Su conservación y manejo adecuado favorecen la calidad del suelo y contribuyen a reducir el deterioro de sus propiedades.
          .col-md-4
            figure
              img(src='@/assets/curso/temas/t1/img-17.png', alt='')

        .row(titulo="Agua del suelo")
          .col-md-8.mb-4.mb-md-0
            p El agua del suelo se encuentra en los espacios porosos entre las partículas minerales y orgánicas. Es fundamental para el desarrollo de las plantas, ya que permite la disolución y el transporte de nutrientes hacia las raíces.
            p La cantidad de agua presente en el suelo depende de factores como la textura, la estructura, la porosidad, el contenido de materia orgánica, la pendiente y las condiciones climáticas.
            p El agua también influye en las labores mecanizadas. Cuando el suelo presenta exceso de humedad, puede disminuir su capacidad de soportar cargas y aumentar el riesgo de compactación o deformación durante el tránsito de la maquinaria. Por el contrario, cuando está demasiado seco, algunas labores pueden requerir mayor esfuerzo de tracción y provocar la formación de terrones o una pulverización excesiva, según las características del terreno y los implementos utilizados.
            p.mb-0 Por esta razón, la humedad del suelo es una condición importante que debe evaluarse antes de planear las operaciones de preparación.
          .col-md-4
            figure
              img(src='@/assets/curso/temas/t1/img-18.png', alt='')

        .row(titulo="Aire del suelo")
          .col-md-8.mb-4.mb-md-0
            p El aire del suelo ocupa parte de los espacios porosos que no están llenos de agua. Su presencia permite el intercambio de gases entre el suelo y la atmósfera, proceso necesario para la respiración de las raíces y de muchos organismos.
            p La cantidad y circulación del aire dependen de la porosidad, la estructura, la textura y el contenido de humedad del suelo. Cuando los poros se encuentran ocupados principalmente por agua o cuando el suelo está compactado, la circulación del aire puede limitarse.
            p.mb-0 Una adecuada aireación favorece el desarrollo radicular y la actividad biológica. En cambio, una aireación deficiente puede afectar el crecimiento de las plantas y modificar los procesos que ocurren en el suelo.
          .col-md-4
            figure
              img(src='@/assets/curso/temas/t1/img-19.png', alt='')

        .row(titulo="Organismos del suelo")
          .col-md-8.mb-4.mb-md-0
            p El suelo alberga una gran diversidad de organismos, como bacterias, hongos, algas, protozoos, nematodos, insectos, lombrices y otros animales pequeños. Estos organismos intervienen en la descomposición de los residuos orgánicos, el reciclaje de nutrientes, la formación de agregados y la transformación de diferentes sustancias.
            p Algunos organismos, como las lombrices, contribuyen a la formación de galerías que favorecen el movimiento del agua y del aire. Otros participan en procesos de descomposición y transformación de la materia orgánica, que permiten liberar nutrientes aprovechables por las plantas.
            p.mb-0 La actividad biológica es un indicador importante de las condiciones del suelo y puede verse afectada por prácticas agrícolas como el uso inadecuado de maquinaria, la compactación, la pérdida de materia orgánica y la aplicación indiscriminada de sustancias químicas.
          .col-md-4
            figure
              img(src='@/assets/curso/temas/t1/img-20.png', alt='')

      .row.justify-content-center.align-items-stretch.mb-4.g-3
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t1/img-21.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") Los componentes del suelo no se encuentran en proporciones constantes. Su distribución varía según el tipo de suelo, las condiciones ambientales, el manejo agrícola y el contenido de humedad.

      .row.justify-content-center.recurso-intro-sin-img-console
        .col.col-lg-5.col-8.col-md-6.order-lg-1.order-1.mb-lg-0.mb-3.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-22.png', alt='')
        .col.col-lg-7.col-12.order-lg-2.order-2
          .row.mb-0
            p.mb-4 En un suelo con condiciones favorables para el crecimiento de las plantas, la fracción sólida suele estar formada principalmente por materia mineral y una proporción menor de materia orgánica, mientras que el espacio poroso puede contener agua y aire en cantidades variables. La proporción de estos elementos cambia continuamente debido a las lluvias, el riego, la evaporación, el drenaje y las actividades de manejo.
            .cajon.cajon.C02.color-primario.px-4.py-4.mb-4
              p.mb-0 La interacción entre los componentes determina propiedades importantes para la producción agrícola, como la textura, la estructura, la porosidad, la humedad, la aireación y la fertilidad. Estas propiedades deben considerarse al planear labores mecanizadas, ya que influyen en la selección de equipos, las condiciones de tránsito y el momento adecuado para realizar la preparación del terreno.
            p Por lo tanto, el conocimiento de los componentes del suelo permite comprender su comportamiento y establecer criterios técnicos para el uso eficiente de la maquinaria, el manejo sostenible del recurso y la conservación de las condiciones necesarias para el desarrollo de los cultivos.

      Separador

      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.3 Tipos de suelo

      p.mb-4 Los suelos presentan diferentes características que dependen de su composición, origen y procesos de formación. Una de las formas de clasificarlos es mediante la textura, que se determina por la proporción de partículas minerales de diferentes tamaños presentes en el suelo: arena, limo y arcilla.

      .row.justify-content-center.mb-4
        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C02.color-primario.px-4.py-3.mb-4
            p.mb-0 La textura permite comprender algunas características importantes del suelo, como su capacidad para retener agua, la facilidad con que esta se infiltra, la circulación del aire y las condiciones para el desarrollo de las raíces. También influye en el comportamiento del suelo durante las labores agrícolas, por lo que constituye un aspecto importante para la planeación de la preparación y nivelación de terrenos.
          p Según la proporción de arena, limo y arcilla, los suelos pueden presentar diferentes clases texturales. De manera general, se reconocen los suelos arenosos, limosos, arcillosos y francos, aunque existen combinaciones intermedias que permiten una clasificación más específica.
        .col-lg-5.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-23.png', alt='')

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Suelos arenosos
      
      p.mb-4 Contienen una proporción elevada de partículas de arena, que son las de mayor tamaño dentro de la fracción mineral fina. Al tacto suelen sentirse granulados y sueltos. Sus principales características son:

      .recurso-suelos-arenosos.mb-4
        .row.g-3.align-items-stretch
          .col-xl-3.d-none.d-xl-flex
            .recurso-suelos-arenosos__imagen
              figure.mb-0
                img(src='@/assets/curso/temas/t1/img-24.svg', alt='')
          .col-xl-9.col-12.d-flex
            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Presentan una infiltración y un drenaje generalmente rápidos.
                li
                  i.fas.fa-seedling
                  p.mb-0 Retienen poca agua disponible para las plantas.
                li
                  i.fas.fa-seedling
                  p.mb-0 Favorecen la circulación del aire.
                li
                  i.fas.fa-seedling
                  p.mb-0 Pueden presentar menor capacidad de retención de algunos nutrientes.
                li
                  i.fas.fa-seedling
                  p.mb-0 Suelen ofrecer menor resistencia al laboreo que los suelos arcillosos, aunque esto depende de la humedad y de otras condiciones del terreno.

      p.mb-4 En la producción agrícola, estos suelos requieren un manejo cuidadoso del agua y de los nutrientes. Durante la planeación de labores mecanizadas, es importante considerar su estabilidad y la protección frente a la erosión.

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Suelos limosos

      p.mb-4 Limosos presentan una proporción importante de partículas de limo, cuyo tamaño es intermedio entre la arena y la arcilla. Al tacto, cuando están secos, pueden sentirse suaves y similares a la harina. Entre sus características se encuentran:

      .recurso-suelos-arenosos.mb-4
        .row.g-3.align-items-stretch
          .col-xl-8.col-12.d-flex
            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Presentan una capacidad de retención de agua mayor que los suelos arenosos.
                li
                  i.fas.fa-seedling
                  p.mb-0 Pueden ofrecer condiciones favorables para el desarrollo de los cultivos.
                li
                  i.fas.fa-seedling
                  p.mb-0 Son susceptibles a la erosión, especialmente cuando permanecen descubiertos.
                li
                  i.fas.fa-seedling
                  p.mb-0 Pueden perder estructura y compactarse cuando se someten a un manejo inadecuado.
          .col-xl-4.d-none.d-xl-flex
            .recurso-suelos-arenosos__imagen
              figure.mb-0
                img(src='@/assets/curso/temas/t1/img-25.svg', alt='')

      p.mb-4 En las labores agrícolas, es importante conservar la cobertura vegetal y evitar prácticas que favorezcan la pérdida de partículas o el deterioro de la estructura.

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Suelos arcillosos

      p.mb-4 Contienen una proporción elevada de partículas de arcilla, que son las más pequeñas de la fracción mineral fina. Cuando están húmedos, pueden presentar una consistencia pegajosa y plástica; cuando se secan, algunos pueden endurecerse y formar terrones. Sus principales características son:

      .recurso-suelos-arenosos.mb-4
        .row.g-3.align-items-stretch
          .col-xl-3.d-none.d-xl-flex
            .recurso-suelos-arenosos__imagen
              figure.mb-0
                img(src='@/assets/curso/temas/t1/img-26.svg', alt='')
          .col-xl-9.col-12.d-flex
            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Retienen cantidades importantes de agua.
                li
                  i.fas.fa-seedling
                  p.mb-0 Pueden almacenar determinados nutrientes.
                li
                  i.fas.fa-seedling
                  p.mb-0 Presentan una infiltración generalmente más lenta que los suelos arenosos.
                li
                  i.fas.fa-seedling
                  p.mb-0 Pueden dificultar el drenaje cuando existen condiciones desfavorables.
                li
                  i.fas.fa-seedling
                  p.mb-0 Su resistencia al laboreo puede aumentar cuando están secos.

      p.mb-4 Para la mecanización agrícola, estos suelos requieren especial atención al contenido de humedad. El tránsito de maquinaria cuando están demasiado húmedos puede ocasionar compactación y deformación del terreno, mientras que el laboreo en condiciones muy secas puede requerir mayor esfuerzo de tracción.

      .row.align-items-center.mb-4(data-aos="zoom-in")
        .col-auto.pe-0(style="z-index:2")
          figure
            img.tema4-titulo-icono.m-auto(src='@/assets/curso/temas/t1/icono.svg' alt='')
        .col-lg-auto.col-9.titulo01.tema1-titulo-repuestos
          .p-1
            h3.mb-0.ms-3 Suelos francos

      p.mb-4 Presentan una combinación de arena, limo y arcilla en proporciones que permiten reunir características favorables de las diferentes partículas. Generalmente se caracterizan por:

      .recurso-suelos-arenosos.mb-4
        .row.g-3.align-items-stretch
          .col-xl-9.col-12.d-flex
            .recurso-suelos-arenosos__contenido
              ul.lista-ul--color.recurso-suelos-arenosos__lista(data-aos="fade-down")
                li
                  i.fas.fa-seedling
                  p.mb-0 Presentar condiciones equilibradas de retención y circulación del agua.
                li
                  i.fas.fa-seedling
                  p.mb-0 Favorecer la aireación y el desarrollo de las raíces.
                li
                  i.fas.fa-seedling
                  p.mb-0 Mantener una humedad adecuada para el crecimiento de los cultivos, según las condiciones ambientales.
                li
                  i.fas.fa-seedling
                  p.mb-0 Ofrecer condiciones favorables para diferentes labores agrícolas cuando presentan una estructura adecuada.
          .col-xl-3.d-none.d-xl-flex
            .recurso-suelos-arenosos__imagen
              figure.mb-0
                img(src='@/assets/curso/temas/t1/img-27.svg', alt='')

      p Los suelos francos suelen ser apropiados para una amplia variedad de cultivos. Sin embargo, su manejo también depende de la estructura, el contenido de materia orgánica, la humedad y las condiciones de uso.
      p.mb-4 Además de los grupos descritos, existen clases texturales que se forman por diferentes combinaciones de arena, limo y arcilla. Algunas de ellas son:

      .row.justify-content-center.g-0.mb-4.recurso-texturas-suelo
        .col-xl-4.d-none.d-xl-block.recurso-texturas-suelo__col-imagen
          figure.recurso-texturas-suelo__imagen.mb-0
            img(src='@/assets/curso/temas/t1/img-28.png', alt='')
        .col-xl-4.col-12
          .recurso-texturas-suelo__contenido
            ol.lista-ol--cuadro.recurso-texturas-suelo__lista
              li
                .lista-ol--cuadro__vineta
                  span 1
                | Franco arenoso.
              li
                .lista-ol--cuadro__vineta
                  span 2
                | Franco limoso.
              li
                .lista-ol--cuadro__vineta
                  span 3
                | Franco arcilloso.
              li
                .lista-ol--cuadro__vineta
                  span 4
                | Franco arcillo arenoso.
              li
                .lista-ol--cuadro__vineta
                  span 5
                | Franco arcillo limoso.
              li
                .lista-ol--cuadro__vineta
                  span 6
                | Arcillo arenoso.
              li
                .lista-ol--cuadro__vineta
                  span 7
                | Arcillo limoso.

      p.mb-4 El triángulo de textura del suelo es una herramienta gráfica que permite determinar la clase textural a partir de los porcentajes de arena, limo y arcilla presentes en una muestra. Para utilizarlo, la suma de los tres componentes debe ser igual al 100 %, como se presenta a continuación:

      .row.justify-content-center.mb-4.figura-flujo-ajuste(data-aos="flip-up")
        .col-lg-10.col-12
          .titulo-sexto.color-acento-contenido
            h5 Figura 1.
            span Triángulo de textura del suelo
        .col-10
          figure.desktop.mb-0
            img(src='@/assets/curso/temas/t1/figura-1-1.svg', alt='La figura 1 presenta el triángulo de textura del suelo con once clases texturales: arenoso, franco arenoso, franco, franco limoso, limoso, franco arcillo arenoso, franco arcilloso, franco arcillo limoso, arcillo arenoso, arcilloso y arcillo limoso, determinadas por las proporciones de arena, limo y arcilla. En sus vértices se representan las escalas porcentuales de cada componente. También se indican los tamaños de las partículas y los seis pasos para identificar la clase textural: determinar los porcentajes de cada componente, comprobar que sumen el 100 % y trazar las líneas correspondientes dentro del triángulo hasta encontrar su punto de intersección, que permite establecer la clasificación del suelo.')
        .col-10
          figure.movil.mb-0
            img(src='@/assets/curso/temas/t1/figura-1-2.svg', alt='La figura 1 presenta el triángulo de textura del suelo con once clases texturales: arenoso, franco arenoso, franco, franco limoso, limoso, franco arcillo arenoso, franco arcilloso, franco arcillo limoso, arcillo arenoso, arcilloso y arcillo limoso, determinadas por las proporciones de arena, limo y arcilla. En sus vértices se representan las escalas porcentuales de cada componente. También se indican los tamaños de las partículas y los seis pasos para identificar la clase textural: determinar los porcentajes de cada componente, comprobar que sumen el 100 % y trazar las líneas correspondientes dentro del triángulo hasta encontrar su punto de intersección, que permite establecer la clasificación del suelo.')

      p.mb-4 Para identificar la clase textural de una muestra, se ubica el porcentaje de cada componente en el eje correspondiente y se trazan las líneas de referencia según la orientación indicada en el triángulo. El punto donde se intersectan las líneas permite reconocer la clase textural del suelo.

      .row.justify-content-center.mb-4.recurso-suelo-concepto
        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .recurso-suelo-concepto__inferior.mb-4
            .recurso-suelo-concepto__texto
              p.mb-0 La interpretación del triángulo facilita el análisis de la composición textural y permite comprender las características del suelo que deben considerarse en la planeación de las labores agrícolas mecanizadas.
          p Reconocer los tipos de suelo permite comprender cómo se comporta el terreno frente al agua, el desarrollo de los cultivos y las labores agrícolas. Esta información contribuye a planear la preparación y nivelación de terrenos, seleccionar los implementos apropiados y establecer condiciones adecuadas para el tránsito de maquinaria.
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 Por ejemplo, en un suelo arenoso se debe considerar la conservación de la humedad; en uno limoso, la protección frente a la erosión; y en uno arcilloso, el momento adecuado para realizar las labores según su contenido de humedad.
        .col-lg-5.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-29.png', alt='')

      p.mb-0 La identificación de la textura constituye, por tanto, un criterio importante para orientar el manejo del suelo y favorecer la eficiencia de las operaciones mecanizadas.

      Separador

      #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.4 Características del suelo

      p Las características físicas del suelo permiten reconocer sus condiciones y comprender cómo influyen en el desarrollo de los cultivos y en la ejecución de las labores agrícolas mecanizadas. Su análisis contribuye a planear la preparación y nivelación de terrenos, seleccionar los implementos y determinar el momento adecuado para realizar las operaciones.
      p.mb-4 Entre las principales características físicas del suelo se encuentran las siguientes:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 1.
            span Características físicas del suelo y su importancia en la mecanización agrícola
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Característica
                  th(data-aos="fade-down") Descripción
                  th(data-aos="fade-down") Importancia en la mecanización agrícola
              tbody
                tr
                  td(data-aos="fade-down") Estructura
                  td(data-aos="fade-down") Forma en que las partículas del suelo se agrupan para formar agregados.
                  td(data-aos="fade-down") Influye en la infiltración del agua, la aireación y la resistencia del suelo durante las labores.
                tr
                  td(data-aos="fade-down") Porosidad
                  td(data-aos="fade-down") Proporción de espacios vacíos presentes en el suelo, ocupados por agua o aire.
                  td(data-aos="fade-down") Permite reconocer las condiciones de circulación del agua y del aire, así como posibles efectos de la compactación.
                tr
                  td(data-aos="fade-down") Densidad aparente
                  td(data-aos="fade-down") Relación entre la masa del suelo seco y el volumen total que ocupa, incluidos los poros.
                  td(data-aos="fade-down") Ayuda a identificar condiciones de compactación que pueden dificultar el desarrollo de las raíces y el trabajo de los implementos.
                tr
                  td(data-aos="fade-down") Humedad
                  td(data-aos="fade-down") Cantidad de agua presente en el suelo en un momento determinado.
                  td(data-aos="fade-down") Permite establecer el momento oportuno para realizar las labores y prevenir la compactación o el exceso de resistencia al laboreo.
                tr
                  td(data-aos="fade-down") Consistencia
                  td(data-aos="fade-down") Resistencia del suelo a la deformación o ruptura bajo diferentes condiciones de humedad.
                  td(data-aos="fade-down") Influye en la facilidad de trabajo, la adhesión del suelo a los implementos y la formación de terrones.
                tr
                  td(data-aos="fade-down") Profundidad efectiva
                  td(data-aos="fade-down") Espesor del suelo que permite el crecimiento de las raíces sin restricciones importantes.
                  td(data-aos="fade-down") Orienta la profundidad de trabajo de los implementos y permite reconocer posibles limitaciones del terreno.
                tr
                  td(data-aos="fade-down") Drenaje
                  td(data-aos="fade-down") Capacidad del suelo para eliminar el exceso de agua.
                  td(data-aos="fade-down") Permite identificar condiciones que pueden dificultar el tránsito de maquinaria o generar encharcamientos.

      p.mb-0 El reconocimiento de estas características permite establecer condiciones apropiadas para la preparación y nivelación de terrenos. Por ejemplo, cuando el suelo presenta exceso de humedad, es conveniente aplazar las labores para reducir el riesgo de compactación; cuando existen capas endurecidas, se debe evaluar la necesidad de una intervención específica. De esta manera, el análisis de las propiedades físicas del suelo contribuye a planear operaciones mecanizadas eficientes y a conservar sus condiciones productivas.

      Separador

      #t_1_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 1.5 Propiedades físicas, químicas y biológicas

      .row.justify-content-center.mb-4
        .col-12
          .recurso-funciones-mantenimiento
            figure.recurso-funciones-mantenimiento__imagen
              img(src='@/assets/curso/temas/t1/img-30.png', alt='')

            .recurso-funciones-mantenimiento__texto
              p.mb-0 El suelo está constituido por componentes minerales, materia orgánica, agua, aire y organismos que interactúan entre sí. Estas interacciones determinan sus propiedades físicas, químicas y biológicas, las cuales influyen en la disponibilidad de recursos para los cultivos y en las condiciones para realizar las labores agrícolas.

      p.mb-4 El conocimiento de estas propiedades permite reconocer las condiciones del terreno, orientar su manejo y establecer criterios para la planeación de las operaciones mecanizadas, como se presenta a continuación:

      .row.justify-content-center.mb-4(data-aos="flip-up")
        .col.col-12
          .titulo-sexto.color-acento-contenido
            h5 Tabla 2.
            span Propiedades físicas, químicas y biológicas del suelo
          .tabla-a.color-acento-contenido.tabla-metodologias
            table
              thead
                tr
                  th(data-aos="fade-down") Tipo de propiedad
                  th(data-aos="fade-down") Propiedades
                  th(data-aos="fade-down") Descripción
                  th(data-aos="fade-down") Importancia para la producción agrícola
              tbody
                tr
                  td(data-aos="fade-down") Física
                  td(data-aos="fade-down") Textura
                  td(data-aos="fade-down") Proporción de arena, limo y arcilla que contiene el suelo.
                  td(data-aos="fade-down") Influye en la retención de agua, la aireación y la selección de implementos para las labores agrícolas.
                tr
                  td(data-aos="fade-down") Física
                  td(data-aos="fade-down") Estructura
                  td(data-aos="fade-down") Organización de las partículas del suelo en agregados.
                  td(data-aos="fade-down") Favorece la infiltración del agua, el desarrollo de las raíces y las condiciones de trabajo del suelo.
                tr
                  td(data-aos="fade-down") Física
                  td(data-aos="fade-down") Porosidad
                  td(data-aos="fade-down") Cantidad y distribución de espacios vacíos en el suelo.
                  td(data-aos="fade-down") Permite la circulación del agua y del aire, necesarios para el desarrollo de las raíces.
                tr
                  td(data-aos="fade-down") Física
                  td(data-aos="fade-down") Humedad
                  td(data-aos="fade-down") Contenido de agua presente en el suelo.
                  td(data-aos="fade-down") Permite determinar el momento adecuado para realizar las labores y reducir riesgos de compactación.
                tr
                  td(data-aos="fade-down") Física
                  td(data-aos="fade-down") Densidad aparente
                  td(data-aos="fade-down") Relación entre la masa del suelo seco y el volumen total que ocupa.
                  td(data-aos="fade-down") Contribuye a identificar condiciones de compactación que pueden limitar el crecimiento de las raíces.
                tr
                  td(data-aos="fade-down") Química
                  td(data-aos="fade-down") pH
                  td(data-aos="fade-down") Medida del grado de acidez o alcalinidad del suelo.
                  td(data-aos="fade-down") Influye en la disponibilidad de nutrientes y en el desarrollo de los cultivos.
                tr
                  td(data-aos="fade-down") Química
                  td(data-aos="fade-down") Nutrientes
                  td(data-aos="fade-down") Elementos necesarios para el crecimiento de las plantas, como nitrógeno, fósforo y potasio.
                  td(data-aos="fade-down") Permiten determinar las necesidades de fertilización y favorecer el desarrollo de los cultivos.
                tr
                  td(data-aos="fade-down") Química
                  td(data-aos="fade-down") Capacidad de intercambio catiónico
                  td(data-aos="fade-down") Capacidad del suelo para retener e intercambiar determinados nutrientes con las raíces.
                  td(data-aos="fade-down") Influye en la disponibilidad de nutrientes y en la eficiencia del manejo de la fertilidad.
                tr
                  td(data-aos="fade-down") Química
                  td(data-aos="fade-down") Salinidad
                  td(data-aos="fade-down") Concentración de sales solubles presentes en el suelo.
                  td(data-aos="fade-down") Puede afectar la absorción de agua y el crecimiento de los cultivos.
                tr
                  td(data-aos="fade-down") Biológica
                  td(data-aos="fade-down") Organismos del suelo
                  td(data-aos="fade-down") Seres vivos como bacterias, hongos, lombrices e insectos que habitan en el suelo.
                  td(data-aos="fade-down") Participan en la descomposición de residuos, el reciclaje de nutrientes y la formación de estructura.
                tr
                  td(data-aos="fade-down") Biológica
                  td(data-aos="fade-down") Actividad microbiana
                  td(data-aos="fade-down") Procesos realizados por microorganismos que transforman la materia orgánica y participan en los ciclos de nutrientes.
                  td(data-aos="fade-down") Contribuye a la disponibilidad de nutrientes y al mantenimiento de la fertilidad del suelo.
                tr
                  td(data-aos="fade-down") Biológica
                  td(data-aos="fade-down") Materia orgánica
                  td(data-aos="fade-down") Restos de origen vegetal y animal en diferentes estados de descomposición.
                  td(data-aos="fade-down") Favorece la estructura, la retención de humedad y la actividad biológica del suelo.

      p.mb-4 El análisis conjunto de las propiedades físicas, químicas y biológicas permite comprender que las labores mecanizadas deben planearse considerando tanto las condiciones del terreno como la conservación de su capacidad productiva.

      .row.justify-content-center.mb-4
        .col-lg-7.col-12.mb-md-0.order-lg-1.order-2.mb-lg-0
          .cajon.cajon.C01.color-secundario.px-4.py-3.mb-4
            p.mb-0 Las propiedades físicas orientan la selección de maquinaria e implementos, la profundidad de trabajo y el momento de intervención. Las propiedades químicas permiten reconocer condiciones relacionadas con la fertilidad y la disponibilidad de nutrientes. Por su parte, las propiedades biológicas evidencian la importancia de conservar la materia orgánica y los organismos que contribuyen al funcionamiento del suelo.
          p Por ejemplo, una labor realizada en condiciones inadecuadas de humedad puede deteriorar la estructura del suelo; una preparación excesiva puede afectar la materia orgánica y los organismos presentes; y una intervención sin considerar las condiciones químicas puede limitar el aprovechamiento de los nutrientes por parte de los cultivos.
        .col-lg-5.col-sm-4.col-5.order-lg-2.order-1.mb-lg-0.mb-4.d-none.d-lg-block
          figure
            img(src='@/assets/curso/temas/t1/img-31.png', alt='')

      .row.justify-content-center.align-items-stretch.g-3.mb-4
        .col-lg-1.d-none.d-lg-flex.align-items-center.justify-content-center
          figure.recurso-valores-icono
            img(src='@/assets/curso/temas/t1/img-32.svg', alt='')

        .col-lg-11.col-12
          .recurso-valores-texto
            p.mb-0(data-aos="fade-down") En consecuencia, la planeación de las labores agrícolas mecanizadas debe considerar las propiedades del suelo de manera integral, con el propósito de favorecer el desarrollo de los cultivos, optimizar el uso de la maquinaria y promover la conservación del recurso suelo.


</template>

<script>
import imgSlyder05 from '@/assets/curso/temas/t1/img-05.png'
import imgSlyder06 from '@/assets/curso/temas/t1/img-06.png'
import imgSlyder07 from '@/assets/curso/temas/t1/img-07.png'

export default {
  name: 'Tema1',

  data: () => ({
    indicadorTarjetaFlip: true,
    indicadorTarjetaSlide: true,
    mostrarIndicadorTarjetaAudio: true,

    slyderErroresKey: 0,
    slyderTecnicasKey: 0,

    datosSlyder2: [
      {
        titulo: 'La meteorización física',
        texto:
          'Fragmenta las rocas en partículas de menor tamaño sin modificar necesariamente su composición química. Puede producirse por cambios de temperatura, acción del agua, abrasión y otros procesos que generan fracturas o desprendimientos.',
        imagen: imgSlyder05,
      },
      {
        titulo: 'La meteorización biológica',
        texto:
          'Ocurre por la intervención de organismos vivos. Las raíces de las plantas pueden penetrar en las grietas de las rocas y favorecer su fragmentación; además, algunos microorganismos producen sustancias que contribuyen a la alteración de los minerales. A medida que se desarrolla la vegetación, sus restos se incorporan al material mineral y comienzan a transformarse en materia orgánica.',
        imagen: imgSlyder06,
      },
      {
        titulo: 'La meteorización química',
        texto:
          'Modifica la composición de los minerales mediante reacciones con el agua, el aire y otras sustancias presentes en el ambiente. Estas transformaciones pueden originar nuevos minerales y liberar elementos que posteriormente participan en los procesos de formación del suelo.',
        imagen: imgSlyder07,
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
