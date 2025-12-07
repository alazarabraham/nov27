import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser'; // <-- Make sure BootstrapContext is imported
import { App } from './app/app';
import { config } from './app/app.config.server';

// FIX: The bootstrap function must now accept and pass the 'context' argument
const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, config, context);
//                 ^^^^^^^^^^^^^^^^^^^^^^^^^                                  ^^^^^^^

export default bootstrap;