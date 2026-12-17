---
id: building-this-site-with-lume
lang: gl
title: "Por que fixen a miña web persoal con Lume e non con Astro ou Next.js"
date: 2026-04-15
description: "As tres regras que me marquei para a miña web persoal, por que levan a un sitio estático e por que un xerador pequeno baseado en Deno gañou a Astro e Next.js."
tags: [notebook]
layout: layouts/post.tsx
---

Esta web serve uns 20 KB de HTML por páxina e menos de 1 KB de JavaScript. Compílase en menos de medio segundo e aloxala non custa nada.

Nada diso foi casualidade. Antes de escribir unha liña de código marqueime tres regras: **que sexa simple, barata (en custo económico e enerxético) e fácil de manter**. Esas regras levan directamente a un sitio estático. Entre os xeradores de sitios estáticos escollín [Lume](https://lume.land), e esa foi a parte máis subxectiva de todo o proxecto.

## Por que un sitio estático encaixa nunha web persoal

Un sitio estático é un cartafol de HTML, CSS e outros recursos, xerado unha vez no momento da compilación e servido como ficheiros sen máis. Ningún servidor renderiza a páxina e ningunha base de datos responde a unha consulta cando alguén a visita.

Iso encaixa case punto por punto coas miñas tres regras:

- **Simple.** O que se desprega son ficheiros. Se hai un problema nunha páxina, abro o HTML e reviso, sen ningún código de servidor ou estado que reproducir.
- **Barata.** GitHub Pages, Netlify, Cloudflare Pages e moitos outros aloxan ficheiros estáticos de balde. Cada visita é un ficheiro servido desde unha CDN en vez dun proceso que renderiza unha páxina, e ese é tamén o argumento ecolóxico: menos computación por visita e nada en execución entre visitas.
- **Fácil de manter.** Non hai servidor que manter ao día nin base de datos ás que facer copias de seguridade ou migrar. Se non toco a web nun ano, segue funcionando exactamente igual, e hai moi pouco que un atacante poida romper.

O prezo é que calquera cousa dinámica, como comentarios ou formularios, precisa dun servizo de terceiros ou de JavaScript no cliente. O meu contido cambia moi pouco, así que é un intercambio que acepto de boa gana.

A documentación de Lume ten unha [versión máis longa de por que crear un sitio cun SSG](https://lume.land/docs/overview/why-static-sites/).

## Por que Lume e non Astro ou Next.js

Hai [centos de xeradores](https://jamstack.org/generators/), así que o meu primeiro filtro foi a linguaxe de programación. Quería usar TypeScript. Iso deixou tres finalistas, polo seu uso e polo que xa coñecía: Lume, [Astro](https://astro.build/) e [Next.js](https://nextjs.org/).

Next.js foi o primeiro que descartei, e precisamente porque xa o coñezo. É un framework que tamén pode exportar ficheiros estáticos, pero require [React](https://react.dev/) e trae moita máis maquinaria da que precisaba para a miña web persoal. Escollelo rompería a regra de "simple" desde o primeiro día.

Astro e Lume estaban máis igualados. Non tiña experiencia con ningún dos dous, e ambos parecían accesibles e flexibles. Sinceramente, calquera dos dous valería.

O que inclinou a balanza cara a Lume foron dúas razóns que non pretendía que foran obxectivas:

- **Quería unha escusa para usar Deno en algo real.** Xogara con [Deno](https://deno.com/) e [Bun](https://bun.com/), pero nunca máis alá de probas pequenas. Lume está feito para Deno, así que esta web converteuse na escusa.
- **Lume está feito en Galicia por [Óscar Otero](https://oscarotero.com/).** Óscar é un deseñador e desenvolvedor que considero un referente, e tiven a sorte de traballar con el hai uns anos na Navalla Suíza. Traballar con ferramentas deseñadas por el sempre foi un pracer.

## Cada decisión posterior foi para ter menos que manter

Unha vez con Lume, as demais escollas seguiron unha regra: non engadir nada que teña que manter actualizado.

- **Traducións co plugin oficial.** A web está en galego e en inglés. O [plugin multiidioma](https://lume.land/plugins/multilanguage/) de Lume enlaza as versións de cada páxina e xera os seus URL, así que non escribín ningunha lóxica de rutas para as traducións.
- **Plantillas TSX, sen React.** Comecei con [Vento](https://vento.js.org/), o motor de plantillas por defecto de Lume, e despois paseime a TSX co [plugin de JSX](https://lume.land/plugins/jsx/), porque aprender unha linguaxe de plantillas nova era unha fricción que non precisaba. Lume renderiza JSX con [SSX](https://github.com/oscarotero/ssx), un runtime pequeno que converte JSX en HTML. Tiven a sintaxe que xa coñecía sen recuperar a dependencia de React que acababa de descartar con Next.js.
- **CSS puro, sen framework.** Non hai ningún framework que actualizar. O [plugin de LightningCSS](https://lume.land/plugins/lightningcss/) permíteme escribir CSS moderno e empaquétao nuns 10 KB minificados.
- **GitHub Pages, despregado con GitHub Actions.** O repositorio xa está en GitHub. Un workflow curto execútase en cada push a `main` e publica o resultado, así que non hai un segundo provedor nin unha segunda conta.

## O que Deno fai e npm non pode

Usando Deno, a maior diferenza que notei respecto a npm non foi a velocidade nin o soporte de TypeScript, aínda que o feito de que TypeScript funcione sen configuración adicional é cómodo. Foi a forma de cargar as dependencias.

Toda esta web depende de Lume a través dunha única liña en `deno.json`:

```json
"lume/": "https://cdn.jsdelivr.net/gh/lumeland/lume@3.3.1/"
```

Ese URL é toda a dependencia, sen ter que executar un comando de instalación nin cartafol `node_modules`. A mesma liña serve para calquera versión de Lume: unha versión estable coma esta, unha versión de desenvolvemento se cambio a etiqueta polo hash dun commit, ou unha copia local mediante unha ruta `file://`. Con npm, cada unha delas é un fluxo de traballo distinto: unha versión do rexistro, unha dependencia de git, unha ligazón a un cartafol local.

A segunda diferenza é o que se descarga. Deno descarga só os módulos que o código importa de verdade. Lume trae ducias de plugins nun mesmo sitio, e eu só descargo os sete que uso.

npm non pode facer iso. O paquete é o que descargas, con todas as súas dependencias, antes de que se execute nada, incluídos ficheiros que nunca vas tocar.

Os permisos son a outra gran diferenza. Node ten un modelo de permisos, pero hai que activalo: por defecto, calquera script que executes pode ler, escribir e conectarse ao que queira. Deno invirte ese comportamento por defecto e fai que cada tarefa declare a que pode acceder. Aínda así, unha ferramenta de compilación precisa moito: a tarefa `lume` ten `read`, `run`, `env`, `ffi` e `sys` totalmente abertos, ademais dunha lista de servidores de rede permitidos. É máis explícito ca npm, pero non é un sandbox estrito.

## Volvería escoller Lume?

Si, para sitios pequenos con pouco ou ningún contido dinámico. Non o usaría para algo con usuarios rexistrados ou con moitos datos que cambian por si sós. Non é un defecto de Lume, simplemente non é para o que serve un sitio estático.

Toda a configuración desta web é un `_config.ts` de 30 liñas. Para probar Lume, executa `deno run -A https://lume.land/init.ts` nun cartafol baleiro.

---

**Actualización de decembro de 2026.** Deno vai deixar de desenvolverse despois de [ser adquirido por Cloudflare](https://deno.com/blog/cloudflare), e só ten previsto un ano máis de mantemento. Óscar [portou Lume a Node e publicouno en npm como Lume 4](https://lume.land/blog/posts/lume-4/), e desde entón actualicei esta web a esa versión. A sección sobre Deno describe a web tal e como era cando a publiquei por primeira vez. Xa non hai `deno.json`, Lume e os seus plugins veñen agora de npm, e a compilación execútase en Node. O comando `deno run` da última sección tamén é para Lume 3, así que consulta a [documentación de Lume](https://lume.land/docs/) para ver a forma actual de comezar un proxecto.
