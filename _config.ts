import lume from "@lumeland/lume";
import favicon from "@lumeland/plugin-favicon";
import redirects from "@lumeland/plugin-redirects";
import jsx from "@lumeland/plugin-jsx";
import esbuild from "@lumeland/plugin-esbuild";
import lightningCss from "@lumeland/plugin-lightningcss";
import date from "@lumeland/plugin-date";
import { gl } from "date-fns/locale/gl";
import { enGB as en } from "date-fns/locale/en-GB";
import multilanguage from "@lumeland/plugin-multilanguage";

const site = lume();

site.use(favicon())
    .use(redirects())
    .use(jsx())
    .use(esbuild())
    .use(lightningCss())
    .use(date({
      locales: { gl, en },
    }))
    .use(multilanguage({
      languages: ["gl", "en"],
    }));

site.copy("_redirect.html", "/index.html");

site.add("global.css")
    .add("post.css")
    .add("fonts");

export default site;
