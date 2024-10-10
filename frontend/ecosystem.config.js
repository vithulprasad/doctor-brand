module.exports = {
  apps: [
    {
      name: 'website',
      exec_mode: 'cluster',
      port: 8000,
      instances: 'max', // Or a number of instances
      script: './node_modules/nuxt/bin/nuxt.mjs',
      args: 'start'
    }
  ]
}
