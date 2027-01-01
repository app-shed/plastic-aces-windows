import fs from 'fs';
import path from 'path';

// Copies Three.js from node_modules into ./vendor/three and rewrites index.html importmap
// so the compiled Windows .exe installer runs 100% offline with zero internet required.
const root = process.cwd();
const threeSrc = path.join(root, 'node_modules', 'three');
const vendorDst = path.join(root, 'vendor', 'three');

if (fs.existsSync(threeSrc)) {
  fs.mkdirSync(path.join(vendorDst, 'build'), { recursive: true });
  fs.copyFileSync(
    path.join(threeSrc, 'build', 'three.module.js'),
    path.join(vendorDst, 'build', 'three.module.js')
  );
  fs.cpSync(
    path.join(threeSrc, 'examples', 'jsm'),
    path.join(vendorDst, 'examples', 'jsm'),
    { recursive: true }
  );

  const htmlPath = path.join(root, 'index.html');
  let html = fs.readFileSync(htmlPath, 'utf8');
  const localImportMap = `<!-- BEGIN_IMPORTMAP -->
  <script type="importmap">
    {
      "imports": {
        "three": "./vendor/three/build/three.module.js",
        "three/addons/": "./vendor/three/examples/jsm/"
      }
    }
  </script>
  <!-- END_IMPORTMAP -->`;

  html = html.replace(/<!-- BEGIN_IMPORTMAP -->[\s\S]*?<!-- END_IMPORTMAP -->/, localImportMap);
  fs.writeFileSync(htmlPath, html, 'utf8');
  console.log('Bundled Three.js locally for 100% offline Windows .exe execution.');
}
