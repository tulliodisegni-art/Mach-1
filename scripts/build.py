"""Construit le site dans _site/ (copie de web/) et vérifie que les fichiers indispensables sont là."""
import pathlib, shutil

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "_site"
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(root / "web", out)
for f in ["index.html", "app.js", "app.css", "config.js", "exemples.js", "exemples-materiaux.js", "exemples-elec-info.js", "biblio-meca-rdm.js", "biblio-thermo-fluides.js", "biblio-conception-dessin.js", "biblio-fabrication.js", "biblio-impression3d.js", "biblio-plasturgie.js", "biblio-systemes.js", "biblio-maths.js", "simu.js", "tableau.js", "sw.js", "manifest.webmanifest",
          "vendor/supabase.js", "vendor/pdf.min.js", "vendor/pdf.worker.min.js", "icons/icon-192.png", "icons/icon-512.png"]:
    assert (out / f).exists(), f"fichier manquant : {f}"
print("ok", out)
