import { setupBuilder } from './src/ui/builder.js';
import { setupCheckout } from './src/ui/checkout.js';
import { setupEstimator } from './src/ui/estimator.js';
import { setupShell } from './src/ui/shell.js';
import { setupShowcase } from './src/ui/showcase.js';
import { setupWorkbench } from './src/ui/workbench.js';

const params = new URLSearchParams(location.search);
const showPage = setupShell(params);
const estimator = setupEstimator();
const personas = setupWorkbench(params, { onPersonaChange: (...choice) => setBuilderPersona(...choice) });
setupShowcase();
const setBuilderPersona = setupBuilder(params, { personas, onListChange: estimator.setCount });
const resumeCheckout = setupCheckout(params);
showPage();
resumeCheckout();
