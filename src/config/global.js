export default {
  global: {
    Name: 'Planeación de labores mecanizadas para la preparación y nivelación de suelos',
    Description:
      'El componente formativo aborda el análisis de las características y condiciones del suelo, su conservación y la planeación de labores mecanizadas para la preparación y nivelación de terrenos agrícolas, considerando las técnicas, los recursos, la normativa ambiental y los criterios de seguridad y salud en el trabajo.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'El suelo como recurso para la producción agrícola',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Concepto y origen del suelo',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Componentes del suelo',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Tipos de suelo',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Características del suelo',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Propiedades físicas, químicas y biológicas',
            hash: 't_1_5',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Muestreo y análisis de la variabilidad del suelo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Toma de muestras de suelo',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Procedimientos y técnicas para la toma de muestras',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Variabilidad espacial y temporal del suelo',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Interpretación de mapas y mapeo de suelos',
            hash: 't_2_4',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Conservación y manejo sostenible del suelo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Conservación de suelos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Erosión del suelo',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Medidas de prevención y control de la erosión',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Enmiendas y correctivos del suelo',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Contaminación del suelo',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Manejo ambiental en las labores de preparación del suelo',
            hash: 't_3_6',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Planeación del proceso de preparación de suelos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Preparación de suelos',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Tipos y métodos de preparación de suelos',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Condiciones del terreno para la preparación',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Labores de preparación del suelo y sus características',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Rumbos de labor y organización de las pasadas',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo: 'Técnicas de preparación según las condiciones del terreno',
            hash: 't_4_6',
          },
          {
            numero: '4.7',
            titulo: 'Registros para la planeación de las labores',
            hash: 't_4_7',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Manejo de suelos en ladera',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Características y condiciones de los terrenos en ladera',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Prácticas de conservación y manejo de suelos inclinados',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Equipos, herramientas y aplicación de manuales técnicos',
            hash: 't_5_3',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Planeación del proceso de nivelación de terrenos agrícolas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Pendiente y técnicas de nivelación',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Interpretación de planos y replanteo del terreno',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Procedimientos y aplicaciones de la nivelación agrícola',
            hash: 't_6_3',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Listas de chequeo para la planeación de labores',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Características y elaboración de listas de chequeo',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo:
              'Verificación de las condiciones del terreno, maquinaria y recursos',
            hash: 't_7_2',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo: 'Normativa ambiental y de seguridad y salud en el trabajo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo:
              'Normativa ambiental aplicable a la preparación y nivelación de suelos',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo:
              'Seguridad y salud en el trabajo en la planeación de labores mecanizadas',
            hash: 't_8_2',
          },
          {
            numero: '8.3',
            titulo: 'Elementos de protección personal',
            hash: 't_8_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/722105_CF12_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Análisis del suelo',
      significado:
        'proceso mediante el cual se estudian las características y propiedades del suelo para conocer sus condiciones y orientar su manejo agrícola.',
    },
    {
      termino: 'Capa compactada',
      significado:
        'estrato del suelo que presenta una mayor densidad y resistencia, lo que puede dificultar el desarrollo de las raíces y el movimiento del agua.',
    },
    {
      termino: 'Conservación del suelo',
      significado:
        'conjunto de prácticas destinadas a proteger el suelo, prevenir su degradación y mantener su capacidad productiva.',
    },
    {
      termino: 'Enmienda del suelo',
      significado:
        'material que se incorpora al suelo para mejorar alguna de sus propiedades físicas, químicas o biológicas.',
    },
    {
      termino: 'Erosión',
      significado:
        'proceso de desgaste y desplazamiento de partículas del suelo causado principalmente por la acción del agua o del viento.',
    },
    {
      termino: 'Labranza',
      significado:
        'conjunto de operaciones realizadas sobre el suelo mediante herramientas o maquinaria agrícola para acondicionarlo de acuerdo con las necesidades del cultivo.',
    },
    {
      termino: 'Ladera',
      significado:
        'terreno que presenta una inclinación o pendiente, cuyas condiciones requieren prácticas específicas de manejo y conservación.',
    },
    {
      termino: 'Nivelación agrícola',
      significado:
        'proceso de adecuación de la superficie del terreno para obtener las condiciones de pendiente o nivel requeridas para las labores agrícolas.',
    },
    {
      termino: 'Pendiente',
      significado:
        'grado de inclinación de un terreno respecto a la horizontal, que puede expresarse en porcentaje o en grados.',
    },
    {
      termino: 'Propiedades biológicas del suelo',
      significado:
        'características relacionadas con los organismos que habitan el suelo y participan en procesos como la descomposición de materia orgánica y el reciclaje de nutrientes.',
    },
    {
      termino: 'Propiedades físicas del suelo',
      significado:
        'características como la textura, estructura, porosidad y densidad, que influyen en el movimiento del agua, el aire y el desarrollo de las raíces.',
    },
    {
      termino: 'Propiedades químicas del suelo',
      significado:
        'características relacionadas con la composición química del suelo, como el pH, la disponibilidad de nutrientes y la capacidad de intercambio catiónico.',
    },
    {
      termino: 'Replanteo del terreno',
      significado:
        'procedimiento mediante el cual se trasladan al terreno las referencias, medidas y elementos establecidos en un plano para orientar las labores.',
    },
    {
      termino: 'Suelo agrícola',
      significado:
        'recurso natural que sirve de soporte para el crecimiento de los cultivos y proporciona condiciones para el desarrollo de las raíces y la disponibilidad de agua y nutrientes.',
    },
  ],
  referencias: [
    {
      referencia:
        'Baquero-Peñuela, J. E., Argüello-Tovar, J. O., Moreno-Conn, L. M., & Rodríguez-Hernández, N. S. (2022a). Manejo del suelo: preparación de suelos y enmiendas (parte 1). Corporación Colombiana de Investigación Agropecuaria (AGROSAVIA).',
      link: 'https://repository.agrosavia.co/handle/20.500.12324/37670',
    },
    {
      referencia:
        'Baquero-Peñuela, J. E., Argüello-Tovar, J. O., Moreno-Conn, L. M., & Rodríguez-Hernández, N. S. (2022b). Manejo del suelo: preparación de suelos y enmiendas (parte 2). Corporación Colombiana de Investigación Agropecuaria (AGROSAVIA).',
      link: 'https://repository.agrosavia.co/handle/20.500.12324/37671',
    },
    {
      referencia: 'Congreso de Colombia. (1993). Ley 99 de 1993.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=297',
    },
    {
      referencia:
        'Corporación Colombiana de Investigación Agropecuaria (AGROSAVIA). (2004). Algunas consideraciones para el desarrollo de la labranza de conservación.',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi (IGAC). (2021). Descripción y muestreo de suelos (Instructivo IN-GAG-PC05-05, versión 1).',
      link: 'https://www.igac.gov.co/sites/default/files/listadomaestro/in-gag-pc05-05_descripcion_y_muestreo_de_suelos.pdf',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi (IGAC). (2026). Recomendaciones para la toma de muestras para análisis del Laboratorio Nacional de Suelos (Guía GI-AGR-PC01-06, versión 2).',
      link: 'https://www.igac.gov.co/sites/default/files/2026-03/GI-AGR-PC01-06%20V2%20Recomendaciones%20para%20la%20toma%20de%20muestras%20para%20an%C3%A1lisis%20del%20laboratorio.pdf',
    },
    {
      referencia: 'Ministerio de Trabajo. (2019). Resolución 0312 de 2019.',
      link: 'https://www.fondoriesgoslaborales.gov.co/wp-content/uploads/2018/09/RESOLUCION-0312-DEL-2019.pdf',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (1974). Decreto 2811 de 1974.',
      link: 'https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=1551',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2015). Decreto 1072 de 2015.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=72173',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2015). Decreto 1076 de 2015.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=78153',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción ',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Álvaro Puentes Molina',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Viviana Esperanza Herrera Quiñonez',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jose Yobani Penagos Mora',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Francisco José Vásquez Suárez',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Gilberto Junior Rodríguez Rodríguez',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'María Fernanda Pineda Mora',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Jorge Bustos Gómez',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
