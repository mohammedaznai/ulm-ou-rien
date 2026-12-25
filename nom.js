// Le nom du site : le changer ici le change sur toutes les pages.
const NOM_DU_SITE = "Ulm ou rien";
document.querySelectorAll("[data-nom]").forEach(e => { e.textContent = NOM_DU_SITE; });
if (document.querySelector("title[data-nom]")) document.title = NOM_DU_SITE;
