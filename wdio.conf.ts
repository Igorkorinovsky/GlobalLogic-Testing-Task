import type { Options } from '@wdio/types';

export const config: Options.Testrunner = {
  runner: 'local',
  specs: ['./src/tests/email.e2e.test.ts'],
  maxInstances: 1,
  capabilities: [{
    browserName: 'chrome'
  }],
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 120000
  },
  autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: { transpileOnly: true }
  }
};

