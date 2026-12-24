import { setupReference } from './src/ui/reference.js';
import { setupShell } from './src/ui/shell.js';

const showPage = setupShell(new URLSearchParams(location.search));
setupReference();
showPage();
// The tables are drawn by script, so a #fields-hiring link has to be followed after they exist.
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
