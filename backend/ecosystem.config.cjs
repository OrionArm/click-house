module.exports = {
  apps: [
    {
      name: 'backend',
      script: 'dist/server.js',
      exec_mode: 'cluster',
      instances: Number(process.env.PM2_INSTANCES ?? 1),
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
